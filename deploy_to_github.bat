@echo off
echo ==============================================
echo   Deploying Portfolio to avinashreddych21.github.io
echo ==============================================
git status
echo.
echo Adding any recent changes...
git add .
git commit -m "update: portfolio updates" --allow-empty
echo.
echo Pushing to GitHub (main branch)...
git push -u origin main
echo.
if %ERRORLEVEL% EQU 0 (
    echo ==============================================
    echo   SUCCESS! Pushed to GitHub.
    echo   Your site is live at:
    echo   https://avinashreddych21.github.io
    echo ==============================================
) else (
    echo ==============================================
    echo   Push failed. Please check your internet connection
    echo   or GitHub credentials.
    echo ==============================================
)
pause
