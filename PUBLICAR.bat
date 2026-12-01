@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  ===  Publicar la app Caritas Caldas  ===
echo  (Primero usa CONSTRUIR.bat y revisa que todo se vea bien.)
echo.
set /p NOTA=Nota corta para el historial:
git pull --ff-only
git add -A
git commit -m "%NOTA%"
git push
if errorlevel 1 (
  echo.
  echo  No se pudo publicar. Abre GitHub Desktop: alli veras que paso.
) else (
  echo.
  echo  Publicado. En uno o dos minutos la app se actualiza en todos los celulares.
)
echo.
pause
