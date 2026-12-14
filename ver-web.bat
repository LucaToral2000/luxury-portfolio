@echo off
REM Arranca la web en local (http://localhost:3000). Doble clic para usar.
cd /d "%~dp0"
echo Cerrando la version anterior si estaba abierta...
for /f "tokens=5" %%p in ('netstat -ano ^| findstr ":3000" ^| findstr "LISTENING"') do taskkill /PID %%p /F 1>NUL 2>NUL
if exist "app\layout.tsx" call npm run cleanup
REM Espera a que se cierre del todo la version anterior (libera los archivos de .next)
timeout /t 2 1>NUL
echo.
echo Abriendo la web en el navegador en unos segundos. Deja esta ventana abierta mientras la miras.
start "" cmd /c "timeout /t 12 1>NUL & start http://localhost:3000"
call npm run dev
