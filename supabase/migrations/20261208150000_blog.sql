-- Blog (2026. december 8.): Bálint az admin felületen írja és teszi közzé a bejegyzéseket.
-- Közzétételkor nem megy ki levél. A nyilvános oldal csak a közzétett, már esedékes bejegyzéseket látja.

create table public.blog_posts (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique
                  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  title           text not null check (char_length(title) between 1 and 200),
  excerpt         text check (char_length(excerpt) <= 500),
  body            text not null default '' check (char_length(body) <= 100000),
  cover_image_url text check (char_length(cover_image_url) <= 1000),
  cover_alt       text check (char_length(cover_alt) <= 300),
  status          text not null default 'draft' check (status in ('draft', 'published')),
  published_at    timestamptz,
  created_by      uuid references public.profiles(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  constraint blog_posts_published_has_date check (status = 'draft' or published_at is not null)
);

create index blog_posts_published_idx on public.blog_posts (published_at desc) where status = 'published';

create trigger blog_posts_touch before update on public.blog_posts
  for each row execute function public.touch_updated_at();

alter table public.blog_posts enable row level security;
alter table public.blog_posts force row level security;

-- Bárki olvashatja a közzétett bejegyzéseket.
create policy blog_posts_public_select on public.blog_posts
  for select to anon, authenticated
  using (status = 'published' and published_at <= now());

-- Az admin mindent lát és szerkeszthet (a piszkozatokat is).
create policy blog_posts_admin_all on public.blog_posts
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

grant select on public.blog_posts to anon;
grant select, insert, update, delete on public.blog_posts to authenticated;

-- Képek a bejegyzésekhez: nyilvános tárhely (a képek címe nyilvános), feltölteni és törölni csak admin tud.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog', 'blog', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do nothing;

create policy blog_images_admin_insert on storage.objects
  for insert to authenticated
  with check (bucket_id = 'blog' and public.is_admin());
create policy blog_images_admin_update on storage.objects
  for update to authenticated
  using (bucket_id = 'blog' and public.is_admin()) with check (bucket_id = 'blog' and public.is_admin());
create policy blog_images_admin_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'blog' and public.is_admin());
