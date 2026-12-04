@echo off
setlocal
title Relay X401 ke Production (ZK-PUSH)
chcp 65001 >nul

cd /d "%~dp0"

:: Otomatis minta izin Administrator (dibutuhkan untuk atur IP Ethernet & Firewall)
net session >nul 2>&1
if errorlevel 1 (
    echo Meminta izin Administrator...
    powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)

echo ========================================================
echo       Relay Mesin X401 ke Production (Render)
echo ========================================================
echo.

:: 1. Pastikan Node.js tersedia
where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js tidak ditemukan. Silakan install Node.js terlebih dahulu.
    pause
    exit /b 1
)

:: 2. Cari adaptor Ethernet (termasuk adapter USB-to-LAN) dan pasang IP 172.35.3.55
echo [1/3] Mengatur IP Ethernet ke 172.35.3.55 (mask 255.255.248.0)...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ad = Get-NetAdapter | Where-Object { $_.Name -like '*Ethernet*' -or $_.InterfaceDescription -match 'Ethernet|GbE|USB.*LAN|ASIX|TP-Link' } | Sort-Object @{Expression={if($_.Status -eq 'Up'){0}else{1}}} | Select-Object -First 1; " ^
  "if (-not $ad) { Write-Host '[ERROR] Adaptor Ethernet / USB-to-LAN tidak ditemukan.' -ForegroundColor Red; exit 1 }; " ^
  "$name = $ad.Name; " ^
  "Write-Host ('  Adaptor terdeteksi: ' + $name + ' (' + $ad.Status + ')'); " ^
  "$hasIp = Get-NetIPAddress -InterfaceAlias $name -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { $_.IPAddress -eq '172.35.3.55' }; " ^
  "if (-not $hasIp) { netsh interface ipv4 set address name=\"$name\" static 172.35.3.55 255.255.248.0 | Out-Null; Write-Host '  IP 172.35.3.55 berhasil dipasang.' } else { Write-Host '  IP 172.35.3.55 sudah terpasang.' }"
if errorlevel 1 (
    echo.
    pause
    exit /b 1
)

:: 3. Buka Windows Firewall untuk port 8888 (Profile Any agar tetap lolos meski kabel langsung terbaca Public)
echo [2/3] Memastikan Windows Firewall mengizinkan port 8888...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "if (-not (Get-NetFirewallRule -DisplayName 'Relay X401 (8888)' -ErrorAction SilentlyContinue)) { " ^
  "  New-NetFirewallRule -DisplayName 'Relay X401 (8888)' -Direction Inbound -Protocol TCP -LocalPort 8888 -Action Allow -Profile Any | Out-Null; " ^
  "  Write-Host '  Aturan firewall port 8888 dibuat.' " ^
  "} else { Write-Host '  Aturan firewall port 8888 sudah ada.' }"

:: 4. Cek ping mesin & jalankan relay
echo [3/3] Memulai relay HTTP -^> HTTPS ke production...
ping -n 1 -w 1000 172.35.3.102 | find "TTL=" >nul
if errorlevel 1 (
    echo   [INFO] Mesin X401 ^(172.35.3.102^) belum merespons ping. Pastikan kabel LAN tercolok & mesin menyala.
) else (
    echo   [OK] Mesin X401 ^(172.35.3.102^) terjangkau!
)
echo.

node tools\x401-capture\relay.mjs
if errorlevel 1 (
    echo.
    echo [ERROR] Relay berhenti. Pastikan port 8888 tidak sedang dipakai aplikasi lain ^(mis. Docker / start-dev.bat^).
    pause
)
