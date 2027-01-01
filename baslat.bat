@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

title Serhat Nehir - Yerel Onizleme
echo ============================================
echo   Serhat Nehir - Yerel Onizleme
echo ============================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi. https://nodejs.org adresinden LTS surumu kurun.
  pause
  exit /b 1
)
where npm >nul 2>&1
if errorlevel 1 (
  echo [HATA] npm bulunamadi (Node.js kurulumuyla gelir).
  pause
  exit /b 1
)

echo [1/3] node_modules kontrol ediliyor...
if not exist "node_modules" (
  if exist "package-lock.json" (
    echo      package-lock.json bulundu, npm ci calistiriliyor...
    call npm ci
  ) else (
    echo      package-lock.json yok, npm install calistiriliyor...
    call npm install
  )
  if errorlevel 1 (
    echo [UYARI] npm kurulumu tamamlanamadi; statik site yine de calisir (OTA/Capacitor haric).
  )
) else (
  echo      node_modules mevcut, kurulum atlandi.
)

echo [2/3] .env kontrol ediliyor...
if not exist ".env" (
  if exist ".env.example" (
    copy /y ".env.example" ".env" >nul
    echo      .env bulunamadi, .env.example'dan olusturuldu.
  ) else (
    echo      [UYARI] .env ve .env.example yok.
  )
) else (
  echo      .env mevcut.
)

echo [3/3] Yerel gelistirme sunucusu baslatiliyor (http://127.0.0.1:8787)...
echo      Kapatmak icin Ctrl+C veya durdur.bat kullanin.
echo.
call node "kitaplik-araci\dev-sunucu.js" 8787 --acik
if errorlevel 1 (
  echo [HATA] Gelistirme sunucusu baslatilamadi.
  pause
  exit /b 1
)
exit /b 0
