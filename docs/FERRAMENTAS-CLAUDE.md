# Ferramentas do Claude Code neste projeto

Tudo fica dentro da pasta do projeto. Para usar em outro PC, copie a pasta
inteira, **incluindo a pasta oculta `.claude`**.

## RTK (Rust Token Killer) — já configurado

- O programa fica em `tools/rtk/windows-x64/rtk.exe` (v1.3.0, oficial: github.com/rtk-ai/rtk, checksum conferido).
- O hook está em `.claude/settings.json` e `.claude/hooks/rtk-hook.ps1`.
- **Para que serve:** quando o Claude roda comandos como `git`, `npm`, `cargo` ou testes, o RTK encurta a saída antes de ela chegar ao Claude, e isso economiza tokens.
- **Como usar:** é automático. Não precisa instalar nem pôr no PATH.
- **No PowerShell:** só os programas de verdade são reescritos. Apelidos como `ls`, `cat` e `grep` passam direto.
- **Ver a economia:** `.\tools\rtk\windows-x64\rtk.exe gain`
- **No primeiro uso em cada PC:** o hook cria `%APPDATA%\rtk\config.toml` com os avisos e os emojis desligados. Se esse arquivo já existir, ele não é alterado.
- **Limitação:** funciona só no Windows (x64). Para usar em Mac ou Linux, baixe o binário correspondente em `tools/rtk/<sistema>/`.

## Em cada PC novo (uma vez só)

1. Instale o Node.js, o Git e o Python. O Git é necessário para o context-mode no Windows, e o Python para o UI UX Pro Max.
   ```powershell
   winget install OpenJS.NodeJS.LTS
   ```
   ```powershell
   winget install Git.Git
   ```
   ```powershell
   winget install Python.Python.3.13
   ```
2. Na pasta do projeto, rode o comando abaixo. Ele recria a pasta `node_modules` (não precisa copiá-la).
   ```powershell
   npm install
   ```
3. Abra o projeto no Claude Code e aceite a instalação de **todos os plugins** quando for oferecida. A lista está abaixo e em `.claude/settings.json`. Depois, reinicie o Claude Code.

## Plugins de design, qualidade e segurança

| Plugin | Origem | Para que serve |
|---|---|---|
| `frontend-design` | anthropics/claude-code (oficial) | Cria UI com direção estética própria, sem a "cara de IA" |
| `impeccable` | pbakaus/impeccable | `/impeccable` com critique, polish, audit, init, document e mais. Mantém PRODUCT.md e DESIGN.md |
| `ui-ux-pro-max` | nextlevelbuilder/ui-ux-pro-max-skill | Banco de estilos, paletas e pares de fontes (precisa de Python) |
| `superpowers` | obra/superpowers-marketplace | Planejamento, TDD, depuração sistemática e revisão |
| `security-guidance` | anthropics/claude-code (oficial) | Avisa sobre padrões inseguros enquanto o Claude edita código |
| `insecure-defaults`, `sharp-edges`, `supply-chain-risk-auditor`, `differential-review` | trailofbits/skills | Auditoria de segurança profissional |

- **Mesma estética em qualquer PC:** o `CLAUDE.md` manda o Claude seguir `PRODUCT.md` e `DESIGN.md`. Crie-os com `/impeccable init` e `/impeccable document`, e mantenha os dois na pasta do projeto.
- **No primeiro uso**, o Impeccable baixa um pequeno executável próprio.

## context-mode: menos saída de ferramenta no contexto

- O plugin é o `mksglu/context-mode` e não envia telemetria.
- **Para que serve:** saídas grandes, como logs e arquivos, ficam guardadas num banco SQLite no seu PC. Só o trecho necessário entra no contexto do Claude.
- **Para conferir:** depois de reiniciar o Claude Code, rode `/ctx-doctor`. Cada verificação deve mostrar PASS.

## Caveman: respostas curtas

- A skill fica em `.claude/skills/caveman/`, então vai junto com o projeto.
- Digite `/caveman` para ligar. Para desligar, diga "stop caveman" ou "normal mode".

## ccusage: quanto você gastou

- `npm run tokens`: relatório por dia
- `npm run tokens:hoje`: só o dia de hoje
- `npm run tokens:mes`: relatório por mês

A telemetria do ccusage fica desligada. Em PC novo, rode `npx ccusage telemetry disable` uma vez.

## claude-mem: memória entre sessões

- Está declarado em `.claude/settings.json`, com o marketplace `thedotmack/claude-mem`.
- A memória fica salva no PC, em `~/.claude-mem`. Ela não vai junto quando você copia o projeto.
- Painel para ver o que foi salvo: http://localhost:37777
