@echo off
chcp 65001 >nul
echo Yerel onizleme sunuculari (python http.server) durduruluyor...
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='python.exe'\" | Where-Object { $_.CommandLine -like '*http.server*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"
echo Bitti.
timeout /t 2 >nul
