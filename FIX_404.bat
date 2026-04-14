@echo off
echo ========================================
echo GitHub Pages 404 오류 수정
echo ========================================
echo.

echo [1/4] .nojekyll 파일 생성...
if not exist "public" mkdir public
type nul > public\.nojekyll

echo [2/4] 변경사항 커밋...
git add .
git commit -m "Fix: Add .nojekyll for GitHub Pages"

echo [3/4] GitHub에 푸시...
git push origin main

echo [4/4] 완료!
echo.
echo ========================================
echo 수정 완료!
echo ========================================
echo.
echo 다음 단계:
echo 1. GitHub Actions가 다시 빌드하기를 기다립니다 (2-3분)
echo 2. https://github.com/tlsdydwns20513/search-algorithm-edu/actions 에서 확인
echo 3. 완료 후 https://tlsdydwns20513.github.io/search-algorithm-edu/ 접속
echo.
echo GitHub Actions 페이지를 여시겠습니까? (Y/N)
set /p OPEN_ACTIONS=

if /i "%OPEN_ACTIONS%"=="Y" (
    start https://github.com/tlsdydwns20513/search-algorithm-edu/actions
)

echo.
pause
