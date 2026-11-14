@echo off
cd /d "%~dp0"
echo Close Antigravity completely before installing.
where py >nul 2>nul
if errorlevel 1 (
  python patch.py install
) else (
  py -3 patch.py install
)
pause
