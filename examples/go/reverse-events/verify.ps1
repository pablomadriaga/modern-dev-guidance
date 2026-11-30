# Run with pwsh -NoProfile -File examples/go/reverse-events/verify.ps1.
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
$go = (Get-Command go -CommandType Application -ErrorAction Stop | Select-Object -First 1).Source
$temp = [System.IO.Path]::GetFullPath([System.IO.Path]::GetTempPath())
$scratch = Join-Path $temp ('mdg-reverse-events-' + [guid]::NewGuid())
$originalEnvironment = @{}
$environment = @{
    GOCACHE = Join-Path $scratch 'go-build'
    GOTOOLCHAIN = 'local'
    GOWORK = 'off'
    GOPROXY = 'off'
    GOTELEMETRY = 'off'
}

try {
    New-Item -ItemType Directory -Path $scratch | Out-Null
    foreach ($name in $environment.Keys) {
        $originalEnvironment[$name] = [Environment]::GetEnvironmentVariable($name, 'Process')
        [Environment]::SetEnvironmentVariable($name, $environment[$name], 'Process')
    }
    & $go version
    if ($LASTEXITCODE -ne 0) { throw 'Unable to report the Go version.' }
    foreach ($name in 'go.mod', 'visit.go', 'visit_test.go') {
        Copy-Item -LiteralPath (Join-Path $PSScriptRoot $name) -Destination $scratch
    }

    & $go -C $scratch test -count=1 ./...
    if ($LASTEXITCODE -ne 0) { throw 'The baseline reverse iterator failed.' }
    Write-Output 'PASS: the original loop preserves order, indexes, early stop and input.'

    & $go -C $scratch fix -slicesbackward ./...
    if ($LASTEXITCODE -ne 0) { throw 'The slicesbackward analyzer requires a Go 1.27 or compatible toolchain.' }
    $sourcePath = Join-Path $scratch 'visit.go'
    $modern = Get-Content -LiteralPath $sourcePath -Raw
    if ($modern -notmatch 'slices\.Backward\(events\)') { throw 'The analyzer did not modernize the loop.' }
    & $go -C $scratch test -count=1 ./...
    if ($LASTEXITCODE -ne 0) { throw 'The modernized reverse iterator failed.' }
    Write-Output 'PASS: the detector selected slices.Backward and the modernized loop preserved behavior.'

    Set-Content -LiteralPath $sourcePath -Value ($modern.Replace('slices.Backward(events)', 'slices.All(events)')) -NoNewline
    $wrongOrder = & $go -C $scratch test -count=1 ./... 2>&1 | Out-String
    if ($LASTEXITCODE -eq 0 -or $wrongOrder -notmatch 'visited .*want') {
        throw "The behavior check did not catch a forward traversal.`n$wrongOrder"
    }
    Write-Output 'PASS: the behavior check rejected forward traversal.'

    Set-Content -LiteralPath $sourcePath -Value $modern -NoNewline
    $modulePath = Join-Path $scratch 'go.mod'
    $module = Get-Content -LiteralPath $modulePath -Raw
    Set-Content -LiteralPath $modulePath -Value ($module.Replace('go 1.23.0', 'go 1.22.0')) -NoNewline
    $oldFloor = & $go -C $scratch test -count=1 ./... 2>&1 | Out-String
    if ($LASTEXITCODE -eq 0 -or $oldFloor -notmatch 'requires go1\.23 or later') {
        throw "The Go 1.22 module floor did not reject range over the iterator.`n$oldFloor"
    }
    Write-Output 'PASS: the current compiler rejected the modern form under a Go 1.22 module floor.'
} finally {
    foreach ($name in $originalEnvironment.Keys) {
        [Environment]::SetEnvironmentVariable($name, $originalEnvironment[$name], 'Process')
    }
    if (Test-Path -LiteralPath $scratch -PathType Container) {
        $resolved = (Resolve-Path -LiteralPath $scratch).ProviderPath
        if ([System.IO.Path]::GetDirectoryName($resolved) -eq $temp.TrimEnd([System.IO.Path]::DirectorySeparatorChar) -and
            [System.IO.Path]::GetFileName($resolved) -like 'mdg-reverse-events-*') {
            Remove-Item -LiteralPath $resolved -Recurse -Force
        }
    }
}
