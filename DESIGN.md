# Design (em redefinição desde 03/12/2026)

O tema "porta da geladeira com ímãs" foi **abandonado** no replanejamento. O novo plano está em `docs/plano-portfolio.md`. Este arquivo será reescrito quando a abertura (fase 1) estiver construída.

## O que continua valendo
- **Paleta fixa (Coolors "Summer Ocean Breeze"):** `#E63946` vermelho (a tela da abertura), `#F1FAEE` off-white (o fundo do site, que "nasce" de dentro da letra), `#A8DADC`, `#457B9D` e `#1D3557` (texto).
- **Tipografia (provisória):** Archivo Variable expandido (125%) peso 900 nos títulos e Atkinson Hyperlegible no texto, as duas auto-hospedadas.
- **Movimento:** uma única curva (`cubic-bezier(.2,.8,.2,1)`), animando só `transform`, `opacity` e `clip-path`, com um momento forte por seção e respeito a `prefers-reduced-motion`.
- **Abertura WEB DEVELOPER:** anima para todo mundo, mesmo com `prefers-reduced-motion` (decisão do Mateus, 03/12/2026). Ela só anda com a rolagem e tem o botão "Pular abertura" (pílula com borda clara, fixa no canto durante a animação), que leva direto ao site. O resto do site continua respeitando o reduzir movimento.
- **Nada de "cara de IA":** sem eyebrows, sem cards iguais em grade, sem gradiente roxo e sem texto de enchimento.

## Decisões novas (03/12/2026)
- **Etiqueta de categoria** nos projetos ("Cliente real", "Conceito", "Projeto pessoal"): pílula com contorno, Archivo 800 em caixa alta, 0,72rem, cor `#457B9D`.
- **Prévia da lista de projetos:** fica ao lado do cursor (à direita; perto da borda, à esquerda) e passa por trás dos nomes, que continuam legíveis.
- **Troca de página:** fade nativo do navegador (`@view-transition`), desligado com `prefers-reduced-motion`.
- **Sites conceito** (`/conceitos/`) têm identidade própria, separada da do portfólio:
  - **Chapa 41:** carvão `#1A1210`, creme `#FFF3DC`, mostarda `#FFC12E`, tomate `#E8452C`; Archivo estreito (62%) peso 900 em caixa alta; botões com sombra dura.
  - **Lambeijo:** tinta `#23205C`, céu `#DFF2FF`, chiclete `#FF6F9C`, limão `#FFE066`, lavanda `#ECE6FF`; Fredoka nos títulos e Atkinson no texto; contornos de 3px e bolhas de sabão.
  - **Ponto do Café:** papel `#F6F0E6`, tinta `#2B1D16`, terracota `#A8431F`, verde `#2F4A3A`; Fraunces (com eixo óptico) nos títulos e Atkinson no texto; o "ponto" terracota é a marca.
  - **Em todos:** faixa "Projeto conceito" no topo, `noindex`, ilustrações em SVG feitas em código e nenhuma foto de banco de imagens.
