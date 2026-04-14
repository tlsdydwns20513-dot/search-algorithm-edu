@echo off
setlocal enabledelayedexpansion

echo ========================================
echo 자동 배포 스크립트
echo ========================================
echo.

REM GitHub 사용자명 입력 받기
set /p GITHUB_USER="GitHub 사용자명을 입력하세요: "

if "%GITHUB_USER%"=="" (
    echo 사용자명이 입력되지 않았습니다.
    pause
    exit /b 1
)

echo.
echo GitHub 사용자명: %GITHUB_USER%
echo 저장소 이름: search-algorithm-edu
echo.
echo 계속하려면 아무 키나 누르세요...
pause > nul

REM 브랜치를 main으로 변경
echo.
echo [1/4] 브랜치를 main으로 변경...
git branch -M main

REM GitHub 저장소 생성 (gh CLI 사용 - 없으면 수동으로 생성 필요)
echo.
echo [2/4] GitHub 저장소 확인...
gh repo create search-algorithm-edu --public --source=. --remote=origin --push 2>nul
if errorlevel 1 (
    echo GitHub CLI가 없거나 저장소가 이미 존재합니다.
    echo 수동으로 원격 저장소를 추가합니다...
    git remote add origin https://github.com/%GITHUB_USER%/search-algorithm-edu.git 2>nul
)

REM 코드 푸시
echo.
echo [3/4] 코드를 GitHub에 푸시...
git push -u origin main --force
if errorlevel 1 (
    echo.
    echo 푸시 실패! 다음을 확인하세요:
    echo 1. GitHub 저장소가 생성되어 있는지
    echo 2. Git 인증이 설정되어 있는지
    echo.
    echo 수동으로 다음 명령어를 실행하세요:
    echo git push -u origin main
    echo.
    pause
    exit /b 1
)

echo.
echo [4/4] 배포 완료!
echo.
echo ========================================
echo 배포 성공!
echo ========================================
echo.
echo GitHub 저장소: https://github.com/%GITHUB_USER%/search-algorithm-edu
echo.
echo 다음 단계:
echo 1. GitHub 저장소로 이동: https://github.com/%GITHUB_USER%/search-algorithm-edu
echo 2. Settings ^> Pages로 이동
echo 3. Source를 "GitHub Actions"로 선택
echo 4. 자동 배포가 시작됩니다 (약 2-3분 소요)
echo.
echo 배포 완료 후 다음 주소에서 확인:
echo https://%GITHUB_USER%.github.io/search-algorithm-edu/
echo.
echo 브라우저에서 GitHub 저장소를 여시겠습니까? (Y/N)
set /p OPEN_BROWSER=

if /i "%OPEN_BROWSER%"=="Y" (
    start https://github.com/%GITHUB_USER%/search-algorithm-edu
)

echo.
pause
