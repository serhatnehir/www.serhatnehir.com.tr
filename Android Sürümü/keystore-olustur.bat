@echo off
chcp 65001 >nul
setlocal EnableExtensions
cd /d "%~dp0"

title Serhat Nehir - Android Imza Anahtari Olustur
echo ==================================================
echo   Serhat Nehir - Android Keystore Olusturma
echo   (Anahtar Android Surumu\releases icine kaydedilir;
echo    bu klasor .gitignore disindadir, GitHub'a gitmez.)
echo ==================================================
echo.

where keytool >nul 2>&1
if errorlevel 1 (
  echo [HATA] keytool bulunamadi. JDK 17 kurun ve PATH'e ekleyin.
  pause
  exit /b 1
)

if not exist "releases" mkdir "releases"
set "KS=%~dp0releases\serhatnehir-android.keystore"
set "PROP=%~dp0..\android\keystore.properties"

if exist "%KS%" (
  echo [UYARI] Anahtar zaten var: %KS%
  echo Yeni anahtar olusturmak mevcut imzayi gecersiz kilar. Devam etmek icin E yazin.
  set /p ONAY=Devam? (E/H):
  if /i not "%ONAY%"=="E" (
    echo Iptal edildi.
    pause
    exit /b 0
  )
)

echo.
echo Anahtar bilgileri:
set /p ALIAS=Alias [serhatnehir]:
if not defined ALIAS set "ALIAS=serhatnehir"
set /p SIFRE=Sifre (en az 6 karakter):
if not defined SIFRE (
  echo [HATA] Sifre bos olamaz.
  pause
  exit /b 1
)

echo.
echo Anahtar olusturuluyor: %KS%
keytool -genkeypair -v -keystore "%KS%" -alias "%ALIAS%" -keyalg RSA -keysize 2048 -validity 10000 -storepass "%SIFRE%" -keypass "%SIFRE%" -dname "CN=Serhat Nehir, OU=Serhat Nehir, O=Serhat Nehir, L=Ankara, C=TR"
if errorlevel 1 (
  echo [HATA] keytool basarisiz oldu.
  pause
  exit /b 1
)

if exist "%~dp0..\android" (
  echo.
  echo keystore.properties dosyasi yaziliyor: %PROP%
  (
    echo storeFile=%KS:\=/%
    echo storePassword=%SIFRE%
    echo keyAlias=%ALIAS%
    echo keyPassword=%SIFRE%
  ) > "%PROP%"
  echo [OK] android\keystore.properties olusturuldu (gitignore disinda).
) else (
  echo.
  echo [BILGI] android/ klasoru henuz yok. Once "npx cap add android" calistirin,
  echo ardindan bu betigi tekrar calistirarak keystore.properties olusturun veya elle yazin:
  echo   storeFile=%KS:\=/%
  echo   storePassword=***
  echo   keyAlias=%ALIAS%
  echo   keyPassword=***
)

echo.
echo ==================================================
echo   TAMAM
echo   Anahtar: %KS%
echo   Bu dosyayi ve sifreyi guvenli bir yedekte saklayin.
echo ==================================================
pause
exit /b 0
