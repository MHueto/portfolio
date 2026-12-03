# Mini relatórios: 4 portfólios de referência

Esta análise foi feita pelo código-fonte de cada site (HTML, CSS e JS) em 02/12/2026. O relatório do pivenilya.com está em `referencia-pivenilya.md`.

> O endereço "jasperlandberg.com" não existe. O site certo é **jesperlandberg.com** (Jesper Landberg).

---

## 1. bruno-simon.com, o destaque

**O que é:** o portfólio é um **jogo 3D**. Você dirige um carrinho por um mundo aberto e descobre quem é o Bruno explorando. Não há páginas, menus nem rolagem.

### O que tem dentro
- **Física real** com a biblioteca Rapier: o carro tem suspensão, pula, dá turbo, freia e ativa um sistema de hidráulicos. Os objetos do mundo podem ser derrubados ("And don't break anything!").
- **Mundo vivo:** chuva, neve, vento, tornado, raios, ciclo de dia e noite, água e grama.
- **Minijogos:** um circuito de corrida com **ranking diário** guardado num servidor, boliche e uma lista de **conquistas** a desbloquear.
- **"Whispers":** recados de até 30 caracteres, com bandeira de país, que os visitantes deixam espalhados pelo mundo. No máximo 30 recados ficam visíveis, e os novos apagam os antigos.
- **Funciona com qualquer controle:** teclado (WASD e setas), mouse, toque com um ou dois dedos, e até **controle de videogame** (gatilhos, analógicos e botões mapeados).
- **Som:** efeitos sonoros e buzina, com botão de mudo.
- **Pensado para qualquer PC:** opção de qualidade (Low/High), escolha entre WebGPU e WebGL, botões "I'm stuck!" e "Reset" para quando o carro fica preso, e o progresso salvo no navegador.
- **Bastidores:** uma seção explica a tecnologia usada (Three.js) e leva ao curso dele, o Three.js Journey. O portfólio funciona também como propaganda do curso.

### Visual
- **Paleta:** rosa claro `#ffceca`, roxo escuro `#251f2b` e verde-limão `#d5ff95`. São cores de brinquedo, longe do visual corporativo.
- **Fontes:** Amatic SC (parece escrita à mão), Nunito e Pally, todas arredondadas e amigáveis.
- **Movimento:** as animações "quicam", passando um pouco do ponto e voltando. Essa elasticidade de desenho animado combina com o tom de jogo.
- **Texto com humor:** "Please drive around… and discover the many secrets of this world", "I'm stuck!".

### Tecnologia
Three.js com **WebGPU** (a tecnologia gráfica mais nova dos navegadores, com WebGL como reserva), física Rapier, áudio Howler, modelos 3D comprimidos (Draco/KTX2) e GSAP. O JavaScript principal tem cerca de **3,8 MB**.

### Por que é tão bom
1. **O próprio site é a prova do que ele faz.** Ele é desenvolvedor 3D, e o portfólio é um mundo 3D.
2. **É divertido, e por isso as pessoas ficam e compartilham.** O ranking, as conquistas e os recados fazem voltar.
3. **Personalidade em cada detalhe:** cores, fontes, textos e sons contam a mesma história de "brinquedo".
4. **Cuida de quem tem PC fraco ou está no celular:** tem modo de baixa qualidade, controles de toque e saídas para quando o carro trava.

### Contra
É pesado e exige jogar para achar a informação. Quem só quer um currículo rápido pode desistir. Para o objetivo dele (mostrar 3D e vender o curso), essa é a escolha certa.

---

## 2. jesperlandberg.com

**O que é:** o portfólio de um "design engineer" sueco, eleito duas vezes Independente do Ano pelo Awwwards (2022 e 2024).

- **Pouco texto, muito trabalho:** uma frase de apresentação, os números de prêmios (77 prêmios: 30 Awwwards, 40 FWA, 3 Webby) e a lista de trabalhos ("Featured work"), cada um com uma linha de descrição.
- **O impacto vem do WebGL:** o HTML quase não tem imagens. A galeria de projetos é desenhada em 3D (Three.js com GSAP e ScrollTrigger), com transições entre os trabalhos.
- **Visual:** preto, branco e cinza claro, com um único dourado `#d9a441`, além de uma fonte própria. Há muito espaço vazio.
- **Movimento:** uma curva de desaceleração longa e suave (`cubic-bezier(.23,1,.32,1)`), que dá a sensação de "luxo".
- **Detalhe moderno:** tem um arquivo `llms.txt`, que explica o site para IAs, e um índice completo de projetos.
- **Tecnologia:** Nuxt (Vue), Three.js, GSAP e Tailwind.

**Por que é bom:** confiança. Ele não tenta explicar nada, deixa os números e os trabalhos falarem, e a interação 3D mostra o nível técnico sem precisar dizer.

