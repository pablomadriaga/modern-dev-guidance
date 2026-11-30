$ErrorActionPreference = 'Stop'
$inputJson = '{"issued":"2026-11-27T10:00:00.000+03:00","day":"2026-11-27","city":"cordoba"}'
$contract = [System.Text.Json.JsonDocument]::Parse($inputJson)
$defaultValue = ConvertFrom-Json -InputObject $inputJson -AsHashtable
$literal = ConvertFrom-Json -InputObject $inputJson -AsHashtable -DateKind String
$roundTrip = [System.Text.Json.JsonDocument]::Parse((ConvertTo-Json -InputObject $literal -Compress))
try {
    if ($defaultValue.issued -is [string]) { throw 'The control did not exercise typed timestamp parsing.' }
    foreach ($name in 'issued', 'day', 'city') {
        $actual = $roundTrip.RootElement.GetProperty($name).GetString()
        if ($actual -cne $contract.RootElement.GetProperty($name).GetString()) {
            throw "Changed string value for $name."
        }
    }
    "PowerShell $($PSVersionTable.PSVersion) preserved the original JSON string values."
} finally {
    $roundTrip.Dispose()
    $contract.Dispose()
}
