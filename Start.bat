@echo off
setlocal

cd /d C:\Git\Ejemplos\TestBybsaComAr\TestBybsaComAr || (echo Carpeta no existe & pause & exit /b 1)

echo === Instalar deps limpias ===
npm ci

echo === Build de produccion (standalone) ===
npm run build

echo === Preparar carpeta de deploy ===
rmdir /S /Q "%CD%\deploy_bybsa"
mkdir "%CD%\deploy_bybsa\.next"

echo === Copia base (standalone, static, public) === 
xcopy /E /I /Y ".next\standalone" "deploy_bybsa\.next\standalone"
xcopy /E /I /Y ".next\static"     "deploy_bybsa\.next\static"
xcopy /E /I /Y "public" "deploy_bybsa\public"

rem === FIX: duplicar assets dentro de standalone (lo que el server resuelve por __dirname) ===
mkdir "deploy_bybsa\.next\standalone\.next\static"
xcopy /E /I /Y "deploy_bybsa\.next\static" "deploy_bybsa\.next\standalone\.next\static"

mkdir "deploy_bybsa\.next\standalone\public"
xcopy /E /I /Y "deploy_bybsa\public" "deploy_bybsa\.next\standalone\public"

echo === Validacion minima del paquete === 
if not exist "deploy_bybsa\.next\standalone\server.js" (
  echo ERROR: No se encontro .next\standalone\server.js en deploy_bybsa
  pause & exit /b 1
)
if not exist "deploy_bybsa\.next\standalone\.next\static" (
  echo ERROR: Falta la carpeta .next\standalone\.next\static en deploy_bybsa
  pause & exit /b 1
)

echo === Desplegar a PROD (sin tocar web.config) ===
set "PROD=\\bbcdd0\Sitios\TestBybsaComAr"

rem /MIR espeja; /XF excluye web.config para no borrarlo ni sobrescribirlo
robocopy "deploy_bybsa" "%PROD%" /MIR /XF web.config /R:2 /W:3 /NFL /NDL /NJH /NJS
if errorlevel 16 (echo ERROR FATAL en ROBOCOPY & pause & exit /b 1)
if errorlevel 8  (echo ERROR en ROBOCOPY & pause & exit /b 1)

echo === Verificacion basica en PROD ===
if not exist "%PROD%\.next\standalone\server.js" (
  echo ERROR: Falta server.js en PROD. Revisa permisos/copia.
  pause & exit /b 1
)
if not exist "%PROD%\.next\standalone\.next\static" (
  echo ERROR: Falta .next\standalone\.next\static en PROD (fix no aplicado).
  pause & exit /b 1
)

echo === Listo. Despliegue a %PROD% sin tocar web.config ===
pause
