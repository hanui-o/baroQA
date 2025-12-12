# 바로QA - API 명세서

## 1. API 개요

### 1.1 Base URL
```
Production: https://[PROJECT_ID].supabase.co/rest/v1
Development: http://localhost:54321/rest/v1
```

### 1.2 인증
Supabase는 두 가지 API 키를 제공합니다:

| Key Type | 용도 | 노출 가능 여부 |
|----------|------|---------------|
| `ANON_KEY` | 클라이언트(위젯)에서 사용 | ✅ 공개 가능 (RLS로 보호) |
| `SERVICE_KEY` | 관리자 대시보드에서 사용 | ❌ 절대 노출 금지 |

#### 요청 헤더
```http
apikey: [YOUR_ANON_KEY or SERVICE_KEY]
Authorization: Bearer [YOUR_ANON_KEY or SERVICE_KEY]
Content-Type: application/json
```

### 1.3 응답 형식
```json
{
  "data": [...],
  "error": null
}
```

에러 발생 시:
```json
{
  "error": {
    "message": "Error message",
    "code": "ERROR_CODE"
  }
}
```

---

## 2. Phase 1 MVP API

### 2.1 피드백 제출 (Create Feedback)

**엔드포인트**
```
POST /feedbacks
```

**요청 헤더**
```http
apikey: [ANON_KEY]
Content-Type: application/json
```

**요청 본문**
```json
{
  "content": "텍스트가 잘려보입니다",
  "author_name": "홍길동",
  "author_email": "hong@example.com",
  "page_url": "https://example.com/products/123",
  "browser_info": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)...",
  "screen_resolution": "1920x1080"
}
```

**필드 설명**
| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| content | string | ✅ | 피드백 내용 (최대 5000자) |
| author_name | string | ❌ | 작성자 이름 |
| author_email | string | ❌ | 작성자 이메일 |
| page_url | string | ✅ | 피드백이 발생한 페이지 URL |
| browser_info | string | ❌ | User-Agent 정보 |
| screen_resolution | string | ❌ | 화면 해상도 (예: "1920x1080") |

**응답 (201 Created)**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "content": "텍스트가 잘려보입니다",
  "author_name": "홍길동",
  "author_email": "hong@example.com",
  "page_url": "https://example.com/products/123",
  "browser_info": "Mozilla/5.0...",
  "screen_resolution": "1920x1080",
  "status": "pending",
  "created_at": "2025-01-15T10:30:00.000Z",
  "updated_at": "2025-01-15T10:30:00.000Z"
}
```

**에러 응답**
```json
{
  "error": {
    "message": "content is required",
    "code": "VALIDATION_ERROR"
  }
}
```

**cURL 예제**
```bash
curl -X POST https://[PROJECT_ID].supabase.co/rest/v1/feedbacks \
  -H "apikey: [ANON_KEY]" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "버튼이 동작하지 않습니다",
    "page_url": "https://example.com/checkout"
  }'
```

---

### 2.2 피드백 목록 조회 (List Feedbacks)

**엔드포인트**
```
GET /feedbacks
```

**요청 헤더**
```http
apikey: [SERVICE_KEY]
Authorization: Bearer [SERVICE_KEY]
```

**쿼리 파라미터**
| 파라미터 | 타입 | 필수 | 설명 |
|---------|------|------|------|
| select | string | ❌ | 조회할 컬럼 (기본: *) |
| order | string | ❌ | 정렬 (기본: created_at.desc) |
| limit | integer | ❌ | 결과 개수 제한 (기본: 100) |
| offset | integer | ❌ | 페이지네이션 오프셋 |
| status | string | ❌ | 상태 필터 (pending, in_progress, completed) |

**요청 예제**
```
GET /feedbacks?select=*&order=created_at.desc&limit=20
GET /feedbacks?status=eq.pending
GET /feedbacks?page_url=like.*example.com*
```

**응답 (200 OK)**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "content": "텍스트가 잘려보입니다",
    "author_name": "홍길동",
    "author_email": "hong@example.com",
    "page_url": "https://example.com/products/123",
    "browser_info": "Mozilla/5.0...",
    "screen_resolution": "1920x1080",
    "status": "pending",
    "created_at": "2025-01-15T10:30:00.000Z",
    "updated_at": "2025-01-15T10:30:00.000Z"
  },
  {
    "id": "650e8400-e29b-41d4-a716-446655440001",
    "content": "로그인이 안됩니다",
    "author_name": "김철수",
    "author_email": null,
    "page_url": "https://example.com/login",
    "browser_info": "Mozilla/5.0...",
    "screen_resolution": "1366x768",
    "status": "in_progress",
    "created_at": "2025-01-15T09:15:00.000Z",
    "updated_at": "2025-01-15T09:20:00.000Z"
  }
]
```

