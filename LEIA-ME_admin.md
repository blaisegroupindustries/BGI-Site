# BGI · Admin, Área do cliente e Editor do site
1. SQL Editor do Supabase, por esta ordem: supabase.sql, supabase-editor.sql, supabase-login.sql (e supabase-fix.sql se já tinha corrido o primeiro).
2. Crie conta em conta.html com blairblaise70@gmail.com (fica admin). Painel: admin.html.
3. Login com Google: Google Cloud Console > Credenciais > ID de cliente OAuth (Web) com o redirect
   https://yviorbyptfrbyyjgvtuh.supabase.co/auth/v1/callback ; depois Supabase > Authentication > Providers > Google (cole Client ID e Secret).
4. Supabase > Authentication > URL Configuration: Site URL = o seu domínio; em Redirect URLs adicione /conta.html e /admin.html do domínio.
5. Editor do site: admin.html > Editor do site (clique no elemento) e Configurações.
6. Se aparecer "permission denied for table ..." (ex.: ao convidar admin ou criar processo), corra supabase-grants.sql no SQL Editor. Corra-o também depois de repetir supabase.sql (que apaga as tabelas e as permissões).
