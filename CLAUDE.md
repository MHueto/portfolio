# Portfólio — regras do projeto

As ferramentas e como instalá-las num PC novo estão em `docs/FERRAMENTAS-CLAUDE.md`. O mapa das pastas está no `README.md`.

## Identidade visual (fonte da verdade)
- `PRODUCT.md` (o produto, o público e o tom) e `DESIGN.md` (cores, tipografia, espaçamento, componentes e movimento) definem a estética. Sempre leia esses arquivos antes de mexer em UI e siga o que eles dizem.
- Se ainda não existirem, crie-os com `/impeccable init` (gera o PRODUCT.md) e, depois da primeira tela, com `/impeccable document` (gera o DESIGN.md).
- Toda decisão visual nova que for mantida deve ir para o `DESIGN.md`, para que outro PC ou outra sessão continue com a mesma estética.
- Evite a "cara de IA": nada de gradiente roxo genérico, fontes padrão (Inter/Roboto) sem motivo, cards iguais em grade, emojis como ícones ou texto de enchimento.

## Fluxo de trabalho
- **UI nova:** skill `frontend-design` + `/impeccable` (shape/new-work). Paletas e fontes: `ui-ux-pro-max`.
- **Antes de dar uma UI por pronta:** `/impeccable critique` e `/impeccable polish`. Para acessibilidade e responsividade: `/impeccable audit`.
- **Back-end e lógica:** siga as skills do Superpowers (planejar, testar primeiro, depurar de forma sistemática).
- **Segurança:** antes de entregar, rode `/security-review`. Use `insecure-defaults` para segredos e configs, e `supply-chain-risk-auditor` em dependências novas.
- **Economia de tokens:** respostas curtas, sem repetir código inteiro sem necessidade.

## Git
- Commits e PRs sem a linha `Co-Authored-By: Claude` e sem o rodapé "Generated with Claude Code": o autor é só o Mateus.
