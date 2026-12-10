-- Az ingyenes bevezető 14 nap helyett 7 nap (2026. december 10.): a 8 levél naponta megy
-- (1. levél a megerősítéskor, utána az 1., 2., … 7. napon).
-- A már futó feliratkozóknál a következő levél legkésőbb holnap megy, utána naponta;
-- egy napon legfeljebb egy levelet kapnak (a lemaradt levelek nem zúdulnak rájuk egyszerre).

create or replace function public.confirm_intro(p_token uuid)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_row public.intro_subscribers;
begin
  perform public._require_service_role();
  select * into v_row from public.intro_subscribers where confirm_token = p_token for update;
  if not found or v_row.unsubscribed_at is not null then
    return jsonb_build_object('status', 'invalid');
  end if;
  if v_row.confirmed_at is not null then
    return jsonb_build_object('status', 'already', 'first_name', v_row.first_name);
  end if;
  update public.intro_subscribers
    set confirmed_at = now(), next_step = 2, next_send_at = now() + interval '1 day', last_sent_at = now()
  where id = v_row.id
  returning * into v_row;
  return jsonb_build_object(
    'status', 'confirmed',
    'id', v_row.id,
    'email', v_row.email,
    'first_name', v_row.first_name,
    'unsubscribe_token', v_row.unsubscribe_token
  );
end;
$$;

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
    next_step = case when s.next_step >= 8 then null else s.next_step + 1 end,
    -- az n. levél a megerősítés után (n-1) nappal; a régi, kétnapos ütemezésről átállóknál legalább egy nap szünet
    next_send_at = case when s.next_step >= 8 then null
                        else greatest(s.confirmed_at + make_interval(days => s.next_step), now() + interval '20 hours') end,
    last_sent_at = now()
  from due
  where s.id = due.id
  returning s.id, s.email, s.first_name,
    coalesce(s.next_step - 1, 8), s.unsubscribe_token;
end;
$$;

-- A futó feliratkozók következő levele legkésőbb holnap.
update public.intro_subscribers
   set next_send_at = least(next_send_at, now() + interval '1 day')
 where confirmed_at is not null and unsubscribed_at is null and next_step is not null and next_send_at is not null;