---

## 3. brittanychiang.com

**O que é:** o portfólio de uma engenheira front-end sênior especializada em acessibilidade. É **um dos portfólios mais copiados da internet**.

- **Layout:** duas colunas. À esquerda, o nome, o cargo e o menu ficam fixos. À direita rolam as seções Sobre, Experiência, Projetos e Textos.
- **Visual:** é o padrão do Tailwind, com azul-ardósia escuro `#0f172a`, texto cinza-claro, destaque verde-água e a fonte Inter.
- **O único efeito:** uma luz suave azulada (`radial-gradient` de 600px) que segue o mouse pelo fundo.
- **Acessibilidade de verdade:** link de "pular para o conteúdo", 57 descrições para leitores de tela e navegação por teclado.
- **Conteúdo forte:** experiência real (Apple, Klaviyo, Upstatement), textos escritos por ela e um toque pessoal (escalada, tênis, gatos, Zelda).
- **Tecnologia:** Next.js, Tailwind e Vercel. É leve e rápido.

**Por que é bom:** clareza. Em 10 segundos você entende quem ela é, o que faz e onde trabalhou. É um site para recrutadores.

**Observação importante:** a paleta e a fonte dele são **exatamente o que a IA costuma gerar**, justamente porque ele foi tão copiado que virou padrão. O que o diferencia de um clone não é o visual, e sim o conteúdo real, a acessibilidade feita com cuidado e o acabamento.

---

## 4. meermohsin.me

**O que é:** o portfólio de um front-end e designer 3D, com Three.js, GSAP e rolagem suave (Lenis).

- **Pontos fortes:** uma experiência que começa com "Click anywhere to activate", cenas 3D, vermelho intenso (`#990000` e `#d60407`) sobre preto e branco, e uma mistura de fontes com personalidade (Ruthie, que é cursiva, mais Bebas Neue, Stack Sans e Neue Montreal).
- **Pontos fracos, que ensinam:**
  - O site está no ar com **texto "Lorem ipsum" de exemplo** (aparece 5 vezes).
  - Tem um erro de digitação num título: "RECOGNIZATIONS".
  - Usa **padrões genéricos**: contadores "10+ / 25+ / 6+", etapas de processo ("Discovery → Creative Direction → Craftsmanship → Launch") e frases de efeito vagas ("This Will Feel Different", "experiences that aren't just seen, they're felt").
  - O e-mail pessoal aparece em texto aberto, sujeito a spam.

**Por que é útil:** mostra que **a tecnologia sozinha não basta**. Mesmo com 3D e boas fontes, o texto de exemplo e as frases genéricas trazem de volta a "cara de modelo pronto" (ou de IA).

---

## Comparação geral

| | Bruno Simon | Jesper Landberg | Brittany Chiang | Meer Mohsin |
|---|---|---|---|---|
| Ideia central | Portfólio virou jogo | Trabalho em 3D, pouco texto | Clareza e currículo | Experiência imersiva |
| Paleta | Rosa, roxo, limão | P&B + dourado | Ardósia + verde-água | Vermelho + P&B |
| Fontes | Arredondadas e "à mão" | Própria | Inter | Cursiva + condensada |
| Peso | Muito pesado | Pesado | Leve | Médio/pesado |
| Público | Todo mundo (viraliza) | Agências e estúdios | Recrutadores | Clientes |
| Parece IA? | Não | Não | Paleta sim, conteúdo não | Partes sim (lorem, clichês) |

## O que separa os bons sites dos sites de IA
1. **Uma ideia que só aquela pessoa teria.** O carro do Bruno, as partículas do Piven. A IA entrega a média.
2. **Conteúdo real e específico:** nomes de clientes, números verdadeiros, hobbies. A IA escreve "experiências inesquecíveis".
3. **Coerência:** cor, fonte, movimento e texto contam a mesma história (o Bruno é o melhor exemplo).
4. **Acabamento:** nada de lorem ipsum, erros de digitação ou seções de enchimento.
5. **Saber o público:** a Brittany é simples porque fala com recrutadores, e o Bruno é um jogo porque quer impressionar e viralizar.

## O que aplicar no nosso portfólio
- **Decidir o público primeiro** (recrutador, cliente ou estúdio). Isso define se o site é "Brittany" (claro) ou "Bruno" (experiência).
- **Escolher uma ideia de assinatura** e manter tudo coerente com ela.
- **Só publicar com conteúdo real:** nada de placeholder, clichês ou contadores genéricos.
- **Se tiver 3D:** oferecer modo leve, controles de toque e um caminho rápido até a informação.
- **Acessibilidade básica:** link para pular ao conteúdo, navegação por teclado e textos alternativos.
