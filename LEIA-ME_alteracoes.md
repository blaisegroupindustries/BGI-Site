# BGI Serviços: alterações e pendentes

## O que mudou
- Todo o visual (style.css): fundo #0E0E0E, cartões #1A1A1A/#262626, laranja #FF6A00 só em botões principais, secções claras #F4F4F4. Sem azul. Títulos em Bricolage Grotesque, texto em Atkinson Hyperlegible (desenhada para ser muito legível).
- index.html reescrita com as 10 secções pedidas, por ordem. Textos novos e curtos, só com factos que já estavam no site ou nos Termos (50% de sinal, 2 rondas de ajustes, M-Pesa/E-Mola).
- Cabeçalho: logótipo, menu e botão "Pedir orçamento" sempre visível (também no telemóvel). Botão flutuante de WhatsApp com a mensagem pré-escrita.
- Projetos com capturas reais em WebP e legendas "Feito para X, em Y". Fotos de banco de imagens (Unsplash) removidas.
- Logótipo: criadas as versões BGI_logo_branco.png e BGI_logo_preto.png. BGI_logo.png (usado pelo Google) passou a preto sobre branco. Favicons, ícones e og-image refeitos, sem azul.
- Páginas website, branding, marketing, 404 e agendar com texto reescrito. Pedido e termos mantêm o conteúdo, com o novo visual.
- "Engenharia de Marcas", "BGI Digital" e o email antigo retirados do site e dos dados estruturados. Dados estruturados sem morada.
- Sitemap actualizado (sem pedido.html, que é noindex). Apagadas 3 páginas vazias "Hello, World!".
- Medição: app.js regista cliques em WhatsApp, orçamento e telefone, e o envio dos formulários.
- Formulário "Análise gratuita" por Formspree (mesmo endereço do pedido).

## Por fazer
1. Medição: escreva o ID do Google Analytics em BGI_GA_ID (início de app.js). Sem ID, nada é enviado.
2. Quem somos: o texto é provisório (há um comentário no HTML). Falta a história real de quem assina.
3. Escolas: não existe demo. O cartão diz "em preparação".
4. Residencial Indelével e Zavanna Build ainda abrem em blaisegroupindustries.github.io. Mudar para um endereço novo.
5. Os Termos e Condições falam em planos Essential/Impact/Partner/Executive, diferentes de Start/Growth. Rever.
6. Não há email público. Se quiser um, crie um no domínio bgiservicos.com.
7. Ortografia: mantive "projetos", como o site já usava, e não "projectos".
8. Regra do laranja: cabeçalho, herói e WhatsApp flutuante pedem laranja ao mesmo tempo. Mantive como no pedido.

## Segunda ronda: detalhe e conversa gratuita
- Frase do herói: voltou "Presença digital que traz clientes." (provisória, à espera da sua escolha).
- Novo ficheiro fx.js (luz laranja que segue o rato nos cartões, inclinação das molduras, linha no cabeçalho ao descer).
- Herói com brilho laranja a respirar, duas molduras de navegador (Casa Windows e Residencial), selo giratório "feito em Moçambique" e nota manuscrita. Molduras também nos projetos.
- Faixa lenta com os nomes dos projetos, linha que se desenha nos 3 passos, cartão Growth com borda de luz, contador em caixas, botões com brilho e varrimento de luz, WhatsApp flutuante com anel que pulsa.
- Textura de grão muito leve em todo o site. Tudo pára com "reduzir movimento" activo no telemóvel.
- "Agende uma conversa gratuita de 15 minutos" aparece 9 vezes na página inicial (herói, serviços, nichos, preços, análise, quem somos, FAQ, contactos, rodapé) e nas páginas de Site, Logótipo e Redes sociais. Sempre como ligação ou botão secundário, para manter um único laranja por ecrã. A página agendar.html passou a "Agendar conversa gratuita".

