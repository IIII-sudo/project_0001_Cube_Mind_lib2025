@echo off
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
"$root = (Get-Location).Path; ^
$items = @(); ^
Get-ChildItem -Recurse -Filter *.html | Where-Object { $_.Name -notin @('index.html', 'main.html') } | ForEach-Object { ^
    $html = Get-Content $_.FullName -Raw -Encoding UTF8; ^
    $relUrl = $_.FullName.Substring($root.Length + 1).Replace('\', '/'); ^
    $catMatch = [regex]::Match($html, '(?is)class=\"[^\"]*headerCatygoryName[^\"]*\"[^>]*>(.*?)</div>'); ^
    if ($catMatch.Success) { ^
        $section = [regex]::Replace($catMatch.Groups[1].Value, '<[^>]+>', ' '); ^
        $section = [regex]::Replace($section, '\s+', ' ').Trim(); ^
    } else { $section = $relUrl; } ^
    $checkStr = \"$section $relUrl\"; ^
    $hasBooksOrMisc = $checkStr -match '(?i)(كتب|متفرقات|مجلات|مقالات|book|misc|magazine|article)'; ^
    $isRestricted = $checkStr -match '(?i)(ابحاث|أبحاث|دراسات|محاضرات|research|stud|lecture)'; ^
    $guestAllowed = ($hasBooksOrMisc -and -not $isRestricted); ^
    $rows = [regex]::Matches($html, '(?is)<tr[^>]*>(.*?)</tr>'); ^
    foreach ($row in $rows) { ^
        $cells = [regex]::Matches($row.Groups[1].Value, '(?is)<(?:td|th)[^>]*>(.*?)</(?:td|th)>'); ^
        if ($cells.Count -ge 2) { ^
            $title = [regex]::Replace($cells[1].Groups[1].Value, '<[^>]+>', '').Replace('/td>', '').Trim(); ^
            if ($title -and $title -ne '...' -and $title -ne 'العنوان' -and $title -ne 'تحميل') { ^
                $items += [PSCustomObject]@{ title = $title; section = $section; url = $relUrl; guestAllowed = $guestAllowed }; ^
            } ^
        } ^
    } ^
}; ^
$json = $items | ConvertTo-Json -Depth 4; ^
if (-not $json) { $json = '[]'; } ^
$todayDate = Get-Date -Format 'yyyy / MM / dd'; ^
$jsContent = \"window.encyclopediaFullIndex = $json;`r`nwindow.encyclopediaLastUpdate = '$todayDate';\"; ^
[System.IO.File]::WriteAllText(\"$root\search-index.js\", $jsContent, [System.Text.Encoding]::UTF8); ^
Write-Host \"تم تحديث الفهرس بنجاح! العدد الكلي: $($items.Count) ملف | تاريخ التحديث: $todayDate\" -ForegroundColor Green"
pause
