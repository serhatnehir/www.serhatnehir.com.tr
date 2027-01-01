@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

title Serhat Nehir - Surum Guncelle ve Yayinla
echo ==================================================
echo   Serhat Nehir - Guncelleme Yayinla (Web + Mobil OTA)
echo   Surum senkronu + build + cap sync + guvenli push
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi. https://nodejs.org
  pause
  exit /b 1
)
where git >nul 2>&1
if errorlevel 1 (
  echo [HATA] Git bulunamadi.
  pause
  exit /b 1
)

set "SURUM=%~1"
if not defined SURUM (
  for /f "delims=" %%v in ('node -e "const p=require('./package.json');const a=p.version.split('.').map(Number);console.log(a[0]+'.'+(a[1]||0)+'.'+((a[2]||0)+1));"') do set "SURUM=%%v"
)
echo Hedef surum: !SURUM!
echo.

echo [1/7] Surum numarasi senkronlaniyor...
call node "kitaplik-araci\surum-yukselt.js" !SURUM!
if errorlevel 1 goto hata

echo.
echo [2/7] Yerel build (www/) ve dogrulama...
call npm run build
if errorlevel 1 goto hata
call npm run mobil:kontrol
if errorlevel 1 goto hata
call node "kitaplik-araci\denetim.js"
if errorlevel 1 goto hata

echo.
echo [3/7] Platform senkronu (varsa)...
if exist "android" (
  if exist "node_modules" (
    call npx cap sync android
    if errorlevel 1 goto hata
  )
)
if exist "ios" (
  if exist "node_modules" (
    call npx cap sync ios
    if errorlevel 1 goto hata
  )
)

echo.
echo [4/7] Platform klasorlerine surum bilgisi kopyalaniyor...
node "kitaplik-araci\platform-senkron.js"
if errorlevel 1 goto hata

echo.
echo [5/7] UYGULAMA_GELISTIRICI.html takip kontrolu...
git ls-files --error-unmatch "UYGULAMA_GELISTIRICI.html" >nul 2>&1
if not errorlevel 1 git rm --cached "UYGULAMA_GELISTIRICI.html" >nul 2>&1

echo.
echo [6/7] Git stage + commit...
git add -A
if errorlevel 1 goto hata
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Surum !SURUM!: guncelleme (Web + Mobil OTA)"
  if errorlevel 1 goto hata
) else (
  echo      Commit edilecek degisiklik yok.
)

echo.
echo [7/7] GitHub'a gonderiliyor...
git pull --rebase --autostash origin main
if errorlevel 1 goto hata
git push origin main
if errorlevel 1 goto hata

echo.
echo ==================================================
echo   YAYINLANDI: v!SURUM!
echo   Web: https://www.serhatnehir.com.tr/ (Cloudflare Pages)
echo   OTA manifest: https://www.serhatnehir.com.tr/ota/updates.json
echo   Not: OTA zip'ini ota/ klasorune koyup updates.json surumunu
echo        guncellemeyi unutmayin (ota/README.md).
echo ==================================================
echo.
pause
exit /b 0

:hata
echo.
echo [HATA] Guncelleme yayini basarisiz oldu. Yukaridaki hatayi kontrol edin.
echo.
pause
exit /b 1
