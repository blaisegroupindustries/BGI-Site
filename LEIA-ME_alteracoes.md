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
