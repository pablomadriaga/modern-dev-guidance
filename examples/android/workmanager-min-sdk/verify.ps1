param([string]$Gradle = 'gradle', [switch]$Offline)

$ErrorActionPreference = 'Stop'
$matrix = @(
    @{work='2.11.2'; min=23; accepts=$true},
    @{work='2.12.0'; min=23; accepts=$false},
    @{work='2.12.0'; min=24; accepts=$true}
)
$arguments = @('-p', $PSScriptRoot, '--console=plain')
if ($Offline) { $arguments += '--offline' }
$manifest = Join-Path $PSScriptRoot 'build/intermediates/merged_manifest/debug/processDebugMainManifest/AndroidManifest.xml'
$ns = 'http://schemas.android.com/apk/res/android'
foreach ($case in $matrix) {
    $output = & $Gradle @arguments "-PworkVersion=$($case.work)" "-PappMin=$($case.min)" ':processDebugMainManifest' 2>&1
    $code = $LASTEXITCODE
    if ($case.accepts) {
        if ($code -ne 0) { throw ($output -join [Environment]::NewLine) }
        [xml]$merged = Get-Content -LiteralPath $manifest -Raw
        $declaredMin = $merged.SelectSingleNode('/manifest/uses-sdk').GetAttribute('minSdkVersion', $ns)
        $service = $merged.SelectNodes('/manifest/application/service') | Where-Object {
            $_.GetAttribute('name', $ns) -eq 'androidx.work.impl.background.systemjob.SystemJobService'
        } | Select-Object -First 1
        if ($declaredMin -ne $case.min -or $null -eq $service) {
            throw "Expected the merged minimum and the WorkManager service for $($case.work)"
        }
        "PASS: WorkManager $($case.work) with minSdk $($case.min) merged"
    } else {
        $diagnostic = $output -join [Environment]::NewLine
        if ($code -eq 0 -or $diagnostic -notmatch 'minSdkVersion 23 cannot be smaller than version 24 declared in library \[androidx\.work:work-runtime:2\.12\.0\]') {
            throw "Expected WorkManager 2.12.0 to reject minSdk 23.`n$diagnostic"
        }
        'PASS: WorkManager 2.12.0 with minSdk 23 was rejected by the manifest merger'
    }
}
