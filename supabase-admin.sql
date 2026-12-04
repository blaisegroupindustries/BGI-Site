-- BGI · CORREÇÃO DO ADMINISTRADOR. Cole no Supabase > SQL Editor > Run. Pode repetir sempre que quiser.
-- 1) garante o convite do admin (escreva o email EXATAMENTE como aparece no canto do painel quando entra)
insert into public.invites(email) values('blairblaise70@gmail.com') on conflict do nothing;
-- 2) cria perfis em falta para contas que já existem
insert into public.profiles(id,email,role) select id,email,'client' from auth.users on conflict (id) do nothing;
-- 3) promove já todos os emails convidados
update public.profiles set role='admin' where lower(email) in (select lower(email) from public.invites);
-- 4) a partir de agora, ser convidado chega para ser admin, mesmo que o perfil tenha sido criado antes
create or replace function public.is_admin() returns boolean language sql security definer stable set search_path=public as $$
  select exists(select 1 from profiles where id=auth.uid() and role='admin')
      or exists(select 1 from invites where lower(email)=lower(auth.jwt()->>'email'))$$;
-- 5) o site chama isto ao entrar: se o email estiver convidado, o perfil passa a admin
create or replace function public.sync_admin() returns text language plpgsql security definer set search_path=public as $$
begin
  insert into profiles(id,email,role) values(auth.uid(),auth.jwt()->>'email','client') on conflict (id) do nothing;
  if exists(select 1 from invites where lower(email)=lower(auth.jwt()->>'email')) then update profiles set role='admin' where id=auth.uid(); end if;
  return (select role from profiles where id=auth.uid());
end$$;
grant execute on function public.sync_admin() to authenticated;
-- 6) o próprio utilizador pode ver o seu perfil (necessário se o perfil não existia)
drop policy if exists own on public.profiles;
create policy own on public.profiles for select using(id=auth.uid() or is_admin());
-- 7) cabeçalhos do cliente: nomes e contactos visíveis ao admin
select email, role from public.profiles order by role, email;
