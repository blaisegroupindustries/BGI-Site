-- ============================================================================
-- BGI Serviços — Políticas de segurança recomendadas (Row Level Security)
-- ============================================================================
-- IMPORTANTE: Este ficheiro é um PONTO DE PARTIDA, escrito a partir do que o
-- frontend (admin.html, admin-extra.js, conta.html, edits.js, tracker.js)
-- assume sobre cada tabela. Antes de executar no SQL Editor do Supabase:
--   1. Confirme os nomes exatos das colunas no seu schema (auth > profiles.id
--      deve ser o mesmo UUID de auth.users.id).
--   2. Execute primeiro num projeto de TESTE, nunca direto em produção.
--   3. Depois de aplicar, teste com 2 contas "cliente" diferentes e confirme
--      que uma não vê os dados da outra.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 0. Função auxiliar: é o utilizador atual um admin?
-- ---------------------------------------------------------------------------
create or replace function is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists(
    select 1 from profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- 1. profiles — cada utilizador só pode ler/editar o PRÓPRIO perfil.
--    A coluna "role" NUNCA pode ser alterada diretamente pelo cliente:
--    isso só pode acontecer via a função admin_set_role() abaixo.
-- ---------------------------------------------------------------------------
alter table profiles enable row level security;

drop policy if exists "profiles_select_own_or_admin" on profiles;
create policy "profiles_select_own_or_admin" on profiles
  for select using (id = auth.uid() or is_admin());

drop policy if exists "profiles_update_own_no_role" on profiles;
create policy "profiles_update_own_no_role" on profiles
  for update using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from profiles where id = auth.uid()));
-- ^ garante que o próprio update do cliente (nome, telefone, empresa) nunca
--   consegue mudar a coluna role, mesmo que o JS seja alterado no navegador.

