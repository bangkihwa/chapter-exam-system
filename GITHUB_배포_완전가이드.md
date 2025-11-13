# GitHub 푸시 및 배포 완전 가이드

## 📋 목차

1. [GitHub 저장소 생성](#1-github-저장소-생성)
2. [로컬에서 GitHub에 푸시](#2-로컬에서-github에-푸시)
3. [Railway로 배포](#3-railway로-배포)
4. [데이터베이스 설정](#4-데이터베이스-설정)
5. [환경 변수 설정](#5-환경-변수-설정)
6. [배포 확인 및 초기화](#6-배포-확인-및-초기화)

---

## 1. GitHub 저장소 생성

### 1-1. GitHub 접속 및 로그인

1. 브라우저에서 [https://github.com](https://github.com) 접속
2. GitHub 계정으로 로그인 (없으면 회원가입)

### 1-2. 새 저장소 만들기

1. 우측 상단의 **"+"** 버튼 클릭
2. **"New repository"** 선택

### 1-3. 저장소 정보 입력

**Repository name** (저장소 이름):
- 예: `chapter-exam-system` 또는 `목동에이원과학학원-평가시스템`
- 영문, 숫자, 하이픈(-)만 사용 가능

**Description** (설명, 선택사항):
- 예: "목동에이원과학학원 화학 프리미엄 교재 기반 OMR 평가 시스템"

**Public / Private 선택:**
- **Public**: 누구나 볼 수 있음 (무료)
- **Private**: 본인만 볼 수 있음 (GitHub Pro 필요, 또는 무료 플랜에서 제한적)

**Initialize this repository with:**
- ❌ **체크하지 마세요!** (이미 로컬에 코드가 있으므로)
- Add a README file: 체크 안 함
- Add .gitignore: 체크 안 함
- Choose a license: None

### 1-4. 저장소 생성

1. **"Create repository"** 버튼 클릭
2. 생성된 페이지에서 **HTTPS URL 복사**
   - 예: `https://github.com/your-username/chapter-exam-system.git`
   - 또는 SSH: `git@github.com:your-username/chapter-exam-system.git`

---

## 2. 로컬에서 GitHub에 푸시

### 2-1. PowerShell에서 실행

**방법 A: HTTPS (권장, 간단함)**

```powershell
# 1. GitHub remote 추가 (복사한 URL 사용)
git remote add origin https://github.com/your-username/chapter-exam-system.git

# 2. 브랜치를 main으로 설정
git branch -M main

# 3. GitHub에 푸시
git push -u origin main
```

**인증 요청 시:**
- GitHub 사용자 이름 입력
- 비밀번호 대신 **Personal Access Token** 입력 필요
  - 생성 방법: GitHub > Settings > Developer settings > Personal access tokens > Tokens (classic) > Generate new token
  - 권한: `repo` 체크

**방법 B: SSH (더 안전함, 한 번만 설정)**

```powershell
# 1. SSH 키 생성 (이미 있으면 생략)
ssh-keygen -t ed25519 -C "your-email@example.com"

# 2. SSH 키를 GitHub에 등록
# 생성된 키 내용 복사: cat ~/.ssh/id_ed25519.pub
# GitHub > Settings > SSH and GPG keys > New SSH key

# 3. GitHub remote 추가
git remote add origin git@github.com:your-username/chapter-exam-system.git

# 4. 브랜치를 main으로 설정
git branch -M main

# 5. GitHub에 푸시
git push -u origin main
```

### 2-2. 푸시 확인

1. GitHub 웹사이트에서 저장소 페이지 새로고침
2. 파일들이 업로드되었는지 확인
3. `README.md`, `package.json` 등이 보이면 성공!

---

## 3. Railway로 배포

### 3-1. Railway 가입

1. [https://railway.app](https://railway.app) 접속
2. **"Start a New Project"** 클릭
3. **"Login with GitHub"** 선택
4. GitHub 계정으로 로그인 및 권한 승인

### 3-2. 프로젝트 생성

1. **"New Project"** 클릭
2. **"Deploy from GitHub repo"** 선택
3. 방금 만든 GitHub 저장소 선택
4. **"Deploy Now"** 클릭

### 3-3. 배포 진행 확인

1. Railway 대시보드에서 배포 진행 상황 확인
2. 빌드 로그 확인: "Deployments" 탭 > "View Logs"
3. 빌드가 완료될 때까지 대기 (약 2-5분)

---

## 4. 데이터베이스 설정

### 4-1. PostgreSQL 데이터베이스 추가

1. Railway 대시보드에서 프로젝트 페이지로 이동
2. **"New"** 버튼 클릭
3. **"Database"** 선택
4. **"Add PostgreSQL"** 클릭
5. 데이터베이스 생성 완료까지 대기 (약 1-2분)

### 4-2. 데이터베이스 URL 확인

1. 생성된 PostgreSQL 서비스를 클릭
2. **"Variables"** 탭 클릭
3. **`DATABASE_URL`** 변수 값 복사
   - 예: `postgresql://postgres:password@containers-us-west-xxx.railway.app:5432/railway`

---

## 5. 환경 변수 설정

### 5-1. 메인 서비스 환경 변수 설정

1. Railway 대시보드에서 **메인 서비스** (웹 서비스) 클릭
2. **"Variables"** 탭 클릭
3. **"New Variable"** 버튼 클릭

### 5-2. 필수 환경 변수 추가

다음 변수들을 하나씩 추가:

**1. DATABASE_URL**
- **Name**: `DATABASE_URL`
- **Value**: PostgreSQL 서비스의 Variables 탭에서 복사한 `DATABASE_URL` 값
- **Add** 클릭

**2. NODE_ENV**
- **Name**: `NODE_ENV`
- **Value**: `production`
- **Add** 클릭

**3. PORT (선택사항)**
- Railway가 자동으로 설정하지만, 명시적으로 설정하려면:
- **Name**: `PORT`
- **Value**: `5000`
- **Add** 클릭

### 5-3. Google Sheets 연동 (선택사항)

**4. GOOGLE_SERVICE_ACCOUNT_PATH**
- **Name**: `GOOGLE_SERVICE_ACCOUNT_PATH`
- **Value**: `/app/service-account-key.json` (또는 업로드한 파일 경로)
- **Add** 클릭

**5. GOOGLE_SPREADSHEET_ID**
- **Name**: `GOOGLE_SPREADSHEET_ID`
- **Value**: Google Sheets ID (예: `1Mi70D_RLWqSCqmlCl2t_yUfdiByF1ExXkLrn7SQcv7k`)
- **Add** 클릭

### 5-4. Service Account 파일 업로드 (Google Sheets 연동 시)

**방법 1: Railway Files 사용**

1. Railway 프로젝트 > **"Settings"** 탭
2. **"Files"** 섹션 찾기
3. **"Upload File"** 클릭
4. Service Account JSON 파일 선택
5. 파일 경로 확인 (예: `/app/service-account-key.json`)
6. `GOOGLE_SERVICE_ACCOUNT_PATH` 환경 변수에 경로 설정

**방법 2: 환경 변수로 직접 설정 (비권장)**

- JSON 파일 내용을 Base64로 인코딩하거나
- 각 필드를 개별 환경 변수로 설정

---

## 6. 배포 확인 및 초기화

### 6-1. 배포 URL 확인

1. Railway 대시보드에서 메인 서비스 클릭
2. **"Settings"** 탭
3. **"Domains"** 섹션에서 URL 확인
   - 예: `https://chapter-exam-system-production.up.railway.app`
   - 또는 커스텀 도메인 설정 가능

### 6-2. 서버 상태 확인

1. 배포 URL로 접속 (예: `https://your-app.railway.app`)
2. 페이지가 로드되면 성공!
3. 오류가 나면 Railway 로그 확인: **"Deployments"** > **"View Logs"**

### 6-3. 데이터베이스 스키마 생성

**방법 1: Railway CLI 사용 (권장)**

```bash
# Railway CLI 설치
npm install -g @railway/cli

# Railway 로그인
railway login

# 프로젝트 연결
railway link

# 데이터베이스 스키마 생성
railway run npm run db:push
```

**방법 2: 관리자 페이지에서 초기화**

1. 배포된 URL로 접속: `https://your-app.railway.app/admin`
2. 관리자 비밀번호 입력: `3721`
3. **"문제 데이터 초기화"** 버튼 클릭
4. 성공 메시지 확인

### 6-4. 문제 데이터 초기화

**방법 1: API 호출**

```bash
# 브라우저에서 또는 curl로
curl -X POST https://your-app.railway.app/api/init-data
```

**방법 2: 관리자 페이지**

1. `https://your-app.railway.app/admin` 접속
2. 관리자 비밀번호: `3721`
3. **"문제 데이터 초기화"** 버튼 클릭

### 6-5. Google Sheets 학생 정보 동기화

1. 관리자 페이지 접속
2. **"학생 동기화"** 버튼 클릭
3. Google Sheets에서 학생 정보를 읽어와 데이터베이스에 저장

---

## 🔍 문제 해결

### 배포 실패

**증상**: Railway에서 빌드 실패

**해결 방법:**
1. Railway 대시보드 > **"Deployments"** > **"View Logs"** 확인
2. 오류 메시지 확인
3. 일반적인 원인:
   - `package.json`의 `build` 스크립트 오류
   - Node.js 버전 문제
   - 의존성 설치 실패

**해결:**
- Railway는 기본적으로 Node.js 18 사용
- `package.json`에 `engines` 필드 추가:
  ```json
  "engines": {
    "node": ">=18.0.0"
  }
  ```

### 데이터베이스 연결 오류

**증상**: `DATABASE_URL must be set` 오류

**해결 방법:**
1. Railway에서 PostgreSQL 서비스가 생성되었는지 확인
2. `DATABASE_URL` 환경 변수가 올바르게 설정되었는지 확인
3. PostgreSQL 서비스의 Variables에서 `DATABASE_URL` 복사
4. 메인 서비스의 Variables에 동일한 값 설정

### Google Sheets 연동 오류

**증상**: "Google Sheets 인증 실패" 오류

**해결 방법:**
1. Service Account 파일이 올바르게 업로드되었는지 확인
2. `GOOGLE_SERVICE_ACCOUNT_PATH` 환경 변수 확인
3. Google Sheets에 Service Account 이메일 공유 확인
4. Google Sheets API 활성화 확인

### 포트 오류

**증상**: 서버가 시작되지 않음

**해결 방법:**
- Railway는 자동으로 `PORT` 환경 변수를 설정
- 코드에서 `process.env.PORT`를 사용하는지 확인
- `server/index.ts`에서 포트 설정 확인

---

## 📝 체크리스트

배포 전 확인사항:

- [ ] `.gitignore`에 민감한 파일 제외됨 (database.sqlite, *.json 등)
- [ ] GitHub에 코드 푸시 완료
- [ ] Railway 프로젝트 생성 완료
- [ ] PostgreSQL 데이터베이스 추가 완료
- [ ] 환경 변수 설정 완료 (DATABASE_URL, NODE_ENV 등)
- [ ] 배포 성공 확인
- [ ] 데이터베이스 스키마 생성 완료
- [ ] 문제 데이터 초기화 완료
- [ ] 학생 정보 동기화 완료 (Google Sheets 연동 시)

---

## 💡 추가 팁

### 커스텀 도메인 설정

1. Railway 프로젝트 > **"Settings"** > **"Domains"**
2. **"Custom Domain"** 클릭
3. 도메인 입력 (예: `exam.yourschool.com`)
4. DNS 설정 안내에 따라 CNAME 레코드 추가

### 자동 배포 설정

- Railway는 기본적으로 GitHub에 푸시할 때마다 자동 배포
- 특정 브랜치만 배포하려면: **"Settings"** > **"Source"** > 브랜치 선택

### 로그 확인

- Railway 대시보드 > **"Deployments"** > **"View Logs"**
- 실시간 로그 확인 가능
- 오류 발생 시 로그에서 원인 파악

### 환경 변수 관리

- 민감한 정보는 Railway의 Variables에 저장
- 팀원과 공유하려면 Railway 프로젝트에 추가
- 프로덕션과 개발 환경 분리 가능

---

## 🎉 완료!

배포가 완료되면:
- 학생 페이지: `https://your-app.railway.app`
- 관리자 페이지: `https://your-app.railway.app/admin`

축하합니다! 🎊

