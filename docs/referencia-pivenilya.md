# Mini relatório: pivenilya.com

Este relatório é uma referência de design para o portfólio. Ele foi feito a partir do código-fonte do site (HTML, CSS, JS e a configuração da animação de abertura) em 02/12/2026.

## Resumo
O pivenilya.com é o portfólio de um designer de web e motion. Ele se destaca porque **cada escolha foi tomada de propósito**: a abertura foi feita do zero, a paleta é própria, a tipografia é paga e incomum, e o trabalho é mostrado em vídeo. Sites padrão e sites gerados por IA fazem o contrário: usam o que já vem pronto.

## Diferença em relação a sites padrão

| Aspecto | Site padrão | pivenilya.com |
|---|---|---|
| Abertura | Foto grande + título + botão | Animação de 408 mil partículas que formam o nome e depois viram uma foto 3D |
| Interação | Só hover em botões | As partículas fogem do mouse e a câmera acompanha o cursor |
| Portfólio | Grade de prints estáticos | 43 vídeos de projetos reais em movimento |
| Estrutura | Muitas seções (serviços, depoimentos, FAQ...) | Só 5 seções: abertura, portfólio, caso, sobre e contato |
| Tecnologia | Tema pronto ou page builder | Tema próprio + WebGL escrito à mão + GSAP |
| Prioridade | Carregar rápido em tudo | Impacto visual primeiro, e por isso é pesado |

## Diferença em relação a sites feitos por IA

Sites gerados por IA têm uma "cara" reconhecível porque a IA escolhe sempre a opção mais comum. O pivenilya.com quebra cada um desses padrões:

| Padrão típico de IA | O que o pivenilya.com faz |
|---|---|
| Gradiente roxo/azul, fundo branco ou preto puro | Bege de papel `#d9ccb4`, quase preto quente `#1d1915` e um só destaque laranja queimado `#b5401e` |
| Fonte Inter, Roboto ou Poppins | TT Norms Pro + ZT Neue Ralewe, fontes pagas e pouco usadas |
| Títulos médios e "seguros" | Títulos gigantes (~11,6rem): o texto vira imagem |
| Três cards iguais com ícone + título + texto | Nenhum card genérico, e cada projeto tem seu próprio vídeo |
| Emojis ou ícones de biblioteca como decoração | Detalhes feitos sob medida: máscaras, recortes e vidro fosco nas transições |
| Animações "fade-up" iguais em tudo | Letras entrando uma a uma e uma curva de movimento única no site todo |
| Texto genérico ("Soluções inovadoras para o seu negócio") | Texto curto e específico, com nomes de projetos reais |
| Nada que só aquele site tenha | Uma assinatura impossível de confundir: o nome feito de partículas |

## O ponto principal
**A IA faz a média, e um bom designer faz escolhas.** O que diferencia o site não é a tecnologia em si, mas o fato de ter uma ideia central (o nome que vira partícula e foto) e manter todo o resto coerente com ela: as mesmas cores, as mesmas fontes e o mesmo ritmo de movimento.

## O que aplicar no nosso portfólio
1. Ter uma ideia de assinatura na abertura que só a gente tenha.
2. Usar uma paleta curta, com uma única cor de destaque, registrada no `DESIGN.md`.
3. Usar uma fonte de títulos com personalidade, em tamanho grande.
4. Mostrar os trabalhos em movimento (vídeo ou GIF), não em prints.
5. Ter poucas seções, cada uma com espaço para respirar.
6. Evitar o ponto fraco dele: carregar os vídeos só quando aparecem na tela e ter uma versão leve para celular.
