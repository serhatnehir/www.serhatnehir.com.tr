@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

title Serhat Nehir - Siteyi Baslat
echo ============================================
echo   Serhat Nehir - Yerel Onizleme
echo ============================================
echo.

rem ---------------------------------------------------------------
rem 1) Node.js kurulu mu? (kitap uretimi icin)
rem ---------------------------------------------------------------
where node >nul 2>&1
if errorlevel 1 (
  echo [BILGI] Node.js bulunamadi. Kitaplik uretimi atlanacak.
  set "NODE_VAR=0"
) else (
  set "NODE_VAR=1"
)

rem ---------------------------------------------------------------
rem 2) node_modules gerekmiyor (statik site); yalnizca varsa kurulur
rem ---------------------------------------------------------------
if exist "package.json" (
  if not exist "node_modules" (
    echo [1/4] node_modules bulunamadi, npm install calistiriliyor...
    call npm install
    if errorlevel 1 (
      echo [HATA] npm install basarisiz oldu.
      pause
      exit /b 1
    )
  ) else (
    echo [1/4] node_modules mevcut, kurulum atlandi.
  )
) else (
  echo [1/4] package.json yok - statik site, kurulum gerekmiyor.
)

rem ---------------------------------------------------------------
rem 3) .env dogrulama (.env yoksa .env.example'dan olusturulur)
rem ---------------------------------------------------------------
echo [2/4] .env kontrol ediliyor...
if not exist ".env" (
  if exist ".env.example" (
    copy /y ".env.example" ".env" >nul
    echo      .env bulunamadi, .env.example'dan olusturuldu.
  ) else (
    echo      [UYARI] .env ve .env.example yok. Statik site icin zorunlu degil.
  )
) else (
  echo      .env mevcut.
)

rem ---------------------------------------------------------------
rem 4) Kitaplik uretimi (varsa)
rem ---------------------------------------------------------------
echo [3/4] Kitaplik icerigi uretiliyor...
if "%NODE_VAR%"=="1" (
  if exist "kitaplik-araci\uret.js" (
    call node "kitaplik-araci\uret.js"
    if errorlevel 1 (
      echo      [UYARI] Uretim tamamlanamadi; mevcut dosyalarla devam ediliyor.
    ) else (
      echo      Uretim tamamlandi.
    )
  ) else (
    echo      kitaplik-araci\uret.js bulunamadi, atlandi.
  )
) else (
  echo      Node.js olmadigi icin uretim atlandi.
)

rem ---------------------------------------------------------------
rem 5) Yerel sunucu + tarayici (gizli pencerede)
rem ---------------------------------------------------------------
echo [4/4] Yerel sunucu baslatiliyor (http://127.0.0.1:8787)...
set "PORT=8787"

where python >nul 2>&1
if errorlevel 1 (
  echo [HATA] Python bulunamadi. Yerel sunucu icin Python 3 gerekir.
  echo        Alternatif: index.html dosyasini dogrudan tarayicida acin.
  pause
  exit /b 1
)

rem Sunucuyu gizli pencerede baslat (CMD penceresi acilmaz).
powershell -NoProfile -WindowStyle Hidden -Command ^
  "Start-Process -FilePath 'python' -ArgumentList '-m','http.server','%PORT%','--bind','127.0.0.1' -WorkingDirectory '%CD%' -WindowStyle Hidden"

rem Sunucunun ayaga kalkmasini bekle
timeout /t 2 /nobreak >nul

start "" "http://127.0.0.1:%PORT%/index.html"

echo.
echo Site acildi: http://127.0.0.1:%PORT%/index.html
echo Sunucuyu kapatmak icin gorev yoneticisinden python.exe surecini durdurun
echo veya bu klasordeki "durdur.bat" dosyasini calistirin.
echo.
pause
exit /b 0
