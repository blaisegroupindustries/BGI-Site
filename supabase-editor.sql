-- BGI · Editor do site. Execute DEPOIS do supabase.sql (SQL Editor > Run). Pode ser executado mais de uma vez.
create table if not exists site_edits(id uuid primary key default gen_random_uuid(),page text not null default '*',selector text,action text not null,value text,label text,active boolean default true,created timestamptz default now());
create table if not exists site_settings(key text primary key,value text,updated timestamptz default now());
alter table site_edits enable row level security;alter table site_settings enable row level security;
drop policy if exists pub on site_edits;drop policy if exists adm on site_edits;drop policy if exists pub on site_settings;drop policy if exists adm on site_settings;
create policy pub on site_edits for select to anon,authenticated using(active);
create policy adm on site_edits for all using(is_admin()) with check(is_admin());
create policy pub on site_settings for select to anon,authenticated using(true);
create policy adm on site_settings for all using(is_admin()) with check(is_admin());
insert into storage.buckets(id,name,public) values('site','site',true) on conflict do nothing;
drop policy if exists site_ins on storage.objects;drop policy if exists site_del on storage.objects;
create policy site_ins on storage.objects for insert to authenticated with check(bucket_id='site' and is_admin());
create policy site_del on storage.objects for delete to authenticated using(bucket_id='site' and is_admin());
