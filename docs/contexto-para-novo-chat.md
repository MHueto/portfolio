# Contexto para continuar num novo chat

Atualizado em 03/12/2026. Abra o novo chat nesta mesma pasta e peça: "Leia `docs/contexto-para-novo-chat.md` e continue". Você também pode colar este texto direto no chat.

## 1. O projeto
- Portfólio de **Mateus Hueto**, desenvolvedor web, na pasta `C:\Users\eletr\Documents\Portifólio`.
- Feito em **Astro 7**, como site estático. A pasta **não** é um repositório git.
- Objetivo: impressionar quem visita e transformar a visita em cliente (sites sob medida para negócios).
- `PRODUCT.md` (produto, público e tom) e `DESIGN.md` (visual) mandam na estética. Toda decisão visual nova vai para o `DESIGN.md`. As regras de trabalho estão no `CLAUDE.md`.

## 2. Regras que não podem ser quebradas
- Responder em português do Brasil, com linguagem simples.
- O Mateus domina **HTML, CSS, Git e GitHub**; de JavaScript, sabe quase nada. **Nunca listar nem prometer outras tecnologias no site.** Preferir HTML e CSS; quando precisar de JS, fazer curto, separado e comentado.
- Uma paleta só, a "Summer Ocean Breeze" do Coolors: `#E63946` `#F1FAEE` `#A8DADC` `#457B9D` `#1D3557`.
- **Sem localização** no site e no SEO: nada de cidade, região ou "todo o Brasil". Sem nicho. Só "orçamento grátis", sem preço.
- Contatos públicos:
  - WhatsApp (19) 99502-7430 (`5519995027430`)
  - **dev.hueto@gmail.com**
  - https://github.com/MHueto
  - Instagram fica vazio até ele mandar.
  - O e-mail pessoal da conta dele é privado e nunca deve ser publicado.
- As animações podem ser elaboradas, mas **o site nunca pode deixar de abrir**. Sem JS, ou com "reduzir movimento" ligado, todo o conteúdo aparece.
- Projeto fictício sempre aparece como "Conceito", com:
  - faixa no topo da página;
  - etiqueta e nota explicando que é fictício;
  - `noindex`;
  - o aviso "preços de exemplo".
- Nada de "cara de IA" (veja o `CLAUDE.md`).

## 3. O que já está pronto
O build gera 9 páginas e foi testado no computador e no celular.

**A página inicial (`/`), em ordem:**
1. Abertura "WEB DEVELOPER": tela vermelha em que, ao rolar, as letras giram e a "câmera" entra no D (`src/scripts/abertura.js` + CSS).
2. Quem sou: "Sites feitos à mão para o seu negócio ser encontrado e escolhido."
3. "O que eu faço": galeria de 6 painéis que anda para o lado ao rolar.
4. Antes e depois da Eletromin, com um controle deslizante.
5. Lista de projetos. Cada um tem uma etiqueta (Cliente real, Conceito ou Projeto pessoal), e no computador uma prévia segue o cursor.
6. Como eu trabalho (4 passos).
7. Sobre mim, com a lista "Comigo é assim".
8. Contato:
   - WhatsApp;
   - e-mail montado por JS, para dificultar spam;
   - GitHub;
   - formulário que abre o WhatsApp ou o e-mail.
9. Rodapé com o tempo real de carregamento.

**As páginas de projeto, em `/projetos/<slug>/`:**
- `eletromin`: cliente real;
- `ponto-do-cafe`, `chapa-41` e `lambeijo`: conceitos;
- `memorias-perdidas`: o jogo, projeto pessoal.

**Os sites conceito, feitos só com HTML e CSS:**
- `/conceitos/chapa-41/`: uma hamburgueria;
- `/conceitos/lambeijo/`: um pet shop;
- `/conceitos/ponto-do-cafe/`: um site de estudo antigo do Mateus, refeito. O antigo continua em https://mhueto.github.io/.
- Nos três, o botão do WhatsApp abre a mensagem pronta, sem número.

**SEO:**
- título, descrição e canonical;
- Open Graph com a imagem `public/og.png`;
- JSON-LD: a pessoa aparece sem o e-mail, e `knowsAbout` só lista o que ele domina;
- `sitemap.xml` (início e projetos) e `robots.txt`.

