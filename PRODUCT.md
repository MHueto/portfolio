# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Astro com CSS próprio. Site estático e o mínimo de JavaScript, isolado e comentado, porque o dono domina HTML, CSS, Git e GitHub e quase nada de JS. **O site não lista tecnologias** além dessas (decisão do dono, 03/12/2026). Hospedagem grátis (Cloudflare Pages ou Netlify) com domínio próprio (recomendado: `mateushueto.com.br`, ainda não registrado).

## Users
- **Principal:** o dono de um negócio ou projeto, não técnico. Chega pelo celular, vindo do Google, do Instagram ou de um link mandado no WhatsApp. Quer ver se o Mateus é capaz de fazer o que ele precisa, quanto tempo demora e se dá para conversar antes.
- **Qualquer ramo, sem especialização:** barbearia, salão, clínica, academia, loja, oficina e outros. Ninguém deve sair achando que "não é para mim".
- **Sem localização:** o site apresenta a capacidade do Mateus, não onde ele mora. Nada de cidade, região ou "atendo todo o Brasil" no texto nem no SEO (decisão do dono, 03/12/2026).

## Product Purpose
O portfólio de Mateus Hueto Silva, desenvolvedor web (sites, sistemas com login e banco de dados, experiências interativas). Ele existe para impressionar e transformar visitantes em conversas. O sucesso é medido assim: o visitante entende o que o Mateus faz em 5 segundos, vê trabalhos reais e abre uma conversa pelo WhatsApp ou e-mail.

## Positioning
Um portfólio que impressiona e converte ao mesmo tempo: abertura própria (tela vermelha "WEB DEVELOPER" em que a rolagem gira as letras e entra numa delas para revelar o site), trabalhos reais em movimento e o caso Eletromin com antes e depois. Animação marcante, mas leve no celular. Detalhes em `docs/plano-portfolio.md`.

## Operating Context
- O visitante está no celular, muitas vezes no 4G, olhando por pouco tempo.
- O contato acontece fora do site: WhatsApp, e-mail ou Instagram, numa aba de Contato.

## Capabilities and Constraints
- **Preço:** não é mostrado. O site oferece "orçamento grátis", e o valor é combinado no WhatsApp.
- **Processo comunicado:** conversa no WhatsApp, primeira versão em até 7 dias, site no ar com domínio, Google e Instagram configurados.
- **Marca:** usa o nome próprio por enquanto. No futuro vira um estúdio com amigos, então a seção "Sobre" e o nome precisam poder mudar sem refazer o site.
- **Projetos:** cada projeto é uma entrada em `src/data/projetos.js` e ganha página própria automaticamente; adicionar um projeto não pode exigir mexer no resto.
- **Privacidade:** sem cookies de rastreamento e sem formulário com dados sensíveis. O e-mail não aparece em texto aberto.
- **Em aberto:** registro do domínio e ferramenta de estatística (Cloudflare Web Analytics ou nenhuma).

## Brand Commitments
- Nome: **Mateus Hueto Silva** (Mateus).
- Voz: primeira pessoa, direta e próxima. Fala com o dono do negócio, sem jargão técnico ("site que traz cliente pelo WhatsApp", nunca "experiências digitais").
- **Proibido:** texto de enchimento, lorem ipsum, contadores inventados ("10+ clientes"), frases de efeito vagas e qualquer depoimento, cliente ou número que não seja real.

## Evidence on Hand
- **Eletromin (cliente real, case principal):** loja de materiais elétricos e hidráulicos. No site, falar do projeto e do que foi entregue, sem citar cidade nem região.
  - Código: `projetos-antigos/eletromin-site/work/site`. Versão nova na branch `melhorias-esteticas`.
  - "Antes": `work/research/current.html`.
  - O site antigo (eletromin.com.br) é o "antes" público. A versão nova ainda não tem endereço público (o temporário pede senha).
- **Depoimento da dona da Eletromin:** disponível, ainda não entregue. Não escrever um no lugar dele.
- **Fotos reais da loja Eletromin:** disponíveis, ainda não entregues.
- **Foto do Mateus:** existe uma boa, a foto de perfil. Ainda não entregue.
- **Ponto do Café** (`projetos-antigos/Mhueto.github.io`, no ar em mhueto.github.io): site de estudo de uma cafeteria fictícia. Refeito em `/conceitos/ponto-do-cafe/`, com antes e depois.
- **Conceitos (negócios fictícios, sempre identificados):** Chapa 41 (hamburgueria) e Lambeijo (pet shop), em `/conceitos/`. Cada um tem identidade própria, faixa de aviso no topo e `noindex`.
- **Memórias Perdidas** (github.com/MHueto/Memorias_perdidas): jogo em pixel art no navegador, como projeto pessoal.
- **Ordem VTT:** removido do portfólio a pedido do dono (usa tecnologias que ele não domina).
- **Ainda não existe:** outros clientes, números de resultado, prêmios ou métricas de conversão. Nunca inventar.

## Product Principles
1. **Mostrar, não dizer:** trabalhos reais, antes e depois e a própria animação do site provam a capacidade, em vez de uma lista de funcionalidades.
2. **Todo caminho termina no contato** (WhatsApp ou e-mail), com a mensagem já escrita.
3. **Celular e 4G primeiro:** a velocidade é argumento de venda e deve ser medida de verdade.
4. **Só conteúdo real:** um espaço vazio é melhor que um conteúdo inventado.
5. **Para qualquer negócio:** nada de nicho; os exemplos cobrem ramos variados.

## Accessibility & Inclusion
- Público não técnico, muitas vezes em telas pequenas: texto legível, alvos de toque grandes e contraste AA.
- Galeria, antes/depois e abertura funcionam por toque e por teclado e respeitam `prefers-reduced-motion` (abertura parada, conteúdo sempre visível).
