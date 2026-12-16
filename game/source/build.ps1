# Rebuilds the game file: puts source/parts/*.js (in the order below) into the one <script> block of ../index.html that starts with the "v204 TOE TAG" comment,
# syntax-checks every script block, and refreshes source/index.src.html (a plain copy). Run from anywhere:  powershell -File source\build.ps1
$ErrorActionPreference='Stop'
$src=Split-Path -Parent $MyInvocation.MyCommand.Path;$game=Split-Path -Parent $src;$enc=New-Object Text.UTF8Encoding $false
$order='v204.js','v204t.js','v204e.js','v204q.js','v205m.js','v206p.js','v207.js','v208.js'
$parts=@();foreach($n in $order){$p=Join-Path $src "parts\$n";if(-not(Test-Path $p)){continue};node --check $p;if($LASTEXITCODE){throw "syntax error in $n"};$parts+=[IO.File]::ReadAllText($p,$enc)}
$hf=Join-Path $game 'index.html';$h=[IO.File]::ReadAllText($hf,$enc)
$rx=[regex]'(?s)<script>\r?\n// ==================== v204 TOE TAG:.*?\r?\n</script>'
if(-not $rx.IsMatch($h)){throw 'inline block not found in index.html'}
$inline="<script>`n// ==================== v204 TOE TAG: new skin, title, goons, Quick Play depth, 1v1 screens, poster (source parts in source/parts) ====================`n"+($parts -join "`n")+"`n</script>"
$h=$rx.Replace($h,[System.Text.RegularExpressions.MatchEvaluator]{param($m) $inline},1)
[IO.File]::WriteAllText($hf,$h,$enc)
$i=0;foreach($x in [regex]::Matches($h,'(?s)<script>(.*?)</script>')){$i++;$f=Join-Path $env:TEMP "gr_chk$i.js";[IO.File]::WriteAllText($f,$x.Groups[1].Value,$enc);node --check $f;if($LASTEXITCODE){throw "syntax error in script block $i"}}
Copy-Item $hf (Join-Path $src 'index.src.html') -Force
"built: $($h.Length) bytes, $i script blocks ok"
