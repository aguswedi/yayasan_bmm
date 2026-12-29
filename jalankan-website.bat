@echo off
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
echo Menjalankan Website Yayasan Bina Madura Mandiri di http://localhost:3000 ...
call npm.cmd run dev
pause