-- Função RPC: só um admin pode promover/despromover outro utilizador.
create or replace function admin_set_role(target_id uuid, new_role text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not is_admin() then
    raise exception 'Apenas administradores podem alterar papéis.';
  end if;
  if new_role not in ('admin','client') then
    raise exception 'Papel inválido.';
  end if;
  update profiles set role = new_role where id = target_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- 2. processes — um cliente só vê os processos com o SEU client_email;
--    admin vê tudo. Escrita (insert/update/delete) só para admin.
-- ---------------------------------------------------------------------------
alter table processes enable row level security;

drop policy if exists "processes_select_own_or_admin" on processes;
create policy "processes_select_own_or_admin" on processes
  for select using (
    is_admin() or client_email = (select email from auth.users where id = auth.uid())
  );

drop policy if exists "processes_write_admin_only" on processes;
create policy "processes_write_admin_only" on processes
  for all using (is_admin()) with check (is_admin());

-- ---------------------------------------------------------------------------
-- 3. deliverables / invoices / messages / files — visíveis apenas a quem
--    pode ver o processo "pai"; escrita restrita (ver comentários).
-- ---------------------------------------------------------------------------
alter table deliverables enable row level security;
drop policy if exists "deliverables_select" on deliverables;
create policy "deliverables_select" on deliverables for select using (
  is_admin() or exists(select 1 from processes p where p.id = deliverables.process_id
    and p.client_email = (select email from auth.users where id = auth.uid()))
);
drop policy if exists "deliverables_write_admin" on deliverables;
create policy "deliverables_write_admin" on deliverables for all
  using (is_admin()) with check (is_admin());
-- Nota: a aprovação do cliente ("Aprovar" / "Pedir alterações") já passa pela
-- função RPC review_deliverable() existente — mantenha-a como "security definer"
-- e confirme lá dentro que o processo pertence ao auth.uid() atual.

alter table invoices enable row level security;
drop policy if exists "invoices_select" on invoices;
create policy "invoices_select" on invoices for select using (
  is_admin() or exists(select 1 from processes p where p.id = invoices.process_id
    and p.client_email = (select email from auth.users where id = auth.uid()))
);
-- Nenhuma policy de UPDATE direta aqui: a confirmação de pagamento só pode
-- acontecer via as funções RPC abaixo (admin_confirm_payment / submit_payment).

alter table messages enable row level security;
drop policy if exists "messages_select" on messages;
create policy "messages_select" on messages for select using (
  is_admin() or exists(select 1 from processes p where p.id = messages.process_id
    and p.client_email = (select email from auth.users where id = auth.uid()))
);
drop policy if exists "messages_insert" on messages;
create policy "messages_insert" on messages for insert with check (
  is_admin() or exists(select 1 from processes p where p.id = messages.process_id
    and p.client_email = (select email from auth.users where id = auth.uid()))
);

alter table files enable row level security;
drop policy if exists "files_select" on files;
create policy "files_select" on files for select using (
  is_admin() or exists(select 1 from processes p where p.id = files.process_id
    and p.client_email = (select email from auth.users where id = auth.uid()))
);
drop policy if exists "files_insert" on files;
create policy "files_insert" on files for insert with check (
  is_admin() or exists(select 1 from processes p where p.id = files.process_id
    and p.client_email = (select email from auth.users where id = auth.uid()))
);

-- Função RPC: só admin pode marcar uma fatura como paga diretamente.
create or replace function admin_confirm_payment(invoice_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not is_admin() then
    raise exception 'Apenas administradores podem confirmar pagamentos.';
  end if;
  update invoices set status = 'pago', paid_at = now() where id = invoice_id;
end;
$$;

-- Função RPC: o cliente só pode submeter a REFERÊNCIA do pagamento da sua
-- própria fatura (não pode marcar como "pago" sozinho — fica "em verificação").
create or replace function submit_payment(i uuid, r text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare owner text;
begin
  select p.client_email into owner from invoices iv join processes p on p.id = iv.process_id where iv.id = i;
  if owner is null or owner <> (select email from auth.users where id = auth.uid()) then
    raise exception 'Fatura não encontrada ou não pertence a este utilizador.';
  end if;
  update invoices set status = 'em verificação', ref = r where id = i;
end;
$$;

-- ---------------------------------------------------------------------------
-- 4. site_edits / site_settings / experiments — o editor visual e as
--    configurações do site aplicam-se a TODOS os visitantes (edits.js lê
--    estas tabelas com a chave pública). Por isso a ESCRITA tem de ser
--    estritamente admin-only; a LEITURA pode continuar pública.
-- ---------------------------------------------------------------------------
alter table site_edits enable row level security;
drop policy if exists "site_edits_select_public" on site_edits;
create policy "site_edits_select_public" on site_edits for select using (true);
drop policy if exists "site_edits_write_admin_only" on site_edits;
create policy "site_edits_write_admin_only" on site_edits for all
  using (is_admin()) with check (is_admin());

alter table site_settings enable row level security;
drop policy if exists "site_settings_select_public" on site_settings;
create policy "site_settings_select_public" on site_settings for select using (true);
drop policy if exists "site_settings_write_admin_only" on site_settings;
create policy "site_settings_write_admin_only" on site_settings for all
  using (is_admin()) with check (is_admin());

alter table experiments enable row level security;
drop policy if exists "experiments_select_public" on experiments;
create policy "experiments_select_public" on experiments for select using (true);
drop policy if exists "experiments_write_admin_only" on experiments;
create policy "experiments_write_admin_only" on experiments for all
  using (is_admin()) with check (is_admin());

-- ---------------------------------------------------------------------------
-- 5. notifs / invites / profiles(team) — só admin lê/escreve.
-- ---------------------------------------------------------------------------
alter table notifs enable row level security;
drop policy if exists "notifs_admin_only" on notifs;
create policy "notifs_admin_only" on notifs for all using (is_admin()) with check (is_admin());

alter table invites enable row level security;
drop policy if exists "invites_admin_only" on invites;
create policy "invites_admin_only" on invites for all using (is_admin()) with check (is_admin());

-- ---------------------------------------------------------------------------
-- 6. sessions / events / rec — analytics. Escrita pública (o tracker.js usa
--    a chave anon antes do login), mas LEITURA só para admin — um visitante
--    normal não deve conseguir ler o tráfego/gravações de outros visitantes.
-- ---------------------------------------------------------------------------
alter table sessions enable row level security;
drop policy if exists "sessions_insert_public" on sessions;
create policy "sessions_insert_public" on sessions for insert with check (true);
drop policy if exists "sessions_select_admin_only" on sessions;
create policy "sessions_select_admin_only" on sessions for select using (is_admin());

alter table events enable row level security;
drop policy if exists "events_insert_public" on events;
create policy "events_insert_public" on events for insert with check (true);
drop policy if exists "events_select_admin_only" on events;
create policy "events_select_admin_only" on events for select using (is_admin());

alter table rec enable row level security;
drop policy if exists "rec_insert_public" on rec;
create policy "rec_insert_public" on rec for insert with check (true);
drop policy if exists "rec_select_admin_only" on rec;
create policy "rec_select_admin_only" on rec for select using (is_admin());

-- ============================================================================
-- Depois de aplicar: ajuste admin-extra.js / admin-editor.js se alguma função
-- RPC tiver um nome diferente do que já existe no seu projeto (confirmei nos
-- ficheiros que review_deliverable() e submit_payment() já existiam — reveja
-- a implementação real deles no seu projeto e alinhe com o padrão acima).
-- ============================================================================
