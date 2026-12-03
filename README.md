# Portfólio de Mateus Hueto

Site estático feito com [Astro](https://astro.build). Todo o código do site fica em `src/`.

## Como rodar

```powershell
npm install        # só na primeira vez
npm run dev        # abre em http://localhost:4321
npm run build      # gera o site pronto na pasta dist/
```

## Onde mexer para mudar o quê

| Quero mudar…                                   | Abra                                              |
| ---------------------------------------------- | ------------------------------------------------- |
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
| Favicon, imagem de compartilhamento, robots    | `public/`                                         |

## Mapa das pastas

```
Portifólio/
├─ src/                    código do site
│  ├─ data/                site.js (contatos) e projetos.js (lista de projetos)
│  ├─ assets/projetos/     uma pasta de imagens por projeto
│  ├─ layouts/             Base.astro: o <head>, o SEO e as fontes
│  ├─ pages/               cada arquivo vira uma página (o Astro exige este nome)
│  │  ├─ index.astro       página inicial: só a lista das seções
│  │  ├─ projetos/         [slug].astro gera /projetos/<projeto>/
│  │  ├─ conceitos/        os sites conceito (só HTML e CSS)
│  │  └─ sitemap.xml.js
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
├─ projetos-antigos/       código antigo dos projetos, só para consulta (não entra no site)
├─ tools/rtk/              ferramenta usada pelo Claude (não mover)
├─ .claude/, .impeccable/  configurações das ferramentas do Claude
├─ CLAUDE.md               regras do projeto para o Claude
├─ PRODUCT.md              o produto, o público e o tom
└─ DESIGN.md               a identidade visual
```

## Scripts (o que cada um faz)

| Arquivo               | Usado em                     | Faz                                             |
| --------------------- | ---------------------------- | ----------------------------------------------- |
| `movimento.js`        | todos abaixo                 | `?animar` e "reduzir movimento"                 |
| `abertura.js`         | Abertura                     | a animação "WEB DEVELOPER"                      |
| `revelar.js`          | página inicial e de projeto  | textos que aparecem linha por linha             |
| `galeria.js`          | Galeria                      | painéis que andam para o lado ao rolar          |
| `antes-depois.js`     | AntesDepois                  | o controle deslizante e a "espiada"             |
| `previa-projetos.js`  | ListaProjetos                | a prévia que segue o cursor                     |
| `contato.js`          | Contato                      | monta o e-mail e faz o formulário abrir o WhatsApp ou o e-mail |

Sem JavaScript, ou com "reduzir movimento" ligado, todo o conteúdo continua aparecendo.

## Na URL

- `?animar`: força as animações mesmo com "reduzir movimento" ligado.
- `?captura` (só nos conceitos): esconde a faixa e para as animações, para tirar prints.
