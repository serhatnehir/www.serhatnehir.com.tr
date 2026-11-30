@echo off
chcp 65001 >nul
setlocal EnableExtensions
cd /d "%~dp0"

echo ============================================
echo   Serhat Nehir - GitHub'a Yukle
echo ============================================
echo.

where git >nul 2>&1
if errorlevel 1 (
  echo [HATA] Git bulunamadi. https://git-scm.com/downloads
  pause
  exit /b 1
)

set "MESAJ=%~1"
if not defined MESAJ (
  for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH-mm"') do set "DAMGA=%%i"
)
if not defined MESAJ set "MESAJ=Site guncellendi %DAMGA%"

echo [1/4] Site yeniden uretiliyor...
where node >nul 2>&1
if not errorlevel 1 (
  if exist "kitaplik-araci\uret.js" (
    node "kitaplik-araci\uret.js"
    if errorlevel 1 echo [UYARI] Uretim tamamlanamadi; mevcut dosyalarla devam ediliyor.
  )
) else (
  echo [BILGI] Node.js bulunamadi; uretim atlandi.
)

echo.
echo [2/4] Degisiklikler ekleniyor...
git add -A
if errorlevel 1 goto hata

git diff --cached --quiet
if errorlevel 1 (
  echo [3/4] Commit: %MESAJ%
  git commit -m "%MESAJ%"
  if errorlevel 1 goto hata
) else (
  echo [3/4] Commit edilecek degisiklik yok.
)

echo.
echo [4/4] GitHub'a gonderiliyor...
git pull --rebase --autostash origin main
if errorlevel 1 goto hata

git push origin main
if errorlevel 1 goto hata

echo.
echo Basarili: https://github.com/serhatnehir/www.serhatnehir.com.tr
echo.
pause
exit /b 0

:hata
echo.
echo [HATA] Islem tamamlanamadi. Yukaridaki mesaji kontrol edin.
pause
exit /b 1
