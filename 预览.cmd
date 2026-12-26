@echo off
cd /d "%~dp0"
set "TEMP=%CD%\.cache"
set "TMP=%TEMP%"
if not exist ".cache" mkdir ".cache"
call npm.cmd run build
if errorlevel 1 goto fail
call npm.cmd run preview -- --open
if not errorlevel 1 exit /b 0
:fail
pause