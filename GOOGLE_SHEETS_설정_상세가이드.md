# Google Sheets 연동 상세 설정 가이드

## 📋 전체 과정 개요

1. Google Cloud Console에서 프로젝트 생성
2. Google Sheets API 활성화
3. Service Account 생성 및 JSON 키 다운로드
4. Google Sheets에 Service Account 이메일 공유
5. 환경 변수 설정
6. 서버 재시작 및 테스트

---

## 1단계: Google Cloud Console 접속 및 프로젝트 생성

### 1-1. Google Cloud Console 접속
1. 브라우저에서 [https://console.cloud.google.com/](https://console.cloud.google.com/) 접속
2. Google 계정으로 로그인

### 1-2. 프로젝트 생성
1. 상단 메뉴에서 **프로젝트 선택** 클릭 (또는 새 프로젝트)
2. **새 프로젝트** 클릭
3. 프로젝트 이름 입력 (예: "ChapterExam-Sheets")
4. **만들기** 클릭
5. 프로젝트가 생성될 때까지 대기 (약 10-30초)

---

## 2단계: Google Sheets API 활성화

### 2-1. API 라이브러리로 이동
1. 왼쪽 메뉴에서 **API 및 서비스** > **라이브러리** 클릭
2. 또는 상단 검색창에서 "API" 검색

### 2-2. Google Sheets API 활성화
1. 검색창에 "Google Sheets API" 입력
2. **Google Sheets API** 클릭
3. **사용 설정** 버튼 클릭
4. 활성화 완료까지 대기

### 2-3. (선택) Google Drive API 활성화
- Google Sheets를 읽기 위해 필요할 수 있음
- 같은 방법으로 "Google Drive API" 검색 후 활성화

---

## 3단계: Service Account 생성

### 3-1. 사용자 인증 정보로 이동
1. 왼쪽 메뉴에서 **API 및 서비스** > **사용자 인증 정보** 클릭

### 3-2. Service Account 생성
1. 상단의 **+ 사용자 인증 정보 만들기** 클릭
2. 드롭다운에서 **서비스 계정** 선택
3. **서비스 계정 만들기** 페이지에서:
   - **서비스 계정 이름**: 예) "chapter-exam-sheets"
   - **서비스 계정 ID**: 자동 생성됨 (변경 가능)
   - **설명** (선택): "Chapter Exam Google Sheets 연동용"
4. **만들기 및 계속** 클릭

### 3-3. 역할 설정 (선택 사항)
- 이 단계는 건너뛰어도 됩니다
- **역할 선택** (선택 사항) - 비워두고 **계속** 클릭
- **완료** 클릭

### 3-4. Service Account 키 생성
1. 생성된 서비스 계정 목록에서 방금 만든 계정 클릭
2. 상단 탭에서 **키** 클릭
3. **키 추가** > **새 키 만들기** 클릭
4. 키 유형: **JSON** 선택
5. **만들기** 클릭
6. **JSON 파일이 자동으로 다운로드됩니다!** ⚠️ 이 파일은 다시 다운로드할 수 없으니 안전한 곳에 보관하세요.

---

## 4단계: JSON 키 파일 확인

### 4-1. 다운로드된 파일 확인
- 파일명: `프로젝트이름-랜덤문자.json` (예: `chapter-exam-sheets-abc123.json`)
- 파일 내용 예시:
```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "chapter-exam-sheets@your-project.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  ...
}
```

### 4-2. 중요 정보 확인
- **client_email**: 이 이메일 주소를 복사해두세요! (Google Sheets 공유에 필요)
- 예: `chapter-exam-sheets@your-project.iam.gserviceaccount.com`

---

## 5단계: Google Sheets에 Service Account 공유

### 5-1. Google Sheets 열기
1. 연동하려는 Google Sheets 파일 열기
2. URL에서 Spreadsheet ID 확인 (예: `https://docs.google.com/spreadsheets/d/1Mi70D_RLWqSCqmlCl2t_yUfdiByF1ExXkLrn7SQcv7k/edit`)
   - `1Mi70D_RLWqSCqmlCl2t_yUfdiByF1ExXkLrn7SQcv7k` 부분이 Spreadsheet ID입니다

### 5-2. 공유 설정
1. Google Sheets 우측 상단의 **공유** 버튼 클릭
2. **사용자 및 그룹 추가** 입력란에 **Service Account 이메일 주소** 입력
   - 4단계에서 확인한 `client_email` 값
3. 권한 선택:
   - **편집자**: 읽기/쓰기 모두 가능 (시험 결과 저장 시 필요)
   - **뷰어**: 읽기만 가능 (학생 정보만 읽을 경우)
4. **알림 보내기** 체크 해제 (선택)
5. **완료** 또는 **공유** 클릭

### 5-3. 시트 형식 확인
**학생정보** 시트가 있어야 하며, 다음 형식이어야 합니다:

