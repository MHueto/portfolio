# Hook PreToolUse do Claude Code que usa o RTK guardado DENTRO do projeto
# (tools/rtk/windows-x64/rtk.exe), sem precisar instalar nada no PC.
#
# O "rtk hook claude" reescreve comandos como "git status" para "rtk git status".
# Como o rtk.exe nao esta no PATH, este script troca "rtk" pelo caminho completo
# do executavel, calculado na hora - por isso funciona em qualquer PC/pasta.
#
# Em qualquer erro o script nao imprime nada e sai com 0: o comando original roda normal.

$ErrorActionPreference = 'Stop'
try {
    $utf8 = New-Object System.Text.UTF8Encoding $false

    # Le o JSON do Claude Code (stdin) como UTF-8
    $stdin = [Console]::OpenStandardInput()
    $reader = New-Object System.IO.StreamReader($stdin, $utf8)
    $payload = $reader.ReadToEnd()
    if (-not $payload) { exit 0 }

    $projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
    $rtkExe = Join-Path $projectRoot 'tools\rtk\windows-x64\rtk.exe'
    if (-not (Test-Path $rtkExe)) { exit 0 }

    # Na primeira vez em cada PC, cria a config do RTK sem avisos/emoji (menos tokens).
    # So cria se ainda nao existir - nunca sobrescreve uma config sua.
    $rtkConfig = Join-Path $env:APPDATA 'rtk\config.toml'
    if (-not (Test-Path $rtkConfig)) {
        New-Item -ItemType Directory -Force (Split-Path $rtkConfig) | Out-Null
        $toml = "[display]`nemoji = false`npro_hint = false`n`n[telemetry]`nenabled = false`n`n[hooks]`nsuppress_hook_warning = true`n"
        [System.IO.File]::WriteAllText($rtkConfig, $toml, $utf8)
    }

    $toolName = ($payload | ConvertFrom-Json).tool_name

    # Chama "rtk hook claude" com stdin/stdout em UTF-8
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $rtkExe
    $psi.Arguments = 'hook claude'
    $psi.UseShellExecute = $false
    $psi.RedirectStandardInput = $true
    $psi.RedirectStandardOutput = $true
    $psi.StandardOutputEncoding = $utf8
    $psi.CreateNoWindow = $true
    $proc = [System.Diagnostics.Process]::Start($psi)
    $inBytes = $utf8.GetBytes($payload)
    $proc.StandardInput.BaseStream.Write($inBytes, 0, $inBytes.Length)
    $proc.StandardInput.Close()
    $out = $proc.StandardOutput.ReadToEnd()
    $proc.WaitForExit()

    if (-not $out -or -not $out.Trim()) { exit 0 }

    $result = $out | ConvertFrom-Json
    $cmd = $result.hookSpecificOutput.updatedInput.command
    if (-not $cmd) { exit 0 }

    # Prefixo certo para o shell de cada ferramenta
    if ($toolName -eq 'PowerShell') {
        $prefix = "& '" + $rtkExe.Replace("'", "''") + "'"
    } else {
        $prefix = "'" + $rtkExe.Replace('\', '/').Replace("'", "'\''") + "'"
    }

    # Troca cada "rtk <programa>" que inicia um comando (inicio, apos ; | & ( ou quebra de linha).
    # No PowerShell, so reescreve se <programa> for um executavel real (git, npm...):
    # apelidos/cmdlets como ls, cat, grep nao existem como .exe e quebrariam.
    $script:changed = $false
    $evaluator = {
        param($m)
        $lead = $m.Groups[1].Value
        $name = $m.Groups[2].Value
        if ($toolName -eq 'PowerShell') {
            $app = Get-Command $name -CommandType Application -ErrorAction SilentlyContinue
            $alias = Get-Command $name -CommandType Alias, Cmdlet, Function -ErrorAction SilentlyContinue
            if (-not $app -or $alias) { return $lead + $name }
        }
        $script:changed = $true
        return $lead + $prefix + ' ' + $name
    }
    $cmd = [regex]::Replace($cmd, '(^|[;|&(\r\n]\s*)rtk\s+([^\s;|&()]+)', $evaluator)
    if (-not $script:changed) { exit 0 }
    $result.hookSpecificOutput.updatedInput.command = $cmd

    $json = $result | ConvertTo-Json -Depth 20 -Compress
    $outBytes = $utf8.GetBytes($json)
    $stdout = [Console]::OpenStandardOutput()
    $stdout.Write($outBytes, 0, $outBytes.Length)
    $stdout.Flush()
    exit 0
} catch {
    exit 0
}
