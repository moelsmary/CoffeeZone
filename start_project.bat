@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"
title تشغيل منصة موسوعة القهوة (CoffeeHub)
color 06
echo ====================================================
echo         جاري تشغيل مشروع موسوعة القهوة (CoffeeHub)
echo ====================================================
echo.
cd /d "%~dp0"
echo الموقع يعمل على: http://localhost:3000
echo.
start http://localhost:3000
npm run dev
pause
