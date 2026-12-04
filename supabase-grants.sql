-- BGI · Correção de "permission denied for table ..." (convidar admin, criar processo, etc.)
-- Cole no Supabase > SQL Editor > Run. Pode repetir sempre que quiser.
-- As políticas (RLS) continuam a decidir quem vê o quê; isto só dá ao site acesso às tabelas.
grant usage on schema public to anon, authenticated;

-- Tabelas só para quem tem sessão iniciada (admin e clientes, filtrado pelas políticas RLS)
grant select, insert, update, delete on
  public.profiles, public.processes, public.deliverables, public.invoices,
  public.messages, public.files, public.notifs, public.invites,
  public.site_edits, public.site_settings
to authenticated;

-- Experimentos A/B: visitantes também leem os ativos
grant select on public.experiments to anon;
grant select, insert, update, delete on public.experiments to authenticated;

-- Recolha de visitantes (cliques, sessões, mapa de calor): anónimos só inserem
grant insert on public.sessions, public.events, public.rec to anon, authenticated;
grant select, update, delete on public.sessions, public.events, public.rec to authenticated;

-- Definições do site visíveis a todos (se a política permitir)
grant select on public.site_edits, public.site_settings to anon;

-- Sequências e funções
grant usage, select on all sequences in schema public to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.my_proc(uuid) to authenticated;
grant execute on function public.review_deliverable(uuid,text,text) to authenticated;
grant execute on function public.submit_payment(uuid,text) to authenticated;

-- Para tabelas futuras
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant usage, select on sequences to anon, authenticated;

-- Garante que o admin existe
insert into public.invites(email) values('blairblaise70@gmail.com') on conflict do nothing;
update public.profiles set role='admin' where lower(email)='blairblaise70@gmail.com';
