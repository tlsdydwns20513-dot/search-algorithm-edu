# 설치 및 실행 가이드

## 방법 1: 로컬 개발 서버 실행

### 필수 요구사항
- Node.js 18 이상
- npm 또는 yarn

### 단계

1. **의존성 설치**
   ```bash
   npm install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   ```

3. **브라우저에서 열기**
   - 자동으로 브라우저가 열립니다
   - 또는 http://localhost:5173 접속

## 방법 2: GitHub Pages 배포

### 단계

1. **GitHub 저장소 생성**
   - GitHub에 로그인
   - 새 저장소 생성 (예: `search-algorithm-edu`)
   - Public으로 설정

2. **코드 푸시**
   
   PowerShell 실행 정책 문제가 있는 경우:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

   그 다음:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/search-algorithm-edu.git
   git push -u origin main
   ```

3. **GitHub Pages 설정**
   - 저장소의 Settings > Pages로 이동
   - Source를 "GitHub Actions"로 선택
   - 자동으로 배포가 시작됩니다

4. **배포 확인**
   - Actions 탭에서 배포 진행 상황 확인
   - 완료 후 `https://YOUR_USERNAME.github.io/search-algorithm-edu/` 접속

## 방법 3: 빌드 후 정적 파일 서빙

1. **빌드**
   ```bash
   npm run build
   ```

2. **빌드 결과 확인**
   ```bash
   npm run preview
   ```

3. **dist 폴더 배포**
   - `dist` 폴더의 내용을 웹 서버에 업로드
   - 또는 Netlify, Vercel 등의 서비스 이용

## 문제 해결

### PowerShell 실행 정책 오류
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### npm 명령어 실행 안 됨
- Node.js가 설치되어 있는지 확인
- 환경 변수 PATH에 Node.js가 포함되어 있는지 확인

### 포트 충돌
```bash
npm run dev -- --port 3000
```

## 추가 정보

- 개발 서버는 핫 리로드를 지원합니다
- 코드 수정 시 자동으로 브라우저가 새로고침됩니다
- TypeScript 타입 체크는 빌드 시 자동으로 수행됩니다
