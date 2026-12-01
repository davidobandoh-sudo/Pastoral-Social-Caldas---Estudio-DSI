@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  ===  Construir la app Caritas Caldas  ===
echo.
set /p NOTA=Escribe en una frase que cambiaste (lo veran en Novedades):
set PY=python
python --version >nul 2>&1 || set PY=py
%PY% fuente\publicar.py "%NOTA%"
if errorlevel 1 (
  echo.
  echo  Algo fallo. Revisa que Python este instalado y lee el mensaje de arriba.
) else (
  echo.
  echo  Abriendo la app en tu navegador para que la revises...
  start "" "index.html"
)
echo.
pause
