@echo off
cd /d "%~dp0"
echo Close Antigravity completely before restoring.
where py >nul 2>nul
if errorlevel 1 (
  python patch.py restore
) else (
  py -3 patch.py restore
)
pause
