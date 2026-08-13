@echo off
title Reset MySQL Root Password - Indonesia Explorer
cls

echo ========================================================
echo   Reset MySQL Root Password ke: 20051025
echo ========================================================
echo.

net session >nul 2>&1
if %errorLevel% == 0 (
    echo [INFO] Menghentikan service MySQL...
    net stop MySQL267 >nul 2>&1

    echo ALTER USER 'root'@'localhost' IDENTIFIED BY '20051025'; > "%TEMP%\reset_mysql.sql"
    echo FLUSH PRIVILEGES; >> "%TEMP%\reset_mysql.sql"

    echo [INFO] Menerapkan password baru ke root MySQL...
    start "" /b "C:\Program Files\MySQL\MySQL Server 26.7\bin\mysqld.exe" --defaults-file="C:\ProgramData\MySQL\MySQL Server 26.7\my.ini" --init-file="%TEMP%\reset_mysql.sql"
    
    timeout /t 5 /nobreak >nul
    taskkill /F /IM mysqld.exe >nul 2>&1

    echo [INFO] Menyalakan kembali service MySQL...
    net start MySQL267

    if exist "%TEMP%\reset_mysql.sql" del "%TEMP%\reset_mysql.sql"

    echo.
    echo ========================================================
    echo [SUKSES] Password root MySQL berhasil diubah menjadi: 20051025
    echo ========================================================
    pause
) else (
    echo Meminta hak Administrator...
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
)
