@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

title Serhat Nehir - Mobil Paket Derleme ve Senkron
echo ==================================================
echo   Serhat Nehir - Mobil Paket (Capacitor / Bagimsiz)
echo   www/ uretimi + dogrulama + surum senkronu + cap sync
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi. https://nodejs.org
  pause
  exit /b 1
)

echo [1/6] Web paketi uretiliyor (npm run build)...
call npm run build
if errorlevel 1 goto hata

echo.
echo [2/6] Mobil paket dogrulaniyor (mobil-kontrol.js)...
call npm run mobil:kontrol
if errorlevel 1 goto hata

echo.
echo [3/6] server.url ve surum senkronu dogrulaniyor...
node "kitaplik-araci\surum-kontrol.js"
if errorlevel 1 goto hata

echo.
echo [4/6] Platform projeleri varsa cap sync calistiriliyor...
if exist "android" (
  if exist "node_modules" (
    call npx cap sync android
    if errorlevel 1 goto hata
  ) else (
    echo      [BILGI] node_modules yok; android/ senkronu atlandi. Once npm install.
  )
) else (
  echo      [BILGI] android/ yok; atlandi. npx cap add android
)
if exist "ios" (
  if exist "node_modules" (
    call npx cap sync ios
    if errorlevel 1 goto hata
  ) else (
    echo      [BILGI] node_modules yok; ios/ senkronu atlandi.
  )
) else (
  echo      [BILGI] ios/ yok. Yalnizca macOS + Xcode; atlandi.
)

echo.
echo [5/6] Web Surumu/dist yedegi ve platform surum bilgileri senkronlaniyor...
node "kitaplik-araci\platform-senkron.js"
if errorlevel 1 goto hata

echo.
echo [6/6] Tamamlandi.
echo ==================================================
echo   MOBIL PAKET HAZIR
echo   www/ : Capacitor webDir  ^|  Web Surumu\dist : yerel yedek
echo   AAB : npm run mobil:aab  ^|  IPA : macOS + Xcode
echo ==================================================
echo.
pause
exit /b 0

:hata
echo.
echo [HATA] Mobil paket adimi basarisiz oldu. Yukaridaki hatayi kontrol edin.
echo.
pause
exit /b 1
