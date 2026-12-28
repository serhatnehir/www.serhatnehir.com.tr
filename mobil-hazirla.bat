@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

title Serhat Nehir - Mobil Uygulama (Capacitor) Hazirla
echo ==================================================
echo   Serhat Nehir - Bagimsiz Mobil Uygulama
echo   Capacitor 6 / Node.js  -  canli siteye baglanmaz
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi. https://nodejs.org adresinden LTS surumu kurun.
  pause
  exit /b 1
)
where npm >nul 2>&1
if errorlevel 1 (
  echo [HATA] npm bulunamadi (Node.js kurulumuyla birlikte gelir).
  pause
  exit /b 1
)

rem 1) Statik siteyi www/ icine kopyala (bagimsiz paket)
echo [1/5] Mobil paket klasoru www/ olusturuluyor...
call node "kitaplik-araci\mobil-kopyala.js"
if errorlevel 1 goto hata

rem 2) package.json Kosullari
echo.
echo [2/5] Capacitor bagimliliklari kuruluyor (npm install)...
if not exist "node_modules" (
  call npm install
  if errorlevel 1 goto hata
) else (
  echo      node_modules mevcut, kurulum atlandi.
)

rem 3) Dogrulama
echo.
echo [3/5] Mobil paket dogrulaniyor...
call node "kitaplik-araci\mobil-kontrol.js"
if errorlevel 1 goto hata

rem 4) Platform projeleri (android / ios) yoksa olustur
echo.
echo [4/5] Platform projeleri kontrol ediliyor...
if not exist "android" (
  echo      android/ yok, "npx cap add android" calistiriliyor...
  call npx cap add android
  if errorlevel 1 goto hata
)
if not exist "ios" (
  echo      ios/ yok. Not: iOS derlemesi yalnizca macOS + Xcode ile yapilabilir.
  echo      Bu makinede ios/ atlaniyor; macOS'ta "npx cap add ios" calistirin.
)

echo.
echo [5/5] Web varliklari platform projelerine kopyalaniyor (cap sync)...
call npx cap sync
if errorlevel 1 goto hata

echo.
echo ==================================================
echo   HAZIR
echo   Android Studio ile acmak icin : npx cap open android
echo   iOS (yalnizca macOS)         : npx cap open ios
echo   Rehberler: MOBİL UYGULAMALAR\Google Play Store\YUKLEME-REHBERI.md
echo              MOBİL UYGULAMALAR\Apple App Store\YUKLEME-REHBERI.md
echo ==================================================
echo.
pause
exit /b 0

:hata
echo.
echo [HATA] Islem tamamlanamadi. Yukaridaki hata satirlarini kontrol edin.
echo.
pause
exit /b 1
