@echo off
chcp 65001 >nul
setlocal EnableExtensions
cd /d "%~dp0"

title Serhat Nehir - Site ve Mobil Paket Denetimi
echo ==================================================
echo   Serhat Nehir - Otomatik Denetim
echo   (harici kaynak, baglanti, gizli bilgi, PWA, mobil)
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi. https://nodejs.org adresinden LTS surumu kurun.
  pause
  exit /b 1
)

echo [1/3] JS sozdizimi kontrol ediliyor...
node --check sw.js || goto hata
node --check js\script.js || goto hata
echo      OK

echo [2/3] Site denetimi calistiriliyor...
node "kitaplik-araci\denetim.js" --rapor
if errorlevel 1 goto hata

echo.
echo [3/3] Mobil paket hazirlanip dogrulaniyor (www/)...
node "kitaplik-araci\mobil-kopyala.js" || goto hata
node "kitaplik-araci\mobil-kontrol.js" || goto hata

echo.
echo ==================================================
echo   DENETIM BASARILI
echo   Ayrintili rapor: kitaplik-araci\denetim-raporu.txt
echo ==================================================
echo.
pause
exit /b 0

:hata
echo.
echo [HATA] Denetim basarisiz oldu. Yukaridaki hata satirlarini kontrol edin.
echo.
pause
exit /b 1
