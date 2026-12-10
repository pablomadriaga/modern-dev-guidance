function Enable-ImplicitTableAutoSize {
    $style = Get-Variable -Name PSStyle -ValueOnly -ErrorAction SilentlyContinue
    if ($null -eq $style -or $null -eq $style.PSObject.Properties['AutoSizeDefaultFormatting']) {
        return $false
    }
    $style.AutoSizeDefaultFormatting = $true
    return $true
}
