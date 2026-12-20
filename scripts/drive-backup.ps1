# Sürüm yedeğini Google Drive'a alır: AAB + agents.md + yedek_notu.txt
# Hedef: G:\<Drive kökü>\PROJELER <kilit>\KentGozu_GenelYedek\v<sürüm>_<tarih>
# Klasör adları ASCII dışı karakter içerdiği için yol, "PROJELER" ile başlayan klasör aranarak bulunur.
param(
  [Parameter(Mandatory = $true)][string]$Version,
  [string]$Description = ''
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

$projectsDir = Get-ChildItem -Path 'G:\' -Directory -ErrorAction SilentlyContinue |
  ForEach-Object { Get-ChildItem -Path $_.FullName -Directory -Filter 'PROJELER*' -ErrorAction SilentlyContinue } |
  Select-Object -First 1
if (-not $projectsDir) {
  Write-Host '[HATA] Google Drive PROJELER klasoru bulunamadi (G: surucusu bagli mi?).'
  exit 1
}

$aab = Join-Path $root "KentGozu-v$Version.aab"
$agents = Join-Path $root 'agents.md'
foreach ($f in @($aab, $agents)) {
  if (-not (Test-Path $f)) { Write-Host "[HATA] Dosya yok: $f"; exit 1 }
}

$target = Join-Path $projectsDir.FullName ("KentGozu_GenelYedek\v{0}_{1}" -f $Version, (Get-Date -Format 'yyyy-MM-dd'))
if (Test-Path (Join-Path $target "KentGozu-v$Version.aab")) {
  Write-Host "[UYARI] Bu surumun yedegi zaten var, uzerine yazilmadi: $target"
  exit 0
}
New-Item -ItemType Directory -Force -Path $target | Out-Null

Write-Host "      Yedeklenecek: KentGozu-v$Version.aab, agents.md, yedek_notu.txt"
Copy-Item $aab, $agents -Destination $target

$commit = (& git -C $root rev-parse --short HEAD).Trim()
$note = @(
  "Surum: v$Version",
  "Aciklama: $Description",
  ("Tarih: {0}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')),
  "Commit: $commit",
  "Dosyalar: KentGozu-v$Version.aab (Play Console paketi), agents.md (proje kurallari), yedek_notu.txt",
  "APK GitHub Releases'te; imza anahtari PROJELER/KentGozu klasorunde ayrica yedekli."
)
Set-Content -Path (Join-Path $target 'yedek_notu.txt') -Value $note -Encoding UTF8

if ((Get-FileHash $aab).Hash -ne (Get-FileHash (Join-Path $target "KentGozu-v$Version.aab")).Hash) {
  Write-Host '[HATA] Yedeklenen AAB dogrulanamadi.'
  exit 1
}
Write-Host "[BASARILI] Drive yedegi: $target"
