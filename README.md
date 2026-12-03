<a href="https://mhueto.github.io/portfolio/">
  <img src="public/og.png" alt="Mateus Hueto, Web Developer: sites sob medida, feitos à mão" width="100%">
</a>

<h2 align="center">
  <a href="https://mhueto.github.io/portfolio/">Ver o portfólio no ar →</a>
</h2>

<p align="center"><b>https://mhueto.github.io/portfolio/</b><br>Abre direto no navegador, no computador ou no celular. Não precisa baixar nada.</p>

---

Sou o **Mateus Hueto**, desenvolvedor web. Faço sites sob medida para negócios: escritos do zero, leves no celular, fáceis de achar no Google e com a cara de quem eles representam.

## O que você encontra no site

| Projeto | O que é | Link |
| ------- | ------- | ---- |
| **Eletromin** | Cliente real: o site de uma loja de materiais elétricos e hidráulicos, com antes e depois | [Ver projeto](https://mhueto.github.io/portfolio/projetos/eletromin/) |
| **Ponto do Café** | Conceito: um site de estudo antigo meu, refeito do zero | [Abrir o site](https://mhueto.github.io/portfolio/conceitos/ponto-do-cafe/) |
| **Chapa 41** | Conceito: hamburgueria com cardápio e pedido pelo WhatsApp | [Abrir o site](https://mhueto.github.io/portfolio/conceitos/chapa-41/) |
| **Lambeijo** | Conceito: pet shop com preços por porte e agendamento | [Abrir o site](https://mhueto.github.io/portfolio/conceitos/lambeijo/) |
| **Memórias Perdidas** | Projeto pessoal: jogo educativo em pixel art que roda no navegador | [Ver projeto](https://mhueto.github.io/portfolio/projetos/memorias-perdidas/) |

Os projetos marcados como **Conceito** são negócios fictícios, criados para mostrar estilos de site.

## Vamos conversar?

Orçamento grátis e sem compromisso.

- **WhatsApp:** [(19) 99502-7430](https://wa.me/5519995027430)
- **E-mail:** dev.hueto [arroba] gmail.com
- **GitHub:** [github.com/MHueto](https://github.com/MHueto)

---

<details>
<summary><b>Para quem quer ver o código</b> (como rodar, mapa das pastas e onde mexer)</summary>

<br>

O site é estático e montado com [Astro](https://astro.build). Todo o código fica em `src/`.
A cada envio para a branch `main`, o GitHub publica o site sozinho (`.github/workflows/publicar.yml`).

### Como rodar

```powershell
npm install        # só na primeira vez
npm run dev        # abre em http://localhost:4321/portfolio/
npm run build      # gera o site pronto na pasta dist/
```

### Onde mexer para mudar o quê

| Quero mudar…                                   | Abra                                              |
| ---------------------------------------------- | ------------------------------------------------- |
| O endereço do site (domínio)                   | `astro.config.mjs` (`site` e `base`)              |
| Nome, WhatsApp, e-mail, GitHub, Instagram      | `src/data/site.js`                                |
| Um projeto (textos, imagens, links)            | `src/data/projetos.js`                            |
| Imagens de um projeto                          | `src/assets/projetos/<projeto>/`                  |
| Um texto da página inicial                     | o componente da seção em `src/components/inicio/` |
| A ordem das seções da página inicial           | `src/pages/index.astro`                           |
| Menu e rodapé                                  | `src/components/comum/Topo.astro` e `Rodape.astro` |
| Cores, fontes e espaçamentos                   | `src/styles/comum/base.css`                       |
| O visual de uma seção                          | o arquivo com o nome dela em `src/styles/inicio/` |
| A página de cada projeto                       | `src/pages/projetos/[slug].astro` e `src/styles/pagina-projeto.css` |
| Um site conceito                               | `src/pages/conceitos/<nome>.astro` e `src/styles/conceitos/<nome>.css` |
| Título, descrição e SEO de todas as páginas    | `src/layouts/Base.astro`                          |
| Favicon e imagem de compartilhamento           | `public/`                                         |

Links internos usam `caminho('/...')` (de `src/data/site.js`), para funcionar tanto em `/portfolio/` quanto num domínio próprio.

### Mapa das pastas

```
Portifólio/
├─ src/                    código do site
│  ├─ data/                site.js (contatos e endereço) e projetos.js (lista de projetos)
│  ├─ assets/projetos/     uma pasta de imagens por projeto
│  ├─ layouts/             Base.astro: o <head>, o SEO e as fontes
│  ├─ pages/               cada arquivo vira uma página (o Astro exige este nome)
│  │  ├─ index.astro       página inicial: só a lista das seções
│  │  ├─ projetos/         [slug].astro gera /projetos/<projeto>/
│  │  ├─ conceitos/        os sites conceito (só HTML e CSS)
│  │  └─ sitemap.xml.js, robots.txt.js
│  ├─ components/
│  │  ├─ inicio/           uma seção da página inicial por arquivo
│  │  ├─ comum/            usados em várias páginas: Topo, Rodape, AntesDepois
│  │  └─ conceitos/        FaixaConceito (o aviso de projeto fictício)
│  ├─ styles/
│  │  ├─ global.css        só junta as partes abaixo, na ordem certa
│  │  ├─ comum/            base (cores e fontes), menu, botões, rodapé…
│  │  ├─ inicio/           um arquivo por seção da página inicial
│  │  ├─ pagina-projeto.css
│  │  └─ conceitos/        o CSS de cada site conceito
│  └─ scripts/             o JavaScript, um arquivo por interação (explicado no topo de cada um)
├─ public/                 arquivos copiados sem mudança (o Astro exige este nome)
├─ docs/                   planos, referências e notas (não entram no site)
├─ .github/workflows/      a publicação automática no GitHub Pages
├─ CLAUDE.md               regras do projeto para o Claude
├─ PRODUCT.md              o produto, o público e o tom
└─ DESIGN.md               a identidade visual
```

### Scripts (o que cada um faz)

| Arquivo               | Usado em                     | Faz                                             |
| --------------------- | ---------------------------- | ----------------------------------------------- |
| `movimento.js`        | todos abaixo                 | `?animar` e "reduzir movimento"                 |
| `abertura.js`         | Abertura                     | a animação "WEB DEVELOPER" (roda sempre) e o botão "Pular abertura" |
| `revelar.js`          | página inicial e de projeto  | textos que aparecem linha por linha             |
| `galeria.js`          | Galeria                      | painéis que andam para o lado ao rolar          |
| `antes-depois.js`     | AntesDepois                  | o controle deslizante e a "espiada"             |
| `previa-projetos.js`  | ListaProjetos                | a prévia que segue o cursor                     |
| `contato.js`          | Contato                      | monta o e-mail e faz o formulário abrir o WhatsApp ou o e-mail |

Sem JavaScript, todo o conteúdo continua aparecendo. Com "reduzir movimento" ligado, só a abertura anima (com o botão para pular); o resto fica parado.

### Na URL

- `?animar`: força as animações mesmo com "reduzir movimento" ligado.
- `?captura` (só nos conceitos): esconde a faixa e para as animações, para tirar prints.

</details>