**Já removidos a pedido dele:** o projeto Ordem VTT e a seção "Ferramentas que uso".

## 4. Reorganização de pastas e códigos: concluída em 03/12/2026
- O mapa das pastas e "onde mexer para mudar o quê" estão no `README.md` da raiz.
- A página inicial virou componentes em `src/components/inicio/`; o que se repete está em `comum/`, e a faixa dos conceitos em `conceitos/`.
- O `global.css` só junta as partes de `src/styles/comum/`, `src/styles/inicio/` e `pagina-projeto.css`, **na ordem**. Os conceitos têm o CSS em `src/styles/conceitos/`.
- O `interacoes.js` foi dividido em `revelar.js`, `galeria.js`, `antes-depois.js` e `previa-projetos.js`. O que eles têm em comum está em `movimento.js`. Cada componente importa o seu script.
- As imagens estão numa pasta por projeto (`src/assets/projetos/<slug>/`).
- O `FERRAMENTAS-CLAUDE.md` foi para `docs/`.
- Conferido: as mesmas 229 regras de CSS; o HTML igual ao anterior; o CSS dos conceitos idêntico; 9 páginas com código 200; sem erros no console; interações testadas no computador e no celular.
- Backup do estado anterior em `.backup-reorganizacao/`, com o build antigo em `dist-referencia/`. Pode apagar quando tudo estiver aprovado.
- A imagem `src/assets/projetos/eletromin/antes-celular.png` não é usada em lugar nenhum.

## 5. Outras pendências
- O Mateus ainda não confirmou os textos do "Sobre mim" nem a história do Ponto do Café ("site de estudo meu"; "cada projeto novo me ensina algo").
- Reescrever o `DESIGN.md` inteiro e atualizar `.impeccable/surfaces/src-pages-index-astro.md`, que ainda descreve a direção antiga ("ímãs de geladeira").
- Rodar `/impeccable critique`, `/impeccable polish`, `/impeccable audit` e `/security-review`. O `/security-review` precisa de git.
- Quando ele mandar:
  - o link do Instagram, que vai no campo `instagram` de `src/data/site.js`;
  - a foto dele para o "Sobre";
  - vídeos ou prints.
- O detalhe escondido planejado em `docs/plano-portfolio.md`. Exemplo: tocar 5 vezes no nome repete a abertura.
- O site está no GitHub Pages em https://mhueto.github.io/portfolio/ (publica sozinho a cada push na `main`). Para um domínio próprio, mude `site` e `base` no `astro.config.mjs`.
- O repositório da Eletromin (`projetos-antigos/eletromin-site`) tem a branch `melhorias-esteticas` com o commit `39ab07a`, que ainda não foi enviado. Os commits usam o e-mail `290548494+MHueto@users.noreply.github.com`.

## 6. Como testar (notas para o Claude)
- **Servidor:** `preview_start` com o nome `portfolio` (porta 4321, definido em `.claude/launch.json`).
- **Build:** `ASTRO_TELEMETRY_DISABLED=1 npx astro build`. **Não rode `npx astro check`**, porque ele trava.
- **Parâmetros de URL:**
  - `?animar` força as animações, porque o navegador do app está com "reduzir movimento" ligado;
  - nos conceitos, `?captura` esconde a faixa e para as animações, para tirar prints.
- **Detector do Impeccable:** `sh ~/.claude/plugins/marketplaces/impeccable/.claude/skills/impeccable/scripts/impeccable detect --json <arquivos>`. Rodar com `node` dá erro.
- **Hook do RTK:** ele reescreve comandos do Bash (por exemplo, `cat` vira `rtk read`). Se o modo automático não der veredito, repita o comando exatamente como foi reescrito, ou use a ferramenta Read. Comandos Bash em paralelo às vezes falham pelo mesmo motivo: rode um de cada vez.
- **Prints com emulação de celular:** `C:\Users\eletr\AppData\Local\Temp\claude\s\276513248357\scratchpad\capturar.mjs` (a pasta é temporária e o arquivo pode já ter sido apagado).
