# Plano do portfólio (v3, replanejado com o Mateus em 03/12/2026)

Substitui o plano v2 (porta de geladeira com ímãs). Referências em `referencia-pivenilya.md` e `referencias-portfolios.md`.

## Objetivo
**Os dois ao mesmo tempo:** impressionar quem chega (Piven, Bruno, Jesper) e deixar claro o caminho até virar cliente (Brittany).
- O site atende **qualquer tipo de negócio**, sem especialização em nicho.
- **Regra de peso:** animação que chama atenção, mas não pesa no celular nem no computador de ninguém.

## Decisões desta conversa
- **Paleta mantida:** Coolors "Summer Ocean Breeze", com `#E63946` (vermelho), `#F1FAEE` (off-white), `#A8DADC`, `#457B9D` e `#1D3557`.
- **Organização:** uma mistura das quatro referências (veja a estrutura abaixo).
- **Abertura:** ideia do próprio Mateus, descrita abaixo.
- **"O que eu faço":** os trabalhos de exemplo aparecem como uma galeria que anda para o lado enquanto a pessoa rola para baixo.
- **Contato:** fica numa aba própria, com WhatsApp, e-mail, Instagram e formulário.
- **Saem:** a especialização em nichos, o tema de geladeira com ímãs e o seletor "Qual é o seu negócio?".

---

## A abertura (a assinatura do site)
1. **Tela cheia vermelha** (`#E63946`) com **WEB DEVELOPER** em branco, gigante, ocupando a largura da tela.
2. **Ao rolar, as letras giram** (cada letra com um pequeno atraso em relação à anterior, como uma onda) **e a "câmera" entra dentro de uma letra.**
   - O zoom vai no miolo do "O" de DEVELOPER: o branco da letra cresce até cobrir a tela.
3. **O branco da letra vira o fundo off-white do site,** e o site nasce de dentro dela: o menu desce e o primeiro título se revela.
4. **Só depois disso** entram as outras animações, com calma e sem saturar.

**Como fica leve:**
- A rolagem controla um único número (de 0 a 1), e o CSS faz todo o movimento usando só `transform`, `opacity` e `clip-path`.
- São cerca de 20 linhas de JS, sem 3D, sem vídeo e sem biblioteca pesada.
- **No celular,** acontece a mesma coisa com menos letras girando ao mesmo tempo.
- **Para quem desativou animações:** a tela vermelha aparece parada, com uma seta, e um toque leva ao site.
- **Um botão "Pular"** fica discreto no canto, para quem quer ir direto.

## Estrutura (mistura das referências)

| # | Seção | Inspiração | Como é |
|---|---|---|---|
| 0 | **Abertura WEB DEVELOPER** | Piven e Bruno | A assinatura acima |
| 1 | **Quem sou, em uma frase** | Brittany | "Sou o Mateus. Crio sites que fazem negócios serem encontrados e procurados." Título grande que se revela linha por linha, com o botão Contato à vista |
| 2 | **Trabalhos em destaque** | Jesper | Uma lista de projetos com nomes grandes. Ao passar o mouse (ou ao rolar, no celular), uma prévia em vídeo curto aparece e segue o cursor. Cada projeto abre uma página própria com transição suave |
| 3 | **Caso Eletromin** | Piven | Um controle deslizante de antes e depois (o site antigo em eletromin.com.br e o novo), com o que foi entregue e o link do site no ar |
| 4 | **O que eu faço** | Galeria lateral | A seção prende na tela, e a rolagem para baixo faz as páginas passarem para o lado. Cada página é um site de exemplo de um ramo diferente (restaurante, pet shop, barbearia, loja, clínica…), marcado como "projeto conceito" |
| 5 | **Sobre mim** | Brittany | Foto real, o que gosto de construir, ferramentas e um toque pessoal (sem cidade nem região) |
| 6 | **Contato** (aba no menu) | n/a | WhatsApp, e-mail, Instagram e um formulário que abre o WhatsApp ou o e-mail com a mensagem pronta |
| n/a | **Detalhe escondido** | Bruno | Um segredo divertido e opcional (por exemplo, tocar 5 vezes no nome repete a abertura) |

**Menu:** aparece depois da abertura, com Trabalhos, O que eu faço, Sobre e **Contato** em destaque.

## Gramática de movimento (para não ficar chato)
- **Um momento forte por seção, nunca dois ao mesmo tempo:**
  - abertura: letras girando e zoom;
  - trabalhos: prévia seguindo o cursor;
  - caso: deslizador de antes e depois;
  - "O que eu faço": galeria lateral;
  - sobre: quase parado, o respiro da página.
- **Uma única curva de movimento** no site todo, como faz o Piven.
- **Textos** se revelam por linha (máscara), não com o "aparecer subindo" em tudo.
- **Imagens** se revelam com `clip-path` (cortina).
- **Orçamento de peso:**
  - JS total abaixo de 15 KB.
  - Vídeos curtos, sem som, carregados só quando aparecem na tela, com imagem de capa.
  - Meta de 90+ no Lighthouse no celular.

## Tipografia
Por enquanto continua o que já foi testado: **Archivo expandido Black** nos títulos (fica ótimo gigante na abertura) e **Atkinson Hyperlegible** no texto. Pode ser revisto na fase 1, se a abertura pedir outra letra.

## Ordem de construção

| Fase | O que sai | Validação com você |
|---|---|---|
| **1. Abertura** | Protótipo da tela vermelha e do zoom na letra | Você testa no seu celular e no computador antes de seguir |
| **2. Base** | Menu, "Quem sou", aba de Contato e rodapé | Primeira versão publicável |
| **3. Trabalhos e caso** | Vídeos curtos dos projetos, a lista em estilo Jesper e o caso Eletromin com antes e depois | n/a |
| **4. Galeria "O que eu faço"** | Sites conceito de vários ramos na galeria lateral | n/a |
| **5. Sobre e segredo** | A sua foto e o detalhe escondido | n/a |
| **6. Acabamento** | `/impeccable critique`, `polish` e `audit`, mais `/security-review` e teste em celular fraco | n/a |
| **7. Publicar** | Domínio `mateushueto.com.br` | n/a |

## O que preciso de você
- **Número de WhatsApp,** **e-mail** e **Instagram** que vão aparecer no site.
- **A foto de perfil** que você gosta.
- **Depoimento e fotos da Eletromin,** quando tiver.

## Projetos que entram
- **Eletromin:** cliente real, o caso principal. O "antes" é o site atual em eletromin.com.br.
- **Ponto do Café:** refeito, em formato antes e depois.
- **Memórias Perdidas:** jogo.
- **Ordem VTT:** sistema com login.
- **Sites conceito:** para a galeria "O que eu faço".
