@echo off
echo ========================================
echo 탐색 알고리즘 교육 프로그램 배포 스크립트
echo ========================================
echo.

echo [1/5] Git 저장소 초기화...
git init
if errorlevel 1 (
    echo Git 초기화 실패!
    pause
    exit /b 1
)

echo [2/5] 파일 추가...
git add .
if errorlevel 1 (
    echo 파일 추가 실패!
    pause
    exit /b 1
)

echo [3/5] 커밋 생성...
git commit -m "Initial commit: 탐색 알고리즘 교육 프로그램"
if errorlevel 1 (
    echo 커밋 생성 실패!
    pause
    exit /b 1
)

echo [4/5] 메인 브랜치로 변경...
git branch -M main
if errorlevel 1 (
    echo 브랜치 변경 실패!
    pause
    exit /b 1
)

echo.
echo [5/5] GitHub 저장소 설정이 필요합니다.
echo.
echo 다음 단계를 수행하세요:
echo 1. GitHub에서 새 저장소를 생성하세요 (예: search-algorithm-edu)
echo 2. 아래 명령어를 실행하세요 (YOUR_USERNAME을 본인의 GitHub 사용자명으로 변경):
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/search-algorithm-edu.git
echo    git push -u origin main
echo.
echo 3. GitHub 저장소의 Settings ^> Pages에서:
echo    - Source를 "GitHub Actions"로 선택
echo    - 자동으로 배포가 시작됩니다
echo.
echo 배포 완료 후 다음 주소에서 확인할 수 있습니다:
echo https://YOUR_USERNAME.github.io/search-algorithm-edu/
echo.

pause
