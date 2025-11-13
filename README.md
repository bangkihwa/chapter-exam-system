# 목동에이원과학학원 평가 시스템

화학 프리미엄 교재 기반 OMR 평가 시스템입니다. 학생들이 온라인으로 시험을 응시하고, 자동 채점 및 성적 분석을 제공합니다.

## 주요 기능

- 📝 학생 로그인 및 단원별 시험 응시
- ✅ OMR 형식 답안 입력
- 📊 자동 채점 및 성취율 계산
- 📈 상세한 성적 리포트 및 통계
- 📋 Google Sheets 연동 (학생 정보 동기화, 결과 저장)
- 🔐 관리자 페이지 (학생 관리, 문제 데이터 초기화)

## 기술 스택

- **Frontend**: React + TypeScript + Vite
- **UI**: Shadcn/ui + Tailwind CSS
- **Backend**: Express.js + TypeScript
- **Database**: SQLite (로컬) / PostgreSQL (배포)
- **ORM**: Drizzle ORM
- **State Management**: TanStack Query

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 데이터베이스 초기화

```bash
npm run db:push
```

### 3. 환경 변수 설정

`.env` 파일을 생성하고 다음 변수를 설정하세요:

```env
# 데이터베이스 (SQLite는 기본값 사용)
DATABASE_PATH=./database.sqlite

# Google Sheets 연동 (선택사항)
GOOGLE_SERVICE_ACCOUNT_PATH=./service-account-key.json
GOOGLE_SPREADSHEET_ID=your-spreadsheet-id

# 서버 포트
PORT=5000
NODE_ENV=development
```

### 4. 문제 데이터 초기화

서버 실행 후 관리자 페이지(`/admin`)에서 "문제 데이터 초기화" 버튼을 클릭하거나:

```bash
curl -X POST http://localhost:5000/api/init-data
```

### 5. 개발 서버 실행

```bash
npm run dev
```

서버가 `http://localhost:5000`에서 실행됩니다.

## 배포

### Railway 배포 (권장)

1. [Railway](https://railway.app)에 가입
2. 새 프로젝트 생성
3. GitHub 저장소 연결
4. 환경 변수 설정:
   - `DATABASE_URL`: PostgreSQL 연결 문자열 (Railway에서 자동 생성)
   - `GOOGLE_SERVICE_ACCOUNT_PATH`: Service Account JSON 파일 경로
   - `GOOGLE_SPREADSHEET_ID`: Google Sheets ID
   - `PORT`: Railway가 자동 설정
5. 배포 시작

### Vercel 배포

Vercel은 서버리스 환경이므로 Express 서버를 직접 배포하기 어렵습니다. Railway나 Render를 권장합니다.

### Render 배포

1. [Render](https://render.com)에 가입
2. 새 Web Service 생성
3. GitHub 저장소 연결
4. 빌드 명령: `npm run build`
5. 시작 명령: `npm start`
6. 환경 변수 설정

## Google Sheets 연동

자세한 설정 방법은 [GOOGLE_SHEETS_설정_상세가이드.md](./GOOGLE_SHEETS_설정_상세가이드.md)를 참고하세요.

## 프로젝트 구조

```
ChapterExam/
├── client/          # React 프론트엔드
│   └── src/
│       ├── pages/   # 페이지 컴포넌트
│       └── components/ # UI 컴포넌트
├── server/          # Express 백엔드
│   ├── routes.ts    # API 라우트
│   ├── db.ts        # 데이터베이스 연결
│   └── storage.ts   # 데이터 저장소
├── shared/          # 공유 스키마
│   └── schema.ts    # 데이터베이스 스키마
└── attached_assets/ # 문제 데이터 CSV
```

## API 엔드포인트

- `POST /api/auth/login` - 학생 로그인
- `GET /api/questions/unit/:unit` - 단원별 문제 조회
- `POST /api/test/submit` - 시험 제출
- `GET /api/results/:studentId` - 학생 성적 조회
- `POST /api/sync-students` - Google Sheets에서 학생 정보 동기화
- `POST /api/init-data` - 문제 데이터 초기화

## 라이선스

MIT

