# GitHub에 올리고 배포하기

## 1단계: GitHub 저장소 생성

1. [GitHub](https://github.com)에 로그인
2. 우측 상단 "+" 버튼 > "New repository" 클릭
3. 저장소 이름 입력 (예: `chapter-exam-system`)
4. Public 또는 Private 선택
5. "Create repository" 클릭
6. 생성된 저장소의 URL 복사 (예: `https://github.com/username/chapter-exam-system.git`)

## 2단계: GitHub에 푸시

PowerShell에서 다음 명령어 실행:

```powershell
# GitHub remote 추가 (위에서 복사한 URL 사용)
git remote add origin https://github.com/username/chapter-exam-system.git

# 또는 SSH 사용
git remote add origin git@github.com:username/chapter-exam-system.git

# 메인 브랜치를 main으로 설정
git branch -M main

# GitHub에 푸시
git push -u origin main
```

## 3단계: Railway로 배포 (권장)

### Railway 설정

1. [Railway](https://railway.app) 접속 및 GitHub로 로그인
2. "New Project" 클릭
3. "Deploy from GitHub repo" 선택
4. 방금 만든 GitHub 저장소 선택
5. "Deploy Now" 클릭

### PostgreSQL 데이터베이스 추가

1. Railway 대시보드에서 "New" > "Database" > "Add PostgreSQL" 클릭
2. 데이터베이스 생성 완료 대기

### 환경 변수 설정

Railway 프로젝트의 "Variables" 탭에서:

1. `DATABASE_URL` - PostgreSQL 연결 문자열 (Railway가 자동 생성)
2. `NODE_ENV=production`
3. `PORT` - Railway가 자동 설정 (보통 5000)

**Google Sheets 연동 (선택사항):**
- `GOOGLE_SERVICE_ACCOUNT_PATH` - Service Account JSON 파일 경로
- `GOOGLE_SPREADSHEET_ID` - Google Sheets ID

### Service Account 파일 업로드

1. Railway 프로젝트 > "Settings" > "Files"
2. Service Account JSON 파일 업로드
3. 파일 경로를 `GOOGLE_SERVICE_ACCOUNT_PATH`에 설정

### 데이터베이스 초기화

배포 완료 후:

1. Railway 대시보드에서 생성된 URL 확인 (예: `https://your-app.railway.app`)
2. 브라우저에서 `https://your-app.railway.app/admin` 접속
3. 관리자 비밀번호 입력: `3721`
4. "문제 데이터 초기화" 버튼 클릭

## 4단계: 도메인 설정 (선택사항)

Railway에서:
1. "Settings" > "Domains"
2. "Generate Domain" 클릭 또는 커스텀 도메인 추가

## 배포 확인

배포가 완료되면:
- 학생 페이지: `https://your-app.railway.app`
- 관리자 페이지: `https://your-app.railway.app/admin`

## 문제 해결

### 빌드 실패
- Railway 로그 확인: "Deployments" > "View Logs"
- `package.json`의 `build` 스크립트 확인

### 데이터베이스 연결 오류
- `DATABASE_URL` 환경 변수 확인
- PostgreSQL이 생성되었는지 확인

### Google Sheets 연동 오류
- Service Account 파일 경로 확인
- Google Sheets에 Service Account 이메일 공유 확인

