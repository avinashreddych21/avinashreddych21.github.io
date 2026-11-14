@echo off
echo ==============================================
echo   Deploying Portfolio to avinashreddych21/portfolio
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
    echo   Once DNS propagates, your site will be live:
    echo   https://avinash.live
    echo ==============================================
) else (
    echo ==============================================
    echo   If push failed because the repo does not exist:
    echo   1. Visit https://github.com/new
    echo   2. Name it "portfolio" and click "Create repository"
    echo   3. Run this script again!
    echo ==============================================
)
pause
