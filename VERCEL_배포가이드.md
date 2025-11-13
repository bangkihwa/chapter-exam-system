# 🚀 Vercel 배포 가이드

Vercel은 무료 플랜을 제공하며, Express 서버를 서버리스 함수로 배포할 수 있습니다.

## 📋 사전 준비

1. **Vercel 계정 생성**
   - https://vercel.com 접속
   - GitHub 계정으로 로그인

2. **PostgreSQL 데이터베이스 준비**
   - Vercel Postgres 사용 (권장) 또는
   - 외부 PostgreSQL 서비스 사용 (Neon, Supabase 등)

## 🚀 배포 단계

### 1단계: Vercel 프로젝트 생성

1. https://vercel.com/new 접속
2. **"Import Git Repository"** 클릭
3. `bangkihwa/chapter-exam-system` 저장소 선택
4. **"Import"** 클릭

### 2단계: 프로젝트 설정

**Framework Preset**: Other
**Root Directory**: `./` (기본값)
**Build Command**: `npm run build`
**Output Directory**: `dist/public`
**Install Command**: `npm install`

### 3단계: 환경 변수 설정

**"Environment Variables"** 섹션에서 다음 변수 추가:

#### 필수 변수

**DATABASE_URL**
- Vercel Postgres 사용 시:
  1. "Storage" 탭에서 "Create Database" > "Postgres" 선택
  2. 생성 후 "Variables" 탭에서 `POSTGRES_URL` 자동 생성됨
  3. 이를 `DATABASE_URL`로 복사하거나 별도로 설정

- 외부 PostgreSQL 사용 시:
  - Name: `DATABASE_URL`
  - Value: PostgreSQL 연결 문자열
  - 예: `postgresql://user:password@host:5432/dbname`

**NODE_ENV**
- Name: `NODE_ENV`
- Value: `production`

#### 선택 변수 (Google Sheets 연동 시)

**GOOGLE_SERVICE_ACCOUNT_PATH**
- Name: `GOOGLE_SERVICE_ACCOUNT_PATH`
- Value: Service Account JSON 파일 경로 (Vercel에서는 환경 변수로 직접 설정 권장)

**GOOGLE_SPREADSHEET_ID**
- Name: `GOOGLE_SPREADSHEET_ID`
- Value: Google Sheets ID

### 4단계: 배포

1. **"Deploy"** 버튼 클릭
2. 배포 진행 상황 확인
3. 배포 완료 후 URL 확인

### 5단계: 데이터베이스 초기화

1. 배포된 URL로 접속: `https://your-app.vercel.app`
2. 관리자 페이지 접속: `https://your-app.vercel.app/admin`
3. 관리자 비밀번호: `3721`
4. **"문제 데이터 초기화"** 버튼 클릭

## 🔧 Vercel Postgres 사용하기

### Vercel Postgres 생성

1. Vercel 대시보드에서 프로젝트 선택
2. **"Storage"** 탭 클릭
3. **"Create Database"** 클릭
4. **"Postgres"** 선택
5. 데이터베이스 이름 입력
6. **"Create"** 클릭

### 환경 변수 자동 설정

Vercel Postgres를 생성하면 다음 변수들이 자동으로 추가됩니다:
- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NON_POOLING`

이 중 `POSTGRES_URL`을 `DATABASE_URL`로 복사하거나, 코드에서 `POSTGRES_URL`을 사용하도록 수정할 수 있습니다.

## 📝 외부 PostgreSQL 사용하기

### Neon (권장)

1. https://neon.tech 접속 및 가입
2. 새 프로젝트 생성
3. 연결 문자열 복사
4. Vercel 환경 변수에 `DATABASE_URL`로 추가

### Supabase

1. https://supabase.com 접속 및 가입
2. 새 프로젝트 생성
3. Settings > Database > Connection string 복사
4. Vercel 환경 변수에 `DATABASE_URL`로 추가

## 🔍 문제 해결

### 빌드 실패

**증상**: 배포 중 빌드 오류

**해결 방법:**
1. Vercel 대시보드 > "Deployments" > 로그 확인
2. 일반적인 원인:
   - TypeScript 컴파일 오류
   - 의존성 설치 실패
   - 빌드 스크립트 오류

### 데이터베이스 연결 오류

**증상**: `DATABASE_URL must be set` 오류

**해결 방법:**
1. 환경 변수에 `DATABASE_URL`이 설정되었는지 확인
2. Vercel Postgres 사용 시 `POSTGRES_URL`을 `DATABASE_URL`로 복사
3. 연결 문자열 형식 확인

### 함수 타임아웃

**증상**: 요청이 10초 후 타임아웃

**해결 방법:**
- `vercel.json`에서 `maxDuration` 설정 확인
- 현재 30초로 설정되어 있음

### 정적 파일이 로드되지 않음

**증상**: CSS, JS 파일이 404 오류

**해결 방법:**
1. `npm run build`가 성공적으로 완료되었는지 확인
2. `dist/public` 디렉토리에 파일이 생성되었는지 확인
3. `vercel.json`의 `outputDirectory` 설정 확인

## 💡 팁

### 커스텀 도메인 설정

1. Vercel 프로젝트 > **"Settings"** > **"Domains"**
2. 도메인 추가
3. DNS 설정 안내에 따라 CNAME 레코드 추가

### 환경 변수 관리

- 프로덕션, 프리뷰, 개발 환경별로 다른 값 설정 가능
- 민감한 정보는 환경 변수로 관리

### 자동 배포

- GitHub에 푸시할 때마다 자동 배포
- Pull Request마다 프리뷰 배포 생성

## 📊 무료 플랜 제한

- **함수 실행 시간**: 10초 (Pro: 60초)
- **대역폭**: 100GB/월
- **함수 호출**: 무제한
- **프로젝트**: 무제한

대부분의 경우 무료 플랜으로 충분합니다!

## ✅ 완료!

배포가 완료되면:
- 학생 페이지: `https://your-app.vercel.app`
- 관리자 페이지: `https://your-app.vercel.app/admin`

축하합니다! 🎉

