<# :
@echo off
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "Invoke-Expression ([System.IO.File]::ReadAllText('%~f0', [System.Text.Encoding]::UTF8))"
pause
goto :eof
#>

Write-Host "========================================================" -ForegroundColor Yellow
Write-Host "     موسوعة الفن التشكيلي - التحديث والتشفير التلقائي" -ForegroundColor Yellow
Write-Host "========================================================" -ForegroundColor Yellow
Write-Host ""

$root = (Get-Location).Path

# 1. النسخ الاحتياطي
Write-Host "[1/3] جاري حفظ نسخة احتياطية آمنة من js\LastJs-src.js..."
$srcJs = Join-Path $root "js\LastJs-src.js"
$outJs = Join-Path $root "js\LastJs.js"
$backupDir = Join-Path $root "_backup"

if (Test-Path $srcJs) {
    if (-not (Test-Path $backupDir)) { New-Item -ItemType Directory -Path $backupDir | Out-Null }
    Copy-Item -Path $srcJs -Destination (Join-Path $backupDir "LastJs-src_backup.js") -Force
    Write-Host "تم حفظ النسخة الاحتياطية في مجلد _backup بنجاح!" -ForegroundColor Green
} else {
    Write-Host "[تنبيه] لم يتم العثور على js\LastJs-src.js!" -ForegroundColor Red
}

# 2. تحديث الفهرس والإحصائيات
Write-Host ""
Write-Host "[2/3] جاري تحديث فهرس الموسوعة والإحصائيات..."
$items = @()
Get-ChildItem -Path $root -Recurse -Filter *.html | Where-Object { $_.Name -notin @('index.html', 'main.html') } | ForEach-Object {
    $html = Get-Content $_.FullName -Raw -Encoding UTF8
    $relUrl = $_.FullName.Substring($root.Length + 1).Replace('\', '/')
    $catMatch = [regex]::Match($html, '(?is)class="[^"]*headerCatygoryName[^"]*"[^>]*>(.*?)</div>')
    if ($catMatch.Success) {
        $section = [regex]::Replace($catMatch.Groups[1].Value, '<[^>]+>', ' ')
        $section = [regex]::Replace($section, '\s+', ' ').Trim()
    } else {
        $section = $relUrl
    }
    $checkStr = "$section $relUrl"
    $hasBooksOrMisc = $checkStr -match '(?i)(كتب|متفرقات|مجلات|مقالات|book|misc|magazine|article)'
    $isRestricted = $checkStr -match '(?i)(ابحاث|أبحاث|دراسات|محاضرات|research|stud|lecture)'
    $guestAllowed = ($hasBooksOrMisc -and -not $isRestricted)
    $rows = [regex]::Matches($html, '(?is)<tr[^>]*>(.*?)</tr>')
    foreach ($row in $rows) {
        $cells = [regex]::Matches($row.Groups[1].Value, '(?is)<(?:td|th)[^>]*>(.*?)</(?:td|th)>')
        if ($cells.Count -ge 2) {
            $title = [regex]::Replace($cells[1].Groups[1].Value, '<[^>]+>', '').Replace('/td>', '').Trim()
            if ($title -and $title -ne '...' -and $title -ne 'العنوان' -and $title -ne 'تحميل') {
                $items += [PSCustomObject]@{
                    title = $title
                    section = $section
                    url = $relUrl
                    guestAllowed = $guestAllowed
                }
            }
        }
    }
}

$json = ConvertTo-Json -InputObject @($items) -Depth 4
$todayDate = Get-Date -Format 'yyyy / MM / dd'
$jsContent = "window.encyclopediaFullIndex = $json;`r`nwindow.encyclopediaLastUpdate = '$todayDate';"
$indexFile = Join-Path $root "search-index.js"
[System.IO.File]::WriteAllText($indexFile, $jsContent, [System.Text.Encoding]::UTF8)
Write-Host "تم تحديث الفهرس بنجاح! العدد الكلي: $($items.Count) ملف | تاريخ التحديث: $todayDate" -ForegroundColor Green

# 3. تشفير الملفات
Write-Host ""
Write-Host "[3/3] جاري تشفير js\LastJs.js و search-index.js..."
function Protect-JsFile($inPath, $outPath) {
    if (-not (Test-Path $inPath)) { return $false }
    $raw = [System.IO.File]::ReadAllText($inPath, [System.Text.Encoding]::UTF8)
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($raw)
    $key = 73
    $enc = New-Object byte[] $bytes.Length
    for ($i = 0; $i -lt $bytes.Length; $i++) {
        $enc[$i] = $bytes[$i] -bxor (($key + ($i % 19)) -band 255)
    }
    $b64 = [Convert]::ToBase64String($enc)
    $wrapper = '(function(){var _d=atob("' + $b64 + '"),_b=new Uint8Array(_d.length);for(var i=0;i<_d.length;i++){_b[i]=_d.charCodeAt(i)^((73+(i%19))&255);}var _s=new TextDecoder("utf-8").decode(_b);(0,eval)(_s);})();'
    [System.IO.File]::WriteAllText($outPath, $wrapper, [System.Text.Encoding]::UTF8)
    return $true
}

if (Protect-JsFile $srcJs $outJs) {
    Write-Host "تم توليد وتشفير js\LastJs.js بنجاح!" -ForegroundColor Cyan
}
if (Protect-JsFile $indexFile $indexFile) {
    Write-Host "تم تشفير search-index.js بنجاح!" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "========================================================" -ForegroundColor Yellow
Write-Host "اكتملت العملية بنجاح! جميع الملفات جاهزة للرفع." -ForegroundColor Yellow
Write-Host "========================================================" -ForegroundColor Yellow
