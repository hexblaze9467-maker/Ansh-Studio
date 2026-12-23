create table if not exists admins(user_id uuid primary key references auth.users on delete cascade);
create or replace function is_admin() returns boolean language sql stable security definer as
$$ select exists(select 1 from admins where user_id=auth.uid()) $$;

create table if not exists projects(
 id uuid primary key default gen_random_uuid(), title text not null, category text not null,
 description text default '', thumbnail_url text, video_url text, before_url text, after_url text,
 featured boolean default false, published boolean default false, sort_order int default 0, created_at timestamptz default now());
create table if not exists messages(
 id uuid primary key default gen_random_uuid(), name text not null, email text not null, body text not null,
 read boolean default false, created_at timestamptz default now());
create table if not exists site_settings(key text primary key, value jsonb not null, updated_at timestamptz default now());

alter table admins enable row level security; alter table projects enable row level security;
alter table messages enable row level security; alter table site_settings enable row level security;
create policy "public reads published" on projects for select using (published or is_admin());
create policy "admin writes projects" on projects for all using (is_admin()) with check (is_admin());
create policy "anyone sends message" on messages for insert with check (length(body)<5000);
create policy "admin manages messages" on messages for all using (is_admin()) with check (is_admin());
create policy "public reads settings" on site_settings for select using (key<>'theme_draft' or is_admin());
create policy "admin writes settings" on site_settings for all using (is_admin()) with check (is_admin());

insert into storage.buckets(id,name,public) values('media','media',true) on conflict do nothing;
create policy "public reads media" on storage.objects for select using (bucket_id='media');
create policy "admin writes media" on storage.objects for all using (bucket_id='media' and is_admin()) with check (bucket_id='media' and is_admin());
-- After creating your user in Auth > Users, run:  insert into admins values ('<your-user-uuid>');