## Terceira ronda: tema duplo, cinzentos e correções
- Tema escuro e claro automáticos, conforme o navegador (prefers-color-scheme). Logótipo preto no claro e branco no escuro. Secções de contraste invertem-se (claras no tema escuro, escuras no tema claro). Rodapé sempre escuro.
- Cinzentos: os fundos passam do preto ao cinzento e voltam, em degradé, entre secções (variáveis --bg-soft e --bg-mid em style.css).
- Laranja usado como texto escurece no tema claro (#B34700) para ser legível.
- Retirado "Lichinga" e "Niassa" de todo o site (textos, metadados, selo, dados estruturados, imagem de partilha). Só Moçambique.
- Auditoria automática nos 2 temas, telemóvel e computador, 8 páginas: contraste (WCAG AA), alvos de toque de 48 px, textos alternativos, scroll lateral e erros de JavaScript. Corrigidos: rodapé, logótipo, atalhos do herói e barra de promoção com alvos pequenos, e o verde de "poupa" no tema claro.
- Testado: menu do telemóvel abre e fecha, âncoras não ficam tapadas pelo cabeçalho, FAQ, validação do formulário e contador.

## Quarta ronda: paleta azul e movimento
- Paleta da marca em style.css (--color-1 a --color-7): azul principal #133251 / #246392 / #1b4e78, dourado #c0a561 como destaque, cinzentos #414141 e #6a6b6a. Acabou o laranja.
- Tema escuro: fundos em azul-marinho, botões principais em dourado com texto azul escuro. Tema claro: fundos azulados claros, botões principais em azul #133251. Secções invertidas trocam entre si (claras no escuro, azul-marinho no claro).
- Logótipo azul (BGI_logo_azul.png) no tema claro e branco no escuro. BGI_logo.png (Google) passou a azul sobre branco. Favicons, ícones da app e og-image refeitos em azul-marinho. BGI_logo_preto.png removido.
- Movimento (princípios de Emil Kowalski): botões encolhem ao carregar, uma só entrada do herói em cascata, revelação mais subtil ao descer, WhatsApp aparece uma vez, FAQ abre com altura suave, menu do telemóvel com links em cascata, elevação só com rato (sem "hover" preso no toque).
- Retirado o que só repetia sem servir: pulso do WhatsApp, brilho a respirar no herói, balanço da moldura, selo a girar, borda a rodar no plano Growth, brilhos nos textos e varrimento de luz nos botões.
- Mantido: faixa com nomes dos projetos, luz que segue o rato e inclinação das molduras (só com rato). Tudo respeita "reduzir movimento".
- Pendente: nas páginas website, branding, marketing, agendar e pedido só testei o carregamento do CSS pelo mesmo ficheiro; vale abrir uma a uma no telemóvel.

## Quinta ronda: botões em amarelo vivo com brilho
- O dourado (#c0a561) parecia castanho pálido e saiu. Botões, pontos e detalhes de destaque usam agora o amarelo do anel do logótipo, #FCB426 (variável --yellow em style.css), com texto azul-marinho. Passagem do rato: #FFC94D.
- Brilho que respira nos botões principais e no WhatsApp (animação "glow", 2,4 s). Com o rato por cima, o brilho pára e fica forte. Com "reduzir movimento" fica um brilho fixo, sem animar.
- Em texto pequeno e linhas decorativas o amarelo só aparece sobre fundo escuro. No tema claro essas partes usam azul (--color-4), porque amarelo sobre branco não se lê.
- Imagem de partilha (og-image.png) com o botão em amarelo.

## Sexta ronda: amarelo igual ao do logótipo
- Medi o anel do logótipo oficial: é um gradiente de #FCB729 (canto superior esquerdo) a #F5970A (canto inferior direito), média #F8A719. O amarelo plano da ronda anterior só correspondia à ponta clara.
- Botões (Pedir orçamento, grandes, formulários, WhatsApp) usam agora esse mesmo gradiente a 135° (variáveis --y1 e --y2 em style.css). Pontos, linhas e textos de destaque usam a média (--yellow, #F8A719). O brilho segue a mesma cor.
- og-image.png com o botão no mesmo gradiente.

## Sétima ronda: logótipo novo, área do cliente e painel admin
- Logótipo novo (anel + BGI, sem "Engenharia de Marcas") em todo o site: BGI_logo_azul.png (tema claro), BGI_logo_branco.png (tema escuro), BGI_logo.png e todos os favicons/ícones refeitos. og-image.png refeita com o logótipo novo.
- Correção do admin: executar supabase-admin.sql no Supabase. O site chama sync_admin() ao entrar, por isso um email convidado passa a admin mesmo que o perfil já existisse como cliente. Se a conta não for admin, o painel mostra com que email entrou e o que fazer.
- conta.html redesenhada: ecrã de entrada em duas colunas, passos 1/2/3, botões Voltar ao site e Contactar a BGI (WhatsApp) sempre visíveis, "Próximo passo" no topo do portal, separador Resumo com histórico, estado vazio com ações, atalhos (orçamento, agendar, WhatsApp, termos).
- admin.html: novo login, título e subtítulo por secção, projetos com etapas, progresso, entregas, faturas, ficheiros e conversa, janelas em vez de caixas de texto, separador Contas (nome, telemóvel, empresa, WhatsApp). Ficheiros novos: admin-ui.css e admin-ui.js.
- Admin, abas novas: Pedidos (pagamentos a verificar, mensagens por responder, alterações pedidas, entregas à espera, contactos do site), Documentos (todos os ficheiros e entregas) e Relatórios (receita por mês, projetos por etapa e serviço).
