# 빠른 시작 가이드

## 🚀 가장 빠른 방법

### Windows 사용자

1. `start.bat` 파일을 더블클릭하세요
2. 자동으로 의존성이 설치되고 개발 서버가 시작됩니다
3. 브라우저가 자동으로 열립니다

### 수동 실행

```bash
# 1. 의존성 설치 (최초 1회만)
npm install

# 2. 개발 서버 실행
npm run dev
```

## 📦 배포하기

### GitHub Pages로 배포

1. `deploy.bat` 파일을 더블클릭
2. 안내에 따라 GitHub 저장소 설정
3. 코드 푸시 후 자동 배포

또는 수동으로:

```bash
# Git 저장소 초기화
git init
git add .
git commit -m "Initial commit"
git branch -M main

# GitHub 저장소 연결 (YOUR_USERNAME을 본인 계정으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/search-algorithm-edu.git
git push -u origin main
```

그 다음:
1. GitHub 저장소의 **Settings** > **Pages**로 이동
2. Source를 **"GitHub Actions"**로 선택
3. 자동으로 배포가 시작됩니다
4. 완료 후 `https://YOUR_USERNAME.github.io/search-algorithm-edu/` 접속

## 🎓 프로그램 사용법

### 학습 순서

1. **소개** - 프로그램 개요
2. **탐색 공간** - 그래프와 트리 이해
3. **강 건너기 문제** - 기본 문제 체험
4. **깊이 우선 탐색 (DFS)** - 미로 탐색
5. **너비 우선 탐색 (BFS)** - 레벨별 탐색
6. **정보 이용 탐색** - 휴리스틱 개념
7. **언덕 등반 탐색** - 그리디 방법
8. **최상 우선 탐색** - Open/Close 리스트
9. **A* 알고리즘** - 최적 경로 탐색

### 주요 기능

- ✅ **인터랙티브 시각화**: 알고리즘 동작을 단계별로 확인
- ✅ **라이브 코딩**: TypeScript 코드 예제 제공
- ✅ **실습 문제**: 강 건너기 문제 직접 해결
- ✅ **진행 상황 추적**: 완료한 섹션 자동 표시
- ✅ **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원

## 🛠️ 문제 해결

### PowerShell 실행 정책 오류

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### npm 명령어가 인식되지 않음

Node.js를 설치하세요: https://nodejs.org/

### 포트가 이미 사용 중

```bash
npm run dev -- --port 3000
```

## 📚 추가 정보

- 자세한 설치 가이드: `SETUP_GUIDE.md` 참조
- 프로젝트 구조: `README.md` 참조
- 문제 발생 시: GitHub Issues에 문의

## 🎯 학습 목표

이 프로그램을 통해 다음을 학습할 수 있습니다:

1. AI 문제를 탐색 공간으로 표현하는 방법
2. 맹목적 탐색 알고리즘 (DFS, BFS)의 동작 원리
3. 정보 이용 탐색 (휴리스틱)의 개념과 활용
4. 각 알고리즘의 장단점과 적용 사례
5. 실제 문제에 알고리즘을 적용하는 방법

즐거운 학습 되세요! 🎉
