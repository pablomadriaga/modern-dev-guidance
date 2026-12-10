# Run with pwsh -NoProfile -File examples/powershell/verify-implicit-table.ps1.
$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'implicit-table.ps1')

Write-Output "PowerShell $($PSVersionTable.PSVersion) / $($PSVersionTable.PSEdition)"

$process = Get-Process -Id $PID
$style = Get-Variable -Name PSStyle -ValueOnly -ErrorAction SilentlyContinue
$hasAutoSize = $null -ne $style -and $null -ne $style.PSObject.Properties['AutoSizeDefaultFormatting']
$explicitHeader = ($process | Format-Table -AutoSize | Out-String -Width 80).Trim().Split("`n")[0].TrimEnd("`r")

if (!$hasAutoSize) {
    if (Enable-ImplicitTableAutoSize) { throw 'The session reported an unavailable setting as enabled.' }
    if ($explicitHeader -notmatch 'ProcessName') { throw "Unexpected fallback header: $explicitHeader" }
    Write-Output "PASS: explicit table still renders; the implicit autosize setting is unavailable."
    exit 0
}

$previous = $style.AutoSizeDefaultFormatting
try {
    $style.AutoSizeDefaultFormatting = $false
    $defaultHeader = ($process | Out-String -Width 80).Trim().Split("`n")[0].TrimEnd("`r")
    if (!(Enable-ImplicitTableAutoSize)) { throw 'The session did not enable an available setting.' }
    $actual = ($process | Out-String -Width 80).Trim().Split("`n")[0].TrimEnd("`r")
    if ($actual -ceq $defaultHeader) { throw 'Enabling autosize did not change the implicit header.' }
    if ($actual -cne $explicitHeader) {
        throw "Implicit '$actual' differs from explicit '$explicitHeader'."
    }
    $selected = ($process | Format-Table -Property Id, ProcessName -AutoSize | Out-String -Width 80).Trim().Split("`n")[0].TrimEnd("`r")
    if ($selected -notmatch '^Id\s+ProcessName$') { throw "Unexpected custom columns: $selected" }
    $raw = Get-Process -Id $PID
    if ($raw -isnot [System.Diagnostics.Process] -or $raw.Id -ne $PID) {
        throw 'The data path did not retain the process object and ID.'
    }
    Write-Output "PASS: '$actual' matches the explicit autosized header."
    Write-Output 'PASS: explicit columns and the raw process object remain available.'
} finally {
    $style.AutoSizeDefaultFormatting = $previous
}
