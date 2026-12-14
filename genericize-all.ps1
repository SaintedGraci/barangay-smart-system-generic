# Comprehensive Genericization Script
# This script removes ALL Barangay Bakilid-specific references

Write-Host "🔧 Starting Complete Genericization..." -ForegroundColor Cyan

$clientPath = "barangay_client\src"

# Get barangay name from env or use placeholder
$barangayName = $env:VITE_BARANGAY_NAME
if (-not $barangayName) {
    $barangayName = "Your Barangay"
}

Write-Host "📝 Replacing text references..." -ForegroundColor Yellow

# 1. Replace logo imports
Get-ChildItem -Path $clientPath -Recurse -Include *.jsx,*.js,*.tsx,*.ts | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $modified = $false
    
    # Replace logo import
    if ($content -match 'bakilidlogo\.png') {
        $content = $content -replace 'bakilidlogo\.png', 'barangaylogo.png'
        $content = $content -replace 'bakilidLogo', 'barangayLogo'
        $modified = $true
    }
    
    # Replace "Bakilid" text with dynamic or placeholder
    if ($content -match 'Barangay Bakilid' -or $content -match 'Bakilid') {
        $content = $content -replace 'Barangay Bakilid', $barangayName
        $content = $content -replace 'Bakilid', $barangayName
        $modified = $true
    }
    
    # Replace @bakilid.local with @example.local
    if ($content -match '@bakilid\.local') {
        $content = $content -replace '@bakilid\.local', '@example.local'
        $modified = $true
    }
    
    # Replace specific Mandaue City references
    if ($content -match 'Mandaue City' -or $content -match ', Mandaue') {
        $content = $content -replace 'Barangay Bakilid, Mandaue City', $barangayName
        $content = $content -replace ', Mandaue City', ''
        $modified = $true
    }
    
    if ($modified) {
        Set-Content -Path $_.FullName -Value $content -NoNewline
        Write-Host "  ✅ Updated: $($_.Name)" -ForegroundColor Green
    }
}

Write-Host "`n📦 Renaming logo file..." -ForegroundColor Yellow

# 2. Rename logo file
$logoPath = "barangay_client\public\bakilidlogo.png"
$newLogoPath = "barangay_client\public\barangaylogo.png"

if (Test-Path $logoPath) {
    Copy-Item $logoPath $newLogoPath -Force
    Write-Host "  ✅ Logo renamed to barangaylogo.png" -ForegroundColor Green
    Write-Host "  ℹ️  Original bakilidlogo.png kept as reference" -ForegroundColor Cyan
}

# 3. Copy logo to src/assets
$assetLogoOld = "barangay_client\src\assets\bakilidlogo.png"
$assetLogoNew = "barangay_client\src\assets\barangaylogo.png"

if (Test-Path $assetLogoOld) {
    Copy-Item $assetLogoOld $assetLogoNew -Force
    Write-Host "  ✅ Logo copied to src/assets/barangaylogo.png" -ForegroundColor Green
}

Write-Host "`n✅ Genericization Complete!" -ForegroundColor Green
Write-Host "🎯 All 'Bakilid' references replaced with '$barangayName'" -ForegroundColor Cyan
Write-Host "📝 Logo files renamed to 'barangaylogo.png'" -ForegroundColor Cyan