**cURL 예제**
```bash
curl -X GET "https://[PROJECT_ID].supabase.co/rest/v1/feedbacks?select=*&order=created_at.desc" \
  -H "apikey: [SERVICE_KEY]" \
  -H "Authorization: Bearer [SERVICE_KEY]"
```

---

### 2.3 피드백 상태 업데이트 (Update Feedback Status)

**엔드포인트**
```
PATCH /feedbacks?id=eq.[FEEDBACK_ID]
```

**요청 헤더**
```http
apikey: [SERVICE_KEY]
Content-Type: application/json
```

**요청 본문**
```json
{
  "status": "completed"
}
```

**가능한 상태 값**
- `pending`: 대기 중
- `in_progress`: 처리 중
- `completed`: 완료

**응답 (200 OK)**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "status": "completed",
  "updated_at": "2025-01-15T11:00:00.000Z"
}
```

**cURL 예제**
```bash
curl -X PATCH "https://[PROJECT_ID].supabase.co/rest/v1/feedbacks?id=eq.550e8400-e29b-41d4-a716-446655440000" \
  -H "apikey: [SERVICE_KEY]" \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

---

### 2.4 피드백 삭제 (Delete Feedback)

**엔드포인트**
```
DELETE /feedbacks?id=eq.[FEEDBACK_ID]
```

**요청 헤더**
```http
apikey: [SERVICE_KEY]
Authorization: Bearer [SERVICE_KEY]
```

**응답 (204 No Content)**
```
(빈 응답)
```

**cURL 예제**
```bash
curl -X DELETE "https://[PROJECT_ID].supabase.co/rest/v1/feedbacks?id=eq.550e8400-e29b-41d4-a716-446655440000" \
  -H "apikey: [SERVICE_KEY]" \
  -H "Authorization: Bearer [SERVICE_KEY]"
```

---

## 3. Phase 2 SaaS API

### 3.1 인증 관련 API

#### 3.1.1 회원가입
```
POST /auth/v1/signup
```

