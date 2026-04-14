@echo off
echo ========================================
echo 탐색 알고리즘 교육 프로그램
echo ========================================
echo.

echo 의존성을 확인하는 중...
if not exist "node_modules" (
    echo.
    echo node_modules 폴더가 없습니다. 의존성을 설치합니다...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo 의존성 설치 실패!
        echo Node.js가 설치되어 있는지 확인하세요.
        echo https://nodejs.org/
        echo.
        pause
        exit /b 1
    )
)

echo.
echo 개발 서버를 시작합니다...
echo 브라우저가 자동으로 열립니다.
echo 종료하려면 Ctrl+C를 누르세요.
echo.

call npm run dev

pause
