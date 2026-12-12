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

---

## Ronda 8: arrumação (sem mudar o desenho)

Tudo o que não depende de decisões de design nem de conteúdo. A aparência em repouso é a mesma:
geometria igual em 112 elementos medidos (computador e telemóvel), sem erros de JavaScript.

### Segurança
- **Admin, separador Contas:** o email do cliente ia dentro de código inline (`onclick='…'`). Um email com
  apóstrofo podia executar script na sessão do administrador. Passou a `data-email` + função `newProjFor()`.
- **Admin, ficheiros:** o caminho (`files.path`) também ia em código inline e um cliente consegue gravar o
  que quiser nessa coluna. Passou a `data-p` (admin-ui.js, admin-extra.js e conta.html).
- **Admin, mapa de calor e gravações:** as `iframe` aceitavam qualquer endereço vindo de `events.page` e `rec`,
  que qualquer visitante anónimo consegue escrever (`javascript:` executava no admin). Nova `safePath()` só
  aceita caminhos do próprio site; as `iframe` ficam também com `sandbox`.
- `esc()` (admin e conta) passa a escapar também a aspa simples.

### Inconsistências
- Recibos já não dizem «Engenharia de Marcas» (admin-extra.js e conta.html).

### Peso e higiene
- supabase-js deixou de carregar nas 8 páginas públicas (só admin e conta precisam).
- FontAwesome removido de 6 páginas; o pedido usa 16 ícones SVG próprios (sprite inline).
- Apagados: 4 JPG sem uso (AJ/CW/REI/ZAV_ex.jpg) e favicon-192.png / favicon-512.png.
- CSS: removido código morto (brilho «glow», varrimento de luz, `@property --ang`, `wa-in`, animações
  duplicadas). Versão de cache `?v=20261211`; sitemap atualizado.

### Movimento (regras da skill do Emil)
- 35 regras `:hover` passam a valer só com rato (`@media (hover:hover) and (pointer:fine)`); no toque deixam de «ficar presas».
- Hovers que animavam `padding` (serviços, FAQ, contactos) passam a `transform`.
- Zoom das imagens: 800 ms → 240 ms. Removido `will-change` permanente.
- Barra de progresso anima `transform` em vez de `width`. Contador atualiza só os números (antes refazia o HTML a cada segundo).
- Movimento reduzido: um único bloco; remove deslocamentos e animações contínuas e mantém cor/opacidade.
- Admin e conta: `transition: all` trocada por propriedades concretas; modais e avisos têm entrada (≤220 ms) e saída (≤180 ms); tabelas do admin deslizam no telemóvel.

### Fica para decidir (precisa de si)
- `email_exists` está aberta a visitantes (permite saber que emails têm conta).
- `tracker.js` chama `ipapi.co` (terceiro) para país/cidade.
- Tabelas `events`, `sessions`, `rec` aceitam escrita anónima sem limite.
- Termos ainda falam em Essential/Impact/Partner/Executive; o site vende Start e Growth.
- «Escolas» promove uma demo que não existe; 2 projetos continuam em `github.io`.
- **Antes da Fase 1:** limpar `site_edits` (os seletores guardados partem quando o HTML mudar).

---

## Ronda 9: página inicial redesenhada

**Só a página inicial (index.html) usa o desenho novo.** As restantes páginas continuam com o estilo antigo (style.css).

- Ficheiros novos: `home.css` (todo o desenho) e `home-fx.js` (inércia do rato no palco 3D). A home já não carrega `style.css` nem `fx.js`.
- Um só tema claro: creme `#F7F4EE`, azul-marinho `#0B1F36`, amarelo do logótipo `#F2B134`. Fontes: Bricolage Grotesque e Atkinson Hyperlegible (Caveat removida).
- Estrutura: herói, projetos (4 casos grandes), serviços, como funciona, preços, perguntas, quem somos, análise gratuita, contactos.
- Removidos da home: faixa «já é cliente», secção «para o seu tipo de negócio» (incluía «Escolas», que não tem demo), mock da área do cliente, letreiro, e a contagem em caixas (a barra de cima mostra dias, horas e minutos).
- A faixa «Cliente Fundador» e os preços riscados continuam a depender da promoção (`promo.js`): desaparecem sozinhos depois de 31/12.
- Movimento: palavras do título a subir, marcador amarelo que se desenha, palco 3D do herói (entrada em profundidade, inércia do rato só em ecrã largo com rato, deriva por camadas com o scroll), casos que se «descobrem» com a imagem a mover-se dentro da moldura, linha dos passos que se desenha, três folhas 3D dos serviços, cartões de preços que sobem em sequência. Tudo com `transform`, `opacity` e `clip-path`; ease-out; 200 a 1000 ms. Com «movimento reduzido» tudo aparece no estado final.
- Estados escondidos só existem com a classe `js` (se o JavaScript falhar, o conteúdo fica visível).
- `promo.js`: a barra deixa de mostrar segundos e verifica a cada 15 s.
- **Atenção:** o HTML da home mudou por completo. Limpar a tabela `site_edits` (as edições guardadas apontam para o HTML antigo).

### Ronda 9b: mais profundidade 3D na página inicial
- **Casos:** cada moldura vira-se para si ao entrar (rotação de 9° que se endireita com o scroll, animação por scroll sem JavaScript) e inclina-se até 3,2° para o rato, com a placa amarela por trás.
- **Passos:** o número entra como uma moeda que gira (850 ms), um passo depois do outro.
- **Serviços:** as três folhas respondem ao rato com inércia, como o palco do herói.
- **Preços:** os cartões levantam-se de baixo em perspetiva.
- **Herói:** a placa amarela passa a ser a terceira camada de parallax com o scroll.
- Sem objetos a flutuar, sem brilhos que seguem o rato e sem inclinar texto de cartões. Rato e inclinação só com ponteiro fino; com «movimento reduzido» tudo fica estático e no estado final. Em telemóvel não há scroll horizontal.

---

## Ronda 10: páginas interiores com o mesmo desenho

website, branding, marketing, pedido, agendar, termos e 404 passam a usar `home.css` + `pages.css` (já não carregam `style.css`; só conta.html e admin.html ainda o usam).

- Cabeçalho, rodapé, barra da promoção e botões de WhatsApp iguais aos da home.
- Cada página tem o seu cabeçalho azul-marinho com as **folhas 3D** e etiquetas tiradas do próprio conteúdo: site «Site / Loja / Reservas»; logótipo «A cores / Preto / Branco»; redes «Posts / Gestão / Relatório»; pedido «Pacote / Extras / Mensal»; agendar «15 min / Chamada / WhatsApp»; 404 «4 / 0 / 4».
- Páginas de serviço: cabeçalho, texto com imagem (que se «descobre»), linhas numeradas que se revelam, perguntas frequentes e faixa final. O texto é o que já existia, reorganizado; as perguntas são as da home.
- Preços por `data-p` e a frase «preço de lançamento até 31/12» só aparece com a promoção ligada (`.promo-only`). Depois de 31/12 mostram os preços normais sem riscos (testado a simular 2 de janeiro).
- Pedido: mesma lógica (`pedido.js` intocado); cartões e extras escolhidos com a «placa» amarela; resumo em azul-marinho; ecrã final com a moeda a girar; barra de total fixa no telemóvel.
- Termos: texto intacto (verificadas as 57 frases e os 22 títulos do original), com índice lateral. **Continuam a falar em Essential/Impact/Partner/Executive** (decisão pendente).
- Ficam para a próxima: `conta.html` (área do cliente) e `admin.html`.