**요청 본문**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**응답**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 3600,
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com"
  }
}
```

#### 3.1.2 로그인
```
POST /auth/v1/token?grant_type=password
```

**요청 본문**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

### 3.2 프로젝트 관리 API

#### 3.2.1 프로젝트 생성
```
POST /projects
```

**요청 헤더**
```http
apikey: [SERVICE_KEY]
Authorization: Bearer [USER_ACCESS_TOKEN]
Content-Type: application/json
```

**요청 본문**
```json
{
  "name": "우리 회사 웹사이트",
  "owner_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

**응답 (201 Created)**
```json
{
  "id": "750e8400-e29b-41d4-a716-446655440002",
  "name": "우리 회사 웹사이트",
  "api_key": "proj_a1b2c3d4e5f6g7h8i9j0",
  "owner_id": "550e8400-e29b-41d4-a716-446655440000",
  "created_at": "2025-01-15T12:00:00.000Z"
}
```

#### 3.2.2 프로젝트 목록 조회
```
GET /projects?owner_id=eq.[USER_ID]
```

**응답**
```json
[
  {
    "id": "750e8400-e29b-41d4-a716-446655440002",
    "name": "우리 회사 웹사이트",
    "api_key": "proj_a1b2c3d4e5f6g7h8i9j0",
    "created_at": "2025-01-15T12:00:00.000Z"
  }
]
```

#### 3.2.3 프로젝트별 피드백 조회
```
GET /feedbacks?project_id=eq.[PROJECT_ID]
```

### 3.3 GitHub 연동 API (Edge Function)

#### 3.3.1 GitHub Issue 생성
```
POST /functions/v1/create-github-issue
```

**요청 헤더**
```http
Authorization: Bearer [USER_ACCESS_TOKEN]
Content-Type: application/json
```

**요청 본문**
```json
{
  "feedback_id": "550e8400-e29b-41d4-a716-446655440000",
  "github_repo": "username/repo-name"
}
```

**응답**
```json
{
  "success": true,
  "github_issue_url": "https://github.com/username/repo-name/issues/42"
}
```

### 3.4 Webhook API

#### 3.4.1 Webhook 등록
```
POST /webhooks
```

**요청 본문**
```json
{
  "project_id": "750e8400-e29b-41d4-a716-446655440002",
  "url": "https://your-server.com/webhook",
  "events": ["feedback.created", "feedback.updated"]
}
```

#### 3.4.2 Webhook Payload 예제
새 피드백 생성 시 전송되는 데이터:
```json
{
  "event": "feedback.created",
  "timestamp": "2025-01-15T10:30:00.000Z",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "content": "버튼이 동작하지 않습니다",
    "page_url": "https://example.com/checkout",
    "status": "pending"
  }
}
```

---

## 4. 에러 코드

| HTTP 상태 | 에러 코드 | 설명 |
|----------|----------|------|
| 400 | VALIDATION_ERROR | 요청 데이터 검증 실패 |
| 401 | UNAUTHORIZED | 인증 실패 (잘못된 API Key) |
| 403 | FORBIDDEN | 권한 없음 (RLS 정책 위반) |
| 404 | NOT_FOUND | 리소스를 찾을 수 없음 |
| 429 | RATE_LIMIT_EXCEEDED | 요청 제한 초과 |
| 500 | INTERNAL_ERROR | 서버 내부 오류 |

---

## 5. Rate Limiting

### 5.1 제한 정책
| API Key 타입 | 제한 |
|-------------|------|
| ANON_KEY | 분당 60회 요청 |
| SERVICE_KEY | 분당 600회 요청 |

### 5.2 Rate Limit 헤더
```http
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1673780000
```

---

## 6. Supabase PostgREST 쿼리 문법

Supabase는 PostgREST를 사용하므로 강력한 쿼리 문법을 지원합니다.

### 6.1 필터링
```
# 정확히 일치
GET /feedbacks?status=eq.pending

# 포함 (LIKE)
GET /feedbacks?page_url=like.*example.com*

# 비교 연산자
GET /feedbacks?created_at=gte.2025-01-01

# 여러 조건 (AND)
GET /feedbacks?status=eq.pending&page_url=like.*checkout*
```

### 6.2 정렬
```
# 내림차순
GET /feedbacks?order=created_at.desc

# 오름차순
GET /feedbacks?order=created_at.asc

# 여러 컬럼
GET /feedbacks?order=status.asc,created_at.desc
```

### 6.3 페이지네이션
```
# 처음 20개
GET /feedbacks?limit=20&offset=0

# 다음 20개
GET /feedbacks?limit=20&offset=20
```

### 6.4 컬럼 선택
```
# 특정 컬럼만
GET /feedbacks?select=id,content,status,created_at

# 모든 컬럼
GET /feedbacks?select=*
```

---

## 7. JavaScript SDK 예제

### 7.1 위젯에서 피드백 제출
```javascript
// widget.js
const SUPABASE_URL = 'https://[PROJECT_ID].supabase.co';
const SUPABASE_ANON_KEY = '[ANON_KEY]';

async function submitFeedback(content) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/feedbacks`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify({
      content,
      page_url: window.location.href,
      browser_info: navigator.userAgent,
      screen_resolution: `${window.innerWidth}x${window.innerHeight}`
    })
  });

  const data = await response.json();
  return data;
}
```

### 7.2 관리자 대시보드에서 조회
```javascript
// admin.js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

async function loadFeedbacks() {
  const { data, error } = await supabase
    .from('feedbacks')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('Error:', error);
    return;
  }

  return data;
}

async function updateStatus(id, status) {
  const { data, error } = await supabase
    .from('feedbacks')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);

  return data;
}
```

### 7.3 Realtime 구독 (실시간 업데이트)
```javascript
// 새 피드백 실시간 감지
const channel = supabase
  .channel('feedbacks-changes')
  .on('postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'feedbacks' },
    (payload) => {
      console.log('New feedback:', payload.new);
      // UI 업데이트
    }
  )
  .subscribe();
```

---

## 8. 참고 자료

- [Supabase REST API 공식 문서](https://supabase.com/docs/guides/api)
- [PostgREST API 문법](https://postgrest.org/en/stable/api.html)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
