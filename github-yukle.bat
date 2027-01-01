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

echo [1/5] Site yeniden uretiliyor...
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
echo [2/5] Otomatik denetim calistiriliyor...
where node >nul 2>&1
if not errorlevel 1 (
  if exist "kitaplik-araci\denetim.js" (
    node "kitaplik-araci\denetim.js"
    if errorlevel 1 (
      echo [HATA] Denetim basarisiz; push iptal edildi. Ayrinti icin: denetim.bat
      pause
      exit /b 1
    )
  )
) else (
  echo [BILGI] Node.js yok, denetim atlandi.
)

echo.
echo [3/5] UYGULAMA_GELISTIRICI.html takip kontrolu ve ekleme...
git ls-files --error-unmatch "UYGULAMA_GELISTIRICI.html" >nul 2>&1
if not errorlevel 1 git rm --cached "UYGULAMA_GELISTIRICI.html" >nul 2>&1
git add -A
if errorlevel 1 goto hata

git diff --cached --quiet
if errorlevel 1 (
  echo [4/5] Commit: %MESAJ%
  git commit -m "%MESAJ%"
  if errorlevel 1 goto hata
) else (
  echo [4/5] Commit edilecek degisiklik yok.
)

echo.
echo [5/5] GitHub'a gonderiliyor...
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
