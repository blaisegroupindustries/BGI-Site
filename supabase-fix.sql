-- BGI · Correção do erro "Database error saving new user". Cole no SQL Editor e execute (pode repetir).
create or replace function public.new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles(id,email,role) values(new.id,new.email,case when exists(select 1 from public.invites where lower(email)=lower(new.email)) then 'admin' else 'client' end) on conflict (id) do nothing;
  return new;
exception when others then raise warning 'new_user: %',sqlerrm;return new;
end$$;
drop trigger if exists on_signup on auth.users;
create trigger on_signup after insert on auth.users for each row execute function public.new_user();
alter function public.is_admin() set search_path=public;
alter function public.my_proc(uuid) set search_path=public;
alter function public.review_deliverable(uuid,text,text) set search_path=public;
alter function public.submit_payment(uuid,text) set search_path=public;
alter function public.notif_ev() set search_path=public;
alter function public.notif_msg() set search_path=public;
alter function public.notif_inv() set search_path=public;
alter function public.notif_del() set search_path=public;
insert into public.profiles(id,email,role) select id,email,case when lower(email) in (select lower(email) from public.invites) then 'admin' else 'client' end from auth.users on conflict do nothing;
update public.profiles set role='admin' where lower(email)='blairblaise70@gmail.com';
