@echo off
chcp 65001 >nul
title رفع متجر CoffeeZone على GitHub
echo ======================================================
echo       رفع متجر CoffeeZone إلى GitHub (moelsmary/CoffeeZone)
echo ======================================================
echo.

set GIT_PATH=C:\Users\Genius\.gemini\antigravity\scratch\git\cmd\git.exe
set REPO_URL=https://github.com/moelsmary/CoffeeZone.git

echo [1/3] جاري التحقق من إعدادات المستودع...
"%GIT_PATH%" remote remove origin 2>nul
"%GIT_PATH%" remote add origin %REPO_URL%
"%GIT_PATH%" branch -M main

echo.
echo [2/3] جاري رفع الأكواد إلى GitHub...
echo (إذا ظهرت نافذة تسجيل الدخول اضغط Sign in with browser)
echo.
"%GIT_PATH%" push -u origin main

echo.
echo ======================================================
echo [3/3] تم الرفع بنجاح إلى مستودعك!
echo يمكنك الآن الدخول على Vercel والضغط على Deploy.
echo ======================================================
echo.
pause
