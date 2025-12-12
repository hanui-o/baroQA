# 바로QA - 데이터베이스 설계 문서

## 1. 데이터베이스 개요

### 1.1 DBMS 선택
**PostgreSQL 14+** (Supabase 제공)

**선택 이유**:
- Supabase의 기본 DB 엔진
- JSONB 지원으로 유연한 메타데이터 저장
- 강력한 Full-Text Search 기능
- Row Level Security (RLS)로 보안 강화
- 무료 플랜: 500MB DB 용량

### 1.2 데이터베이스 구조 버전
- **Phase 1 MVP**: 단일 테이블 (`feedbacks`)
- **Phase 2 SaaS**: 멀티테넌시 지원 (`users`, `projects`, `feedbacks`, `webhooks` 등)

---

## 2. Phase 1 MVP 스키마

### 2.1 ERD (Entity Relationship Diagram)

```
┌─────────────────────────────────────┐
│           feedbacks                 │
├─────────────────────────────────────┤
│ id                UUID (PK)         │
│ content           TEXT              │
│ author_name       TEXT              │
│ author_email      TEXT              │
│ page_url          TEXT              │
│ browser_info      TEXT              │
│ screen_resolution TEXT              │
│ status            TEXT              │
│ created_at        TIMESTAMPTZ       │
│ updated_at        TIMESTAMPTZ       │
└─────────────────────────────────────┘
```

### 2.2 테이블 정의: `feedbacks`

```sql
CREATE TABLE feedbacks (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- 피드백 내용
  content TEXT NOT NULL,

  -- 작성자 정보 (선택)
  author_name TEXT,
  author_email TEXT,

  -- 페이지 정보
  page_url TEXT NOT NULL,
  browser_info TEXT,
  screen_resolution TEXT,

  -- 상태 관리
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),

  -- 타임스탬프
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.3 필드 상세 설명

| 필드명 | 타입 | Nullable | 기본값 | 설명 |
|--------|------|----------|--------|------|
| `id` | UUID | NO | `uuid_generate_v4()` | 고유 식별자 |
| `content` | TEXT | NO | - | 피드백 내용 (최대 5000자 권장) |
| `author_name` | TEXT | YES | NULL | 작성자 이름 |
| `author_email` | TEXT | YES | NULL | 작성자 이메일 |
| `page_url` | TEXT | NO | - | 피드백이 발생한 페이지 전체 URL |
| `browser_info` | TEXT | YES | NULL | User-Agent 문자열 |
| `screen_resolution` | TEXT | YES | NULL | 화면 해상도 (예: "1920x1080") |
| `status` | TEXT | NO | `'pending'` | 처리 상태 (pending, in_progress, completed) |
| `created_at` | TIMESTAMPTZ | NO | `NOW()` | 생성 일시 |
| `updated_at` | TIMESTAMPTZ | NO | `NOW()` | 최종 수정 일시 |

### 2.4 인덱스

```sql
-- 생성일 기준 정렬 성능 최적화
CREATE INDEX idx_feedbacks_created_at ON feedbacks(created_at DESC);

-- 상태별 필터링 성능 최적화
CREATE INDEX idx_feedbacks_status ON feedbacks(status);

-- 페이지 URL 검색 최적화
CREATE INDEX idx_feedbacks_page_url ON feedbacks(page_url);
```

### 2.5 제약 조건 (Constraints)

```sql
-- content 길이 제한 (5000자)
ALTER TABLE feedbacks ADD CONSTRAINT check_content_length
  CHECK (char_length(content) <= 5000);

