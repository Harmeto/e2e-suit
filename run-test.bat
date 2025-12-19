:: run-tests.bat
@echo off
echo ===============================
echo Ejecutando pruebas E2E
echo ===============================

npm install
npx playwright install
npm run test

echo ===============================
echo Pruebas finalizadas
echo Reporte disponible en:
echo playwright-report/index.html
pause
