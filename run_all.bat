@echo off
echo ========================================
echo Iniciando Backend y Frontend
echo ========================================
echo.

REM Iniciar backend en una nueva ventana de PowerShell
start powershell -NoExit -Command "Write-Host 'BACKEND - Puerto 4000' -ForegroundColor Green; cd '%~dp0backend'; npm run dev"

REM Esperar 3 segundos antes de iniciar el frontend
timeout /t 3 /nobreak > nul

REM Iniciar frontend en otra ventana de PowerShell
start powershell -NoExit -Command "Write-Host 'FRONTEND - Puerto 5173' -ForegroundColor Cyan; cd '%~dp0frontend'; npm run dev"

echo.
echo ========================================
echo Backend: http://localhost:4000
echo Frontend: http://localhost:5173
echo API Docs: http://localhost:4000/api/docs
echo ========================================
echo.
echo Presiona cualquier tecla para salir...
pause > nul
