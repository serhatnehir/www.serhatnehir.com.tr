@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

title Serhat Nehir - GitHub'a Guvenli Push
echo ==================================================
echo   Serhat Nehir - Guvenli GitHub Push
echo   (gitignore kurallarina tam uyar; UYGULAMA_GELISTIRICI.html asla push edilmez)
echo ==================================================
echo.

where git >nul 2>&1
if errorlevel 1 (
  echo [HATA] Git kurulu degil veya PATH'te yok.
  echo   Cozum: https://git-scm.com/downloads adresinden kurun ve "Git from the command line" secin.
  pause
  exit /b 1
)

if not exist ".git" (
  echo [HATA] Bu klasor bir Git deposu degil (.git bulunamadi).
  echo   Cozum:
  echo     git init
  echo     git remote add origin https://github.com/serhatnehir/www.serhatnehir.com.tr.git
  echo     git branch -M main
  pause
  exit /b 1
)

set "REMOTE=origin"
set "BRANCH=main"

git remote get-url %REMOTE% >nul 2>&1
if errorlevel 1 (
  echo [HATA] "%REMOTE%" adinda bir uzak depo tanimli degil.
  echo   Cozum: git remote add origin https://github.com/serhatnehir/www.serhatnehir.com.tr.git
  pause
  exit /b 1
)

for /f "delims=" %%r in ('git remote get-url %REMOTE%') do set "REMOTE_URL=%%r"
echo Uzak depo : !REMOTE_URL!
echo Dal       : %BRANCH%
echo.

git rev-parse --is-inside-work-tree >nul 2>&1
if errorlevel 1 (
  echo [HATA] Calisma agaci okunamadi.
  pause
  exit /b 1
)

rem =================================================================
rem 0) UYGULAMA_GELISTIRICI.html takip kontrolu (Kesin push yasagi)
rem =================================================================
echo [0/5] UYGULAMA_GELISTIRICI.html takip kontrolu...
git ls-files --error-unmatch "UYGULAMA_GELISTIRICI.html" >nul 2>&1
if not errorlevel 1 (
  echo      [KRITIK] Dosya Git tarafindan izleniyor; takipten cikariliyor...
  git rm --cached "UYGULAMA_GELISTIRICI.html" >nul 2>&1
  echo      [OK] git rm --cached UYGULAMA_GELISTIRICI.html tamamlandi (yerel dosya korunur).
)
findstr /i /c:"UYGULAMA_GELISTIRICI.html" ".gitignore" >nul 2>&1
if errorlevel 1 (
  echo UYGULAMA_GELISTIRICI.html>>".gitignore"
  echo      [OK] .gitignore icine UYGULAMA_GELISTIRICI.html eklendi.
)

rem =================================================================
rem 1) Icerik uretimi (istege bagli; hata olsa da devam)
rem =================================================================
echo [1/5] Sitedeki icerik yeniden uretiliyor (varsa)...
where node >nul 2>&1
if not errorlevel 1 (
  if exist "kitaplik-araci\uret.js" (
    call node "kitaplik-araci\uret.js"
    if errorlevel 1 echo      [UYARI] Uretim tamamlanamadi; mevcut dosyalarla devam ediliyor.
  )
) else (
  echo      [BILGI] Node.js yok, uretim atlandi.
)

rem =================================================================
rem 2) Sahneleme + yasak dosya denetimi
rem =================================================================
echo.
echo [2/5] Yasak dosyalar denetleniyor...
git add -A
if errorlevel 1 (
  echo [HATA] Dosyalar sahneye alinamadi (git add).
  pause
  exit /b 1
)