-- 이메일 형식 검증 (선택 사항)
ALTER TABLE feedbacks ADD CONSTRAINT check_email_format
  CHECK (author_email IS NULL OR author_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$');
```

### 2.6 트리거 (자동 updated_at 갱신)

```sql
-- updated_at 자동 업데이트 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 트리거 적용
CREATE TRIGGER update_feedbacks_updated_at
  BEFORE UPDATE ON feedbacks
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

---

## 3. Phase 1 보안 설정 (Row Level Security)

### 3.1 RLS 활성화

```sql
ALTER TABLE feedbacks ENABLE ROW LEVEL SECURITY;
```

### 3.2 정책 (Policies)

#### 정책 1: 누구나 피드백 제출 가능 (INSERT)
```sql
CREATE POLICY "Anyone can submit feedback"
  ON feedbacks
  FOR INSERT
  WITH CHECK (true);
```

#### 정책 2: 관리자만 조회 가능 (SELECT)
```sql
-- 인증된 사용자만 조회 (SERVICE_KEY 사용 시)
CREATE POLICY "Only authenticated users can view feedbacks"
  ON feedbacks
  FOR SELECT
  USING (auth.role() = 'authenticated');
```

#### 정책 3: 관리자만 수정 가능 (UPDATE)
```sql
CREATE POLICY "Only authenticated users can update feedbacks"
  ON feedbacks
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');
```

#### 정책 4: 관리자만 삭제 가능 (DELETE)
```sql
CREATE POLICY "Only authenticated users can delete feedbacks"
  ON feedbacks
  FOR DELETE
  USING (auth.role() = 'authenticated');
```

---

## 4. Phase 2 SaaS 스키마

### 4.1 ERD (확장된 구조)

```
┌─────────────────┐         ┌──────────────────┐
│     users       │         │    projects      │
├─────────────────┤         ├──────────────────┤
│ id (PK)         │◄───┐    │ id (PK)          │
│ email           │    │    │ name             │
│ full_name       │    └────│ owner_id (FK)    │
│ avatar_url      │         │ api_key          │
│ created_at      │    ┌────│ created_at       │
└─────────────────┘    │    └──────────────────┘
                       │             │
                       │             │ 1:N
                       │             ▼
┌─────────────────┐    │    ┌──────────────────┐
│ project_members │    │    │   feedbacks      │
├─────────────────┤    │    ├──────────────────┤
│ project_id (FK) │────┘    │ id (PK)          │
│ user_id (FK)    │         │ project_id (FK)  │
│ role            │         │ content          │
│ joined_at       │         │ author_name      │
└─────────────────┘         │ page_url         │
                            │ screenshot_url   │
                            │ status           │
                            │ created_at       │
                            └──────────────────┘
```

### 4.2 테이블 정의

#### 4.2.1 `users` 테이블
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  company_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 인덱스
CREATE INDEX idx_users_email ON users(email);
```

#### 4.2.2 `projects` 테이블
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  api_key TEXT UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 인덱스
CREATE INDEX idx_projects_owner_id ON projects(owner_id);
CREATE INDEX idx_projects_api_key ON projects(api_key);
```

**`settings` JSONB 예시**:
```json
{
  "widget_position": "bottom-right",
  "primary_color": "#3B82F6",
  "allowed_domains": ["example.com", "www.example.com"],
  "github_integration": {
    "enabled": true,
    "repo": "username/repo-name",
    "label": "baroqa-feedback"
  }
}
```

#### 4.2.3 `project_members` 테이블 (팀 기능)
```sql
CREATE TABLE project_members (
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('admin', 'member', 'viewer')),
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (project_id, user_id)
);

-- 인덱스
CREATE INDEX idx_project_members_user_id ON project_members(user_id);
```

**역할 권한**:
| 역할 | 권한 |
|------|------|
| `admin` | 프로젝트 설정 변경, 멤버 관리, 피드백 CRUD |
| `member` | 피드백 조회/수정 |
| `viewer` | 피드백 조회만 가능 |

#### 4.2.4 `feedbacks` 테이블 (확장)
```sql
CREATE TABLE feedbacks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,

  -- 피드백 내용
  content TEXT NOT NULL,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),

  -- 작성자 정보
  author_name TEXT,
  author_email TEXT,

  -- 페이지 정보
  page_url TEXT NOT NULL,
  page_title TEXT,
  browser_info TEXT,
  screen_resolution TEXT,

  -- 스크린샷 및 첨부 파일
  screenshot_url TEXT,
  attachments JSONB DEFAULT '[]',

  -- DOM 정보 (핀포인트 기능용)
  element_selector TEXT,
  element_position JSONB,

  -- 상태 관리
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'archived')),
  assigned_to UUID REFERENCES users(id),

  -- 외부 연동
  github_issue_url TEXT,

  -- 타임스탬프
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 인덱스
CREATE INDEX idx_feedbacks_project_id ON feedbacks(project_id);
CREATE INDEX idx_feedbacks_status ON feedbacks(status);
CREATE INDEX idx_feedbacks_created_at ON feedbacks(created_at DESC);
CREATE INDEX idx_feedbacks_assigned_to ON feedbacks(assigned_to);
```

**새로운 필드 설명**:
| 필드명 | 타입 | 설명 |
|--------|------|------|
| `priority` | TEXT | 우선순위 (low, medium, high) |
| `screenshot_url` | TEXT | Supabase Storage에 업로드된 스크린샷 URL |
| `attachments` | JSONB | 첨부 파일 배열 `[{"url": "...", "filename": "..."}]` |
| `element_selector` | TEXT | CSS 선택자 (예: "#header > .nav-item") |
| `element_position` | JSONB | 클릭 위치 `{"x": 100, "y": 200}` |
| `assigned_to` | UUID | 담당자 (팀원 ID) |
| `github_issue_url` | TEXT | 생성된 GitHub Issue URL |

#### 4.2.5 `webhooks` 테이블
```sql
CREATE TABLE webhooks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  events TEXT[] NOT NULL DEFAULT ARRAY['feedback.created'],
  secret TEXT DEFAULT encode(gen_random_bytes(32), 'hex'),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 인덱스
CREATE INDEX idx_webhooks_project_id ON webhooks(project_id);
```

---

## 5. Phase 2 RLS 정책

### 5.1 `projects` 테이블 RLS

```sql
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- 프로젝트 소유자 및 멤버만 조회 가능
CREATE POLICY "Users can view their projects"
  ON projects FOR SELECT
  USING (
    owner_id = auth.uid() OR
    id IN (SELECT project_id FROM project_members WHERE user_id = auth.uid())
  );

-- 프로젝트 소유자만 수정/삭제 가능
CREATE POLICY "Owners can update their projects"
  ON projects FOR UPDATE
  USING (owner_id = auth.uid());

CREATE POLICY "Owners can delete their projects"
  ON projects FOR DELETE
  USING (owner_id = auth.uid());
```

### 5.2 `feedbacks` 테이블 RLS (SaaS 버전)

```sql
ALTER TABLE feedbacks ENABLE ROW LEVEL SECURITY;

-- 누구나 피드백 제출 가능 (API Key 검증은 애플리케이션 레벨)
CREATE POLICY "Anyone can insert feedbacks"
  ON feedbacks FOR INSERT
  WITH CHECK (true);

-- 프로젝트 멤버만 조회 가능
CREATE POLICY "Project members can view feedbacks"
  ON feedbacks FOR SELECT
  USING (
    project_id IN (
      SELECT id FROM projects WHERE owner_id = auth.uid()
      UNION
      SELECT project_id FROM project_members WHERE user_id = auth.uid()
    )
  );

-- Admin/Member만 수정 가능
CREATE POLICY "Project admins can update feedbacks"
  ON feedbacks FOR UPDATE
  USING (
    project_id IN (
      SELECT project_id FROM project_members
      WHERE user_id = auth.uid() AND role IN ('admin', 'member')
    )
  );
```

---

## 6. 샘플 데이터

### 6.1 Phase 1 샘플 데이터

```sql
-- 샘플 피드백 3개 삽입
INSERT INTO feedbacks (content, author_name, author_email, page_url, browser_info, screen_resolution, status)
VALUES
  (
    '로그인 버튼이 클릭되지 않습니다',
    '홍길동',
    'hong@example.com',
    'https://example.com/login',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    '1920x1080',
    'pending'
  ),
  (
    '상품 이미지가 깨져 보입니다',
    '김철수',
    NULL,
    'https://example.com/products/123',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    '1440x900',
    'in_progress'
  ),
  (
    '모바일에서 메뉴가 잘 보이지 않습니다',
    '이영희',
    'lee@example.com',
    'https://example.com',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X)',
    '375x667',
    'completed'
  );
```

### 6.2 Phase 2 샘플 데이터

```sql
-- 샘플 사용자
INSERT INTO users (id, email, full_name, company_name)
VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'admin@odada.com', '오다다', '오다다 개발팀'),
  ('660e8400-e29b-41d4-a716-446655440001', 'client@example.com', '홍길동', '예시 회사');

-- 샘플 프로젝트
INSERT INTO projects (id, name, owner_id, settings)
VALUES
  (
    '750e8400-e29b-41d4-a716-446655440002',
    '예시 쇼핑몰 프로젝트',
    '550e8400-e29b-41d4-a716-446655440000',
    '{"widget_position": "bottom-right", "primary_color": "#3B82F6"}'::jsonb
  );

-- 샘플 피드백 (프로젝트 연결)
INSERT INTO feedbacks (project_id, content, page_url, status)
VALUES
  (
    '750e8400-e29b-41d4-a716-446655440002',
    '결제 페이지에서 카드 번호 입력란이 보이지 않습니다',
    'https://example.com/checkout',
    'pending'
  );
```

---

## 7. 유용한 쿼리

### 7.1 통계 쿼리

```sql
-- 상태별 피드백 수
SELECT status, COUNT(*) as count
FROM feedbacks
GROUP BY status;

-- 일별 피드백 수
SELECT DATE(created_at) as date, COUNT(*) as count
FROM feedbacks
WHERE created_at >= NOW() - INTERVAL '30 days'
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- 페이지별 피드백 수 (Top 10)
SELECT page_url, COUNT(*) as feedback_count
FROM feedbacks
GROUP BY page_url
ORDER BY feedback_count DESC
LIMIT 10;
```

### 7.2 프로젝트별 통계 (Phase 2)

```sql
-- 프로젝트별 피드백 상태 통계
SELECT
  p.name as project_name,
  f.status,
  COUNT(*) as count
FROM projects p
LEFT JOIN feedbacks f ON p.id = f.project_id
GROUP BY p.name, f.status
ORDER BY p.name, f.status;
```

---

## 8. 마이그레이션 전략

### 8.1 Phase 1 → Phase 2 마이그레이션

```sql
-- 1. 새 테이블 생성 (users, projects, etc.)
-- 2. 기존 feedbacks에 project_id 컬럼 추가
ALTER TABLE feedbacks ADD COLUMN project_id UUID REFERENCES projects(id);

-- 3. 기본 프로젝트 생성 및 기존 피드백 연결
INSERT INTO projects (id, name, owner_id)
VALUES ('default-project-id', 'Legacy Feedbacks', 'default-user-id');

UPDATE feedbacks
SET project_id = 'default-project-id'
WHERE project_id IS NULL;

-- 4. project_id를 NOT NULL로 변경
ALTER TABLE feedbacks ALTER COLUMN project_id SET NOT NULL;
```

---

## 9. 백업 및 복구

### 9.1 Supabase 자동 백업
Supabase Pro 플랜 이상에서 자동 백업 지원:
- 매일 자동 백업
- 7일 보관 (Pro), 30일 (Team)

### 9.2 수동 백업
```bash
# pg_dump를 통한 수동 백업
pg_dump -h db.[PROJECT_ID].supabase.co \
  -U postgres \
  -d postgres \
  -F c \
  -f backup_$(date +%Y%m%d).dump
```

---

## 10. 성능 최적화 체크리스트

- [x] 자주 조회되는 컬럼에 인덱스 생성 (created_at, status, project_id)
- [x] JSONB 컬럼 사용으로 스키마 유연성 확보
- [x] RLS 정책으로 보안과 성능 균형
- [ ] Connection Pooling 설정 (Supabase 자동 제공)
- [ ] 대량 데이터 처리 시 파티셔닝 고려 (1만 건 이상)

---

## 11. 다음 문서
- [API 명세서](../api/API_SPEC.md)
- [기술 아키텍처](./ARCHITECTURE.md)
- [개발 로드맵](../planning/ROADMAP.md)
