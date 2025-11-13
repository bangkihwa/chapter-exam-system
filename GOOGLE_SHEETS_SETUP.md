# Google Sheets 연동 설정 가이드

## 1. Google Service Account 생성

1. [Google Cloud Console](https://console.cloud.google.com/)에 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. **API 및 서비스** > **사용자 인증 정보**로 이동
4. **+ 사용자 인증 정보 만들기** > **서비스 계정** 선택
5. 서비스 계정 이름 입력 후 **만들기**
6. 역할은 선택하지 않고 **완료** 클릭
7. 생성된 서비스 계정 클릭 > **키** 탭으로 이동
8. **키 추가** > **JSON 만들기** 선택
9. JSON 파일이 다운로드됩니다 (예: `service-account-key.json`)

## 2. Google Sheets API 활성화

1. Google Cloud Console에서 **API 및 서비스** > **라이브러리**로 이동
2. "Google Sheets API" 검색 후 활성화

## 3. Google Sheets 공유 설정

1. Google Sheets 파일을 열기
2. **공유** 버튼 클릭
3. 서비스 계정 이메일 주소 추가 (JSON 파일의 `client_email` 필드에 있음)
4. 권한: **편집자** 또는 **뷰어** (읽기만 필요하면 뷰어)
5. **완료** 클릭

## 4. 환경 변수 설정

### Windows PowerShell:
```powershell
$env:GOOGLE_SERVICE_ACCOUNT_PATH="C:\path\to\service-account-key.json"
$env:GOOGLE_SPREADSHEET_ID="your-spreadsheet-id"
```

### 영구적으로 설정하려면:
1. 시스템 환경 변수에 추가하거나
2. `.env` 파일 생성 (프로젝트 루트에)
   ```
   GOOGLE_SERVICE_ACCOUNT_PATH=./service-account-key.json
   GOOGLE_SPREADSHEET_ID=your-spreadsheet-id
   ```

## 5. Google Sheets 형식

**학생정보** 시트에 다음 형식으로 데이터를 입력하세요:

| 학생ID | 이름 | 학년 | 전화번호 |
|--------|------|------|----------|
| h01001 | 강민엽 | 고등 1학년 | 1097561279 |
| h01002 | 강소율 | 고등 1학년 | 1043301135 |

첫 번째 행은 헤더입니다.

## 6. 학생 정보 동기화

서버 실행 후:
1. 관리자 페이지 접속 (`/admin`)
2. **학생 동기화** 버튼 클릭
3. Google Sheets에서 학생 정보를 읽어와 데이터베이스에 저장됩니다

## 문제 해결

- **인증 오류**: Service Account JSON 파일 경로가 올바른지 확인
- **권한 오류**: Google Sheets에 서비스 계정 이메일을 공유했는지 확인
- **API 오류**: Google Sheets API가 활성화되어 있는지 확인
