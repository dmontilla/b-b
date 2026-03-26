@echo off
setlocal

set "DEPLOY=deploy"

echo === Cleaning previous deploy folder ===
if exist "%DEPLOY%" rmdir /S /Q "%DEPLOY%"

echo === Copying standalone server ===
xcopy /E /I /Y ".next\standalone" "%DEPLOY%"

echo === Copying static assets into standalone ===
xcopy /E /I /Y ".next\static" "%DEPLOY%\.next\static"

echo === Copying public folder into standalone ===
xcopy /E /I /Y "public" "%DEPLOY%\public"

echo === Validating output ===
if not exist "%DEPLOY%\server.js" (
  echo ERROR: server.js not found. Did you run npm run build?
  pause & exit /b 1
)
if not exist "%DEPLOY%\.next\static" (
  echo ERROR: .next\static missing.
  pause & exit /b 1
)
if not exist "%DEPLOY%\public" (
  echo ERROR: public folder missing.
  pause & exit /b 1
)

echo.
echo === Done. Copy the "%DEPLOY%" folder to the server. ===
pause
