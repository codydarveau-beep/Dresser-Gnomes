@echo off
setlocal
cd /d "%~dp0"
call gradlew.bat --no-daemon assembleRelease
if errorlevel 1 (
  echo.
  echo Build failed. Open this folder in Android Studio and let Gradle sync first.
  pause
  exit /b 1
)
echo.
echo APK ready: app\build\outputs\apk\release\app-release.apk
explorer "app\build\outputs\apk\release"
pause
