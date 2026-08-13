@echo off
title Start MySQL Service - Indonesia Explorer
cls

echo ========================================================
echo   Indonesia Explorer - MySQL Service Starter
echo ========================================================
echo.

:: Check admin permissions
net session >nul 2>&1
if %errorLevel% == 0 (
    echo [INFO] Menjalankan dengan hak Administrator...
    echo [INFO] Mengaktifkan status service MySQL267 ke Automatic...
    sc.exe config MySQL267 start= auto
    
    echo [INFO] Memulai service MySQL267...
    net start MySQL267
    
    echo.
    echo ========================================================
    echo [SUKSES] MySQL Service berhasil dijalankan!
    echo Sekarang Anda bisa menjalankan server dengan: npm run dev:server
    echo ========================================================
    echo.
    pause
) else (
    echo [INFO] Meminta izin Administrator untuk mengaktifkan Service MySQL...
    powershell -Command "Start-Process cmd -ArgumentList '/c echo Mengaktifkan MySQL Service... & sc.exe config MySQL267 start= auto & net start MySQL267 & echo. & echo ======================================================== & echo [SUKSES] MySQL Service berhasil aktif! & echo ======================================================== & pause' -Verb RunAs"
)