set "HASSAS=0"
for %%f in (.env .env.local .env.production.local .env.development.local "veri-tabani.txt" "Veri Tabani.txt" firebase-rules.rules "UYGULAMA_GELISTIRICI.html" "kitaplik-araci\denetim-raporu.txt") do (
  git diff --cached --name-only | findstr /i /x /c:"%%~f" >nul 2>&1
  if not errorlevel 1 (
    echo      [KRITIK] Yasak dosya sahneye alinmis: %%~f
    set "HASSAS=1"
  )
)
for %%e in (keystore jks p12 mobileprovision aab apk ipa) do (
  git diff --cached --name-only | findstr /i /c:".%%e" >nul 2>&1
  if not errorlevel 1 (
    echo      [KRITIK] Imzalama anahtari / mobil cikti sahneye alinmis: *.%%e
    set "HASSAS=1"
  )
)
git diff --cached --name-only | findstr /i /c:"www/" >nul 2>&1
if not errorlevel 1 (
  echo      [KRITIK] Gecici mobil paket klasoru sahneye alinmis: www/
  set "HASSAS=1"
)
git diff --cached --name-only | findstr /i /c:"ATIK/" >nul 2>&1
if not errorlevel 1 (
  echo      [KRITIK] Arsiv klasoru sahneye alinmis: ATIK/
  set "HASSAS=1"
)
git diff --cached --name-only | findstr /i /c:"Web Surumu/dist/" >nul 2>&1
if not errorlevel 1 (
  echo      [KRITIK] Web derleme yedegi sahneye alinmis: Web Surumu/dist/
  set "HASSAS=1"
)
git diff --cached --name-only | findstr /i /c:"Android Surumu/releases/" >nul 2>&1
if not errorlevel 1 (
  echo      [KRITIK] Android ciktilari sahneye alinmis: Android Surumu/releases/
  set "HASSAS=1"
)
git diff --cached --name-only | findstr /i /c:"Apple Store Surumu/releases/" >nul 2>&1
if not errorlevel 1 (
  echo      [KRITIK] Apple ciktilari sahneye alinmis: Apple Store Surumu/releases/
  set "HASSAS=1"
)

if "!HASSAS!"=="1" (
  echo.
  echo [HATA] Yasak dosyalar commit edilmek uzere. Islem durduruldu.
  echo   Cozum: git restore --staged ^<dosya^> ve .gitignore kurallarini dogrulayin.
  echo.
  pause
  exit /b 1
)

git diff --cached --quiet
if errorlevel 1 (
  echo [3/5] Commit olusturuluyor...
  set "MESAJ=%~1"
  if not defined MESAJ (
    for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH-mm"') do set "DAMGA=%%i"
    set "MESAJ=Site guncellendi !DAMGA!"
  )
  git commit -m "!MESAJ!"
  if errorlevel 1 (
    echo [HATA] Commit basarisiz oldu. git config user.name / user.email kontrol edin.
    pause
    exit /b 1
  )
) else (
  echo [3/5] Commit edilecek degisiklik yok.
)

echo.
echo [4/5] Uzak dal ile birlestiriliyor (pull --rebase)...
git pull --rebase --autostash %REMOTE% %BRANCH%
if errorlevel 1 (
  echo.
  echo [HATA] Uzak dal ile birlestirme basarisiz.
  echo   Cozum:
  echo     1. Cakisma: "git status" ile cakisan dosyalari duzeltin, git add + git rebase --continue
  echo     2. Kimlik dogrulama: GitHub parola yerine Personal Access Token gerekir.
  echo     3. Ag hatasi: internet baglantisini kontrol edin.
  pause
  exit /b 1
)

echo.
echo [5/5] GitHub'a gonderiliyor...
git push %REMOTE% %BRANCH%
if errorlevel 1 (
  echo.
  echo [HATA] Push basarisiz oldu.
  echo   Cozum:
  echo     1. Kimlik dogrulama: https://github.com/settings/tokens adresinden token olusturun.
  echo     2. Yetki: depoya yazma izniniz oldugundan emin olun.
  echo     3. Korunan dal: main dalinda dogrudan push kapali olabilir.
  echo     4. Ag/proxy: proxy ayarlarini kontrol edin.
  pause
  exit /b 1
)

echo.
echo ==================================================
echo   BASARILI
echo   https://github.com/serhatnehir/www.serhatnehir.com.tr
echo   Cloudflare Pages birkac dakika icinde yeni surumu yayinlar.
echo ==================================================
echo.
pause
exit /b 0
