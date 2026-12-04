@echo off
setlocal
cd /d "%~dp0"
py -3 -c "import sys" >nul 2>nul
if not errorlevel 1 goto :py
python -c "import sys; sys.exit(sys.version_info.major != 3)" >nul 2>nul
if not errorlevel 1 goto :python
echo Python 3 nao encontrado. Abrindo o menu local em tela cheia...
call "%~dp0Iniciar WePlay sem Python.bat"
exit /b %errorlevel%
:py
py -3 "Iniciar WePlay.py"
if errorlevel 1 pause
exit /b
:python
python "Iniciar WePlay.py"
if errorlevel 1 pause
exit /b
