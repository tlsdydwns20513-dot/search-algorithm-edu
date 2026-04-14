@echo off
echo ========================================
echo 탐색 알고리즘 교육 프로그램 - 즉시 배포
echo ========================================
echo.

echo 이 스크립트는 다음을 수행합니다:
echo 1. GitHub 저장소 생성 페이지를 엽니다
echo 2. 코드를 푸시합니다
echo 3. GitHub Pages 설정 페이지를 엽니다
echo.
pause

echo.
echo [1/3] GitHub 저장소 생성 페이지를 여는 중...
echo.
echo 다음 정보로 저장소를 생성하세요:
echo - Repository name: search-algorithm-edu
echo - Public 선택
echo - README, .gitignore, license 추가하지 않음
echo.
start https://github.com/new

echo.
echo 저장소를 생성했으면 아무 키나 누르세요...
pause > nul

echo.
echo [2/3] 코드를 GitHub에 푸시하는 중...
git push -u origin main
if errorlevel 1 (
    echo.
    echo 푸시 실패! 다음을 확인하세요:
    echo 1. GitHub 저장소가 생성되었는지
    echo 2. 저장소 이름이 "search-algorithm-edu"인지
    echo 3. Git 인증이 설정되어 있는지
    echo.
    echo 수동으로 푸시하려면:
    echo git push -u origin main
    echo.
    pause
    exit /b 1
)

echo.
echo [3/3] GitHub Pages 설정 페이지를 여는 중...
echo.
echo 다음 설정을 적용하세요:
echo 1. Settings ^> Pages로 이동
echo 2. Source를 "GitHub Actions"로 선택
echo 3. 저장 (자동으로 배포 시작)
echo.
start https://github.com/tlsdydwns20513/search-algorithm-edu/settings/pages

echo.
echo ========================================
echo 배포 진행 중!
echo ========================================
echo.
echo Actions 탭에서 배포 진행 상황을 확인하세요:
echo https://github.com/tlsdydwns20513/search-algorithm-edu/actions
echo.
echo 배포 완료 후 (약 2-3분) 다음 주소에서 확인:
echo https://tlsdydwns20513.github.io/search-algorithm-edu/
echo.
echo 배포 상황을 확인하시겠습니까? (Y/N)
set /p OPEN_ACTIONS=

if /i "%OPEN_ACTIONS%"=="Y" (
    start https://github.com/tlsdydwns20513/search-algorithm-edu/actions
)

echo.
echo 완료!
pause