| A (학생ID) | B (이름) | C (학년) | D (전화번호) |
|-----------|---------|---------|-------------|
| h01001    | 강민엽   | 고등 1학년 | 1097561279  |
| h01002    | 강소율   | 고등 1학년 | 1043301135  |

- 첫 번째 행: 헤더 (무시됨)
- 두 번째 행부터: 학생 데이터

---

## 6단계: 환경 변수 설정

### 6-1. JSON 파일 위치 확인
- 다운로드한 JSON 파일을 프로젝트 폴더로 이동 권장
- 예: `C:\Users\82103\Downloads\ChapterExam\service-account-key.json`

### 6-2. PowerShell에서 환경 변수 설정 (임시)
```powershell
# JSON 파일 경로 설정 (실제 경로로 변경하세요!)
$env:GOOGLE_SERVICE_ACCOUNT_PATH="C:\Users\82103\Downloads\ChapterExam\service-account-key.json"

# Google Sheets ID 설정 (실제 ID로 변경하세요!)
$env:GOOGLE_SPREADSHEET_ID="1Mi70D_RLWqSCqmlCl2t_yUfdiByF1ExXkLrn7SQcv7k"

# 확인
echo $env:GOOGLE_SERVICE_ACCOUNT_PATH
echo $env:GOOGLE_SPREADSHEET_ID
```

### 6-3. 영구적으로 설정하려면
#### 방법 1: 시스템 환경 변수
1. Windows 검색에서 "환경 변수" 검색
2. **시스템 환경 변수 편집** 선택
3. **환경 변수** 버튼 클릭
4. **새로 만들기** 클릭
5. 변수 이름: `GOOGLE_SERVICE_ACCOUNT_PATH`
6. 변수 값: JSON 파일 전체 경로
7. 확인 클릭
8. 같은 방법으로 `GOOGLE_SPREADSHEET_ID`도 추가

#### 방법 2: .env 파일 사용 (권장)
1. 프로젝트 루트에 `.env` 파일 생성
2. 내용:
```
GOOGLE_SERVICE_ACCOUNT_PATH=./service-account-key.json
GOOGLE_SPREADSHEET_ID=1Mi70D_RLWqSCqmlCl2t_yUfdiByF1ExXkLrn7SQcv7k
```
3. `.env` 파일을 `.gitignore`에 추가 (보안)

---

## 7단계: 서버 재시작 및 테스트

### 7-1. 서버 재시작
1. 현재 실행 중인 서버 중지 (Ctrl+C)
2. 환경 변수 설정 후 서버 재시작:
```powershell
$env:GOOGLE_SERVICE_ACCOUNT_PATH="C:\Users\82103\Downloads\ChapterExam\service-account-key.json"
$env:GOOGLE_SPREADSHEET_ID="1Mi70D_RLWqSCqmlCl2t_yUfdiByF1ExXkLrn7SQcv7k"
$env:NODE_ENV="development"
npx tsx server/index.ts
```

### 7-2. 테스트
1. 브라우저에서 `http://localhost:5000/admin` 접속
2. **학생 동기화** 버튼 클릭
3. 성공 메시지 확인

---

## 🔍 문제 해결

### 오류: "Service Account 인증 실패"
- ✅ JSON 파일 경로가 올바른지 확인
- ✅ JSON 파일이 손상되지 않았는지 확인
- ✅ 파일 경로에 공백이나 특수문자가 있는지 확인

### 오류: "권한이 없습니다"
- ✅ Google Sheets에 Service Account 이메일을 공유했는지 확인
- ✅ 권한이 "편집자" 또는 "뷰어"로 설정되었는지 확인

### 오류: "API가 활성화되지 않았습니다"
- ✅ Google Cloud Console에서 Google Sheets API가 활성화되었는지 확인

### 오류: "구글 시트에서 학생 정보를 찾을 수 없습니다"
- ✅ 시트 이름이 정확히 "학생정보"인지 확인
- ✅ 데이터가 A2 행부터 시작하는지 확인 (첫 행은 헤더)
- ✅ Spreadsheet ID가 올바른지 확인

---

## 📝 체크리스트

- [ ] Google Cloud 프로젝트 생성 완료
- [ ] Google Sheets API 활성화 완료
- [ ] Service Account 생성 완료
- [ ] JSON 키 파일 다운로드 완료
- [ ] Service Account 이메일 주소 확인 완료
- [ ] Google Sheets에 Service Account 공유 완료
- [ ] 환경 변수 설정 완료
- [ ] 서버 재시작 완료
- [ ] 학생 동기화 테스트 성공

---

## 💡 팁

1. **보안**: JSON 키 파일은 절대 GitHub에 업로드하지 마세요!
2. **백업**: JSON 키 파일을 안전한 곳에 백업하세요 (다시 다운로드 불가)
3. **테스트**: 먼저 작은 테스트 시트로 연동을 확인한 후 실제 시트에 적용하세요
4. **권한**: 읽기만 필요하면 "뷰어" 권한으로 충분합니다
