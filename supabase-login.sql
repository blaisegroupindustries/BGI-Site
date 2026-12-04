-- BGI · Login inteligente (deteta se a conta existe) + perfil. Execute DEPOIS dos outros SQL. Pode repetir.
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists company text;
alter table public.profiles add column if not exists onboarded boolean default false;
update public.profiles set onboarded=true where onboarded is not true;
create or replace function public.my_role() returns text language sql security definer stable set search_path=public as $$select role from public.profiles where id=auth.uid()$$;
drop policy if exists self on public.profiles;
create policy self on public.profiles for update using(id=auth.uid()) with check(id=auth.uid() and role=public.my_role());
create or replace function public.email_exists(e text) returns boolean language sql security definer stable set search_path=public,auth as $$select exists(select 1 from auth.users where lower(email)=lower(e))$$;
grant execute on function public.email_exists(text) to anon,authenticated;
create or replace function public.new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles(id,email,role,full_name,phone,onboarded) values(new.id,new.email,case when exists(select 1 from public.invites where lower(email)=lower(new.email)) then 'admin' else 'client' end,coalesce(new.raw_user_meta_data->>'full_name',new.raw_user_meta_data->>'name'),new.raw_user_meta_data->>'phone',coalesce(new.raw_user_meta_data->>'onboarded','0')='1') on conflict (id) do nothing;
  return new;
exception when others then raise warning 'new_user: %',sqlerrm;return new;
end$$;
drop trigger if exists on_signup on auth.users;
create trigger on_signup after insert on auth.users for each row execute function public.new_user();
