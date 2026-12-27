@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

title Serhat Nehir - GitHub'a Guvenli Push
echo ==================================================
echo   Serhat Nehir - Guvenli GitHub Push
echo   (gitignore kurallarina tam uyar)
echo ==================================================
echo.

rem =================================================================
rem 0) On kontroller
rem =================================================================
where git >nul 2>&1
if errorlevel 1 (
  echo [HATA] Git kurulu degil veya PATH'te yok.
  echo.
  echo   Cozum:
  echo     1. https://git-scm.com/downloads adresinden Git'i kurun.
  echo     2. Kurulumda "Git from the command line" secenegini isaretleyin.
  echo     3. Bu pencereyi kapatip betigi yeniden calistirin.
  echo.
  pause
  exit /b 1
)

if not exist ".git" (
  echo [HATA] Bu klasor bir Git deposu degil (.git bulunamadi).
  echo.
  echo   Cozum:
  echo     git init
  echo     git remote add origin https://github.com/serhatnehir/www.serhatnehir.com.tr.git
  echo     git branch -M main
  echo.
  pause
  exit /b 1
)

set "REMOTE=origin"
set "BRANCH=main"

git remote get-url %REMOTE% >nul 2>&1
if errorlevel 1 (
  echo [HATA] "%REMOTE%" adinda bir uzak depo tanimli degil.
  echo.
  echo   Cozum:
  echo     git remote add origin https://github.com/serhatnehir/www.serhatnehir.com.tr.git
  echo.
  pause
  exit /b 1
)

for /f "delims=" %%r in ('git remote get-url %REMOTE%') do set "REMOTE_URL=%%r"
echo Uzak depo : !REMOTE_URL!
echo Dal       : %BRANCH%
echo.

rem =================================================================
rem 1) Yerel degisiklik var mi?
rem =================================================================
git rev-parse --is-inside-work-tree >nul 2>&1
if errorlevel 1 (
  echo [HATA] Calisma agaci okunamadi.
  pause
  exit /b 1
)

echo [1/5] Sitedeki icerik yeniden uretiliyor...
where node >nul 2>&1
if not errorlevel 1 (
  if exist "kitaplik-araci\uret.js" (
    call node "kitaplik-araci\uret.js"
    if errorlevel 1 (
      echo      [UYARI] Uretim tamamlanamadi; mevcut dosyalarla devam ediliyor.
    )
  )
) else (
  echo      [BILGI] Node.js yok, uretim atlandi.
)

echo.
echo [2/5] Yasak dosyalar denetleniyor...
git add -A
if errorlevel 1 (
  echo [HATA] Dosyalar sahneye alinamadi (git add).
  pause
  exit /b 1
)

rem .gitignore'a ragmen sahneye girmis hassas dosya var mi?
set "HASSAS=0"
for %%f in (.env .env.local "veri-tabani.txt" "Veri Tabanı.txt" firebase-rules.rules storage.rules) do (
  git diff --cached --name-only | findstr /i /x /c:"%%~f" >nul 2>&1
  if not errorlevel 1 (
    echo      [KRITIK] Hassas dosya sahneye alinmis: %%~f
    set "HASSAS=1"
  )
)
rem Imzalama anahtarlari, mobil ciktilari ve arsiv asla push edilmez.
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

if "!HASSAS!"=="1" (
  echo.
  echo [HATA] Hassas dosyalar commit edilmek uzere. Islem durduruldu.
  echo.
  echo   Cozum:
  echo     git restore --staged ".env" "Veri Tabanı.txt"
  echo     ve .gitignore dosyasinda ilgili satirin oldugunu dogrulayin.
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
    echo [HATA] Commit basarisiz oldu.
    echo   Cozum: git config user.name / user.email ayarlarini kontrol edin.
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
  echo.
  echo   Olasi nedenler ve cozumler:
  echo     1. Cakisma (conflict): "git status" ile cakisan dosyalari gorun,
  echo        duzeltin, "git add" yapip "git rebase --continue" calistirin.
  echo     2. Kimlik dogrulama hatasi: GitHub parola yerine Personal Access
  echo        Token gerekir. https://github.com/settings/tokens adresinden
  echo        "repo" yetkili bir token olusturun.
  echo     3. Ag hatasi: internet baglantinizi kontrol edin.
  echo.
  pause
  exit /b 1
)

echo.
echo [5/5] GitHub'a gonderiliyor...
git push %REMOTE% %BRANCH%
if errorlevel 1 (
  echo.
  echo [HATA] Push basarisiz oldu.
  echo.
  echo   Olasi nedenler ve cozumler:
  echo     1. Kimlik dogrulama: GitHub artik parola kabul etmiyor.
  echo        https://github.com/settings/tokens adresinden token olusturun.
  echo        Windows Kimlik Yoneticisi'nde eski kaydi silin:
  echo        Denetim Masasi ^> Kullanici Hesaplari ^> Kimlik Bilgileri Yoneticisi
  echo     2. Yetki: Bu depoya yazma izniniz oldugundan emin olun.
  echo     3. Korunan dal: main dalinda dogrudan push kapali olabilir.
  echo     4. Ag/proxy: kurumsal agda proxy ayarlarini kontrol edin.
  echo.
  pause
  exit /b 1
)

echo.
echo ==================================================
echo   BASARILI
echo   https://github.com/serhatnehir/www.serhatnehir.com.tr
echo.
echo   Cloudflare Pages birkac dakika icinde yeni surumu yayinlar.
echo ==================================================
echo.
pause
exit /b 0
