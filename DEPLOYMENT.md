# 배포 가이드

## Railway 배포 (권장)

Railway는 Express 서버와 데이터베이스를 함께 배포하기에 가장 적합합니다.

### 1. Railway 설정

1. [Railway](https://railway.app) 접속 및 가입
2. "New Project" 클릭
3. "Deploy from GitHub repo" 선택
4. GitHub 저장소 선택

### 2. PostgreSQL 데이터베이스 추가

1. Railway 대시보드에서 "New" > "Database" > "Add PostgreSQL" 클릭
2. 데이터베이스가 생성되면 "Variables" 탭에서 `DATABASE_URL` 확인

### 3. 환경 변수 설정

Railway 프로젝트의 "Variables" 탭에서 다음 변수 추가:

```
DATABASE_URL=<Railway에서 생성된 PostgreSQL URL>
GOOGLE_SERVICE_ACCOUNT_PATH=/path/to/service-account-key.json
GOOGLE_SPREADSHEET_ID=your-spreadsheet-id
NODE_ENV=production
PORT=5000
```

**Google Service Account 파일 업로드:**
- Railway의 "Settings" > "Files"에서 Service Account JSON 파일 업로드
- 또는 환경 변수로 직접 설정 (권장하지 않음)

### 4. 배포 설정

Railway는 자동으로 `package.json`의 `build`와 `start` 스크립트를 인식합니다.

### 5. 데이터베이스 초기화

배포 후:
1. Railway 대시보드에서 "Deployments" > "View Logs" 확인
2. 서버가 실행되면 `/admin` 페이지 접속
3. "문제 데이터 초기화" 버튼 클릭

또는 Railway CLI 사용:
```bash
railway run npm run db:push
railway run curl -X POST https://your-app.railway.app/api/init-data
```

## Render 배포

### 1. Render 설정

1. [Render](https://render.com) 접속 및 가입
2. "New +" > "Web Service" 클릭
3. GitHub 저장소 연결

### 2. 빌드 설정

- **Build Command**: `npm run build`
- **Start Command**: `npm start`
- **Environment**: `Node`

### 3. PostgreSQL 데이터베이스

1. "New +" > "PostgreSQL" 클릭
2. 데이터베이스 생성 후 내부 데이터베이스 URL 복사

### 4. 환경 변수

```
DATABASE_URL=<Render PostgreSQL 내부 URL>
GOOGLE_SERVICE_ACCOUNT_PATH=./service-account-key.json
GOOGLE_SPREADSHEET_ID=your-spreadsheet-id
NODE_ENV=production
PORT=10000
```

### 5. Service Account 파일

Render는 파일 시스템이 영구적이지 않으므로:
- 환경 변수로 JSON 내용을 직접 설정하거나
- 외부 스토리지(S3 등)에 업로드 후 경로 지정

## Fly.io 배포

### 1. Fly.io CLI 설치

```bash
npm install -g @fly/cli
flyctl auth login
```

### 2. Fly.io 앱 생성

```bash
flyctl launch
```

### 3. 환경 변수 설정

```bash
flyctl secrets set DATABASE_URL=postgres://...
flyctl secrets set GOOGLE_SERVICE_ACCOUNT_PATH=/app/service-account-key.json
flyctl secrets set GOOGLE_SPREADSHEET_ID=your-spreadsheet-id
```

### 4. PostgreSQL 추가

```bash
flyctl postgres create
flyctl postgres attach <postgres-app-name>
```

## 환경 변수 참고

### 필수 변수

- `DATABASE_URL`: PostgreSQL 연결 문자열 (배포 환경)
- `PORT`: 서버 포트 (대부분의 플랫폼에서 자동 설정)

### 선택 변수

- `GOOGLE_SERVICE_ACCOUNT_PATH`: Google Sheets 연동용
- `GOOGLE_SPREADSHEET_ID`: Google Sheets ID
- `NODE_ENV`: `production` (배포 시)

## 문제 해결

### 데이터베이스 연결 오류

- `DATABASE_URL`이 올바른지 확인
- PostgreSQL이 실행 중인지 확인
- 방화벽 설정 확인

### Google Sheets 연동 오류

- Service Account 파일 경로 확인
- Google Sheets에 Service Account 이메일 공유 확인
- Google Sheets API 활성화 확인

### 빌드 오류

- Node.js 버전 확인 (18 이상 권장)
- `npm install`이 성공적으로 완료되었는지 확인
- 빌드 로그 확인

