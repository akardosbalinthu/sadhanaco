-- A Jelenlét Alapjai: 14 nap, 14 lecke (2026. december 12., Bálint kérése). Az üdvözlő levél a megerősítéskor megy (0. nap),
-- utána 14 napig naponta egy lecke, a 15. napon a továbblépő levél (elsősorban az egynapos tréning, másodsorban a Skool).
-- Összesen 16 levél; a futó feliratkozók ott folytatják, ahol tartanak.

alter table public.intro_subscribers drop constraint intro_subscribers_next_step_check;
alter table public.intro_subscribers add constraint intro_subscribers_next_step_check
  check (next_step is null or next_step between 1 and 16);

create or replace function public.claim_intro_due(p_limit integer, p_horizon interval)
returns table(id uuid, email text, first_name text, step integer, unsubscribe_token uuid)
language plpgsql security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  perform public._require_service_role();
  return query
  with due as (
    select s.id
    from public.intro_subscribers s
    where s.confirmed_at is not null and s.unsubscribed_at is null
      and s.next_step is not null and s.next_send_at <= now() + p_horizon
    order by s.next_send_at
    limit greatest(p_limit, 0)
    for update skip locked
  )
  update public.intro_subscribers s set
    next_step = case when s.next_step >= 16 then null else s.next_step + 1 end,
    next_send_at = case when s.next_step >= 16 then null else public._intro_next_morning(s.time_zone, now()) end,
    last_sent_at = now()
  from due
  where s.id = due.id
  returning s.id, s.email, s.first_name,
    coalesce(s.next_step - 1, 16), s.unsubscribe_token;
end;
$$;

create or replace function public.intro_retry(p_id uuid, p_step integer)
returns void
language sql security definer
set search_path = ''
as $$
  update public.intro_subscribers
    set next_step = p_step, next_send_at = now()
  where id = p_id and unsubscribed_at is null and p_step between 1 and 16;
$$;
