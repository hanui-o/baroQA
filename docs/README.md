# 바로QA (BaroQA) - 프로젝트 문서

> 웹사이트에서 '바로' QA 피드백을 남기고, '바로바로' 처리하는 B2B SaaS 플랫폼

## 📚 문서 목차

### 1. 기획 문서 (Planning)
- **[PRD.md](./planning/PRD.md)** - 제품 요구사항 정의서
  - 프로젝트 비전 및 목표
  - 타깃 고객 분석
  - 경쟁사 분석 및 차별점
  - 핵심 기능 명세 (Phase 1 & 2)
  - 성공 지표 및 GTM 전략

- **[ROADMAP.md](./planning/ROADMAP.md)** - 개발 로드맵
  - Phase 1: MVP (7일 계획)
  - Phase 2: SaaS 베타 (4주 계획)
  - Phase 3: 정식 출시 (8주 계획)
  - 장기 로드맵 (6개월~1년)

### 2. 기술 문서 (Technical)
- **[ARCHITECTURE.md](./technical/ARCHITECTURE.md)** - 시스템 아키텍처
  - 전체 시스템 구조도
  - Phase 1 기술 스택 (Vanilla JS, Supabase)
  - Phase 2 기술 스택 (Next.js, TypeScript)
  - 보안 및 성능 최적화
  - 배포 전략

- **[DATABASE.md](./technical/DATABASE.md)** - 데이터베이스 설계
  - ERD (Entity Relationship Diagram)
  - 테이블 스키마 정의
  - RLS (Row Level Security) 정책
  - 인덱스 및 성능 최적화
  - 샘플 데이터 및 유용한 쿼리

### 3. API 문서 (API)
- **[API_SPEC.md](./api/API_SPEC.md)** - API 명세서
  - RESTful API 엔드포인트
  - 인증 방식 (Supabase Auth)
  - 요청/응답 예제
  - 에러 코드
  - JavaScript SDK 사용법

---

## 🚀 빠른 시작 가이드

### 기획자/PM이라면
1. [PRD.md](./planning/PRD.md)부터 읽어보세요
   - 프로젝트의 목표와 타깃 고객을 이해할 수 있습니다
2. [ROADMAP.md](./planning/ROADMAP.md)에서 개발 일정 확인
   - Phase별 마일스톤과 우선순위를 파악할 수 있습니다

### 개발자라면
1. [ARCHITECTURE.md](./technical/ARCHITECTURE.md)로 전체 구조 파악
   - 기술 스택과 시스템 설계를 이해할 수 있습니다
2. [DATABASE.md](./technical/DATABASE.md)에서 데이터 모델 확인
   - DB 스키마와 RLS 정책을 확인할 수 있습니다
3. [API_SPEC.md](./api/API_SPEC.md)에서 API 사용법 학습
   - 실제 코드 예제와 함께 API를 이해할 수 있습니다

### 투자자/파트너라면
1. [PRD.md](./planning/PRD.md)의 "프로젝트 비전" 섹션
   - 시장 기회와 차별점을 확인할 수 있습니다
2. [PRD.md](./planning/PRD.md)의 "성공 지표" 섹션
   - KPI와 목표 수치를 확인할 수 있습니다

---

## 📋 프로젝트 개요

### 핵심 가치 제안
기존 QA 프로세스의 문제:
- 피드백이 이메일, 카톡, 엑셀 등으로 파편화
- 개발자가 이슈 위치를 찾는데 시간 낭비
- 브라우저 환경 정보 누락으로 재현 불가

바로QA의 솔루션:
- `<script>` 한 줄로 위젯 삽입
- 웹사이트 위에서 직접 피드백 작성
- 자동으로 스크린샷, URL, 브라우저 정보 수집
- GitHub Issue 자동 연동

### 타깃 고객
- **Primary**: SI 업체, 웹 에이전시, 프리랜서 개발자
- **Secondary**: 클라이언트 담당자, 기획자, QA 인력

### 차별점
1. **압도적인 단순함**: 핵심 플로우에만 집중
2. **가격 경쟁력**: 글로벌 툴 대비 50% 저렴
3. **국내 최적화**: 한국어 UI, 카톡 알림, 국내 PG 결제

---

## 🏗️ 기술 스택

### Phase 1 MVP
```
Frontend (Widget):   Vanilla JavaScript, CSS
Backend:             Supabase (PostgreSQL + Auth + Storage)
Admin Dashboard:     HTML, Tailwind CSS, Supabase JS Client
Hosting:             Cloudflare Pages / Vercel
```

### Phase 2 SaaS
```
Frontend (Widget):   TypeScript, Lit (Web Components)
Web Dashboard:       Next.js 14, Tailwind CSS, shadcn/ui
Backend:             Supabase (Edge Functions)
Database:            PostgreSQL (Supabase)
Monitoring:          Sentry, Vercel Analytics
```

---

## 📊 주요 기능

### Phase 1 (MVP)
- ✅ 플로팅 버튼 위젯
- ✅ 피드백 입력 폼
- ✅ 자동 메타데이터 수집 (URL, 브라우저, 해상도)
- ✅ 관리자 대시보드 (목록 조회, 상태 변경, 삭제)

### Phase 2 (SaaS)
- 🔲 핀포인트 모드 (클릭한 위치에 메모)
- 🔲 스크린샷 자동 캡처
- 🔲 회원가입/로그인 (멀티테넌시)
- 🔲 프로젝트별 API Key 발급
- 🔲 칸반 보드 UI (드래그앤드롭)
- 🔲 GitHub Issue 자동 생성
- 🔲 Slack/카카오톡 알림
- 🔲 구독 결제 (토스페이먼츠)

---

## 📅 개발 일정

| Phase | 기간 | 목표 | 상태 |
|-------|------|------|------|
| Phase 1: MVP | 7일 | 자체 사용 가능한 최소 제품 | ⏳ 진행 예정 |
| Phase 2: SaaS 베타 | 4주 | 외부 사용자 온보딩 가능 | 📅 계획됨 |
| Phase 3: 정식 출시 | 8주 | 유료 고객 50개사 확보 | 📅 계획됨 |

**다음 마일스톤**: 7일 후 MVP 완성 🎯

---

## 🎯 성공 지표

### MVP 단계
- [ ] 본인 프로젝트에서 1주일 사용
- [ ] 실제 피드백 10건 이상 수집
- [ ] 클라이언트 만족도 확인

### 베타 단계
- [ ] 베타 테스터 10개 팀
- [ ] 총 피드백 100건 이상
- [ ] WAU 20명 이상

### 정식 출시 후 6개월
- [ ] 유료 고객 50개사
- [ ] MRR ₩1,000,000
- [ ] NPS 40 이상

---

## 📖 참고 자료

### 내부 문서
- [설치 가이드](./INSTALLATION.md) - 개발 환경 설정 (작성 예정)
- [기여 가이드](./CONTRIBUTING.md) - 오픈소스 기여 방법 (작성 예정)
- [변경 이력](./CHANGELOG.md) - 버전별 변경사항 (작성 예정)

### 외부 링크
- [Supabase 공식 문서](https://supabase.com/docs)
- [Next.js 공식 문서](https://nextjs.org/docs)
- [PostgreSQL 공식 문서](https://www.postgresql.org/docs/)

---

## 📞 문의

- **프로젝트 리드**: odada-o
- **이메일**: (추가 예정)
- **GitHub**: (추가 예정)

---

## 📝 라이선스

TBD (추후 결정)

---

## 🙏 감사의 말

이 프로젝트는 실제 SI 프로젝트에서 겪은 QA 커뮤니케이션의 어려움에서 출발했습니다.
모든 개발자와 클라이언트가 더 효율적으로 협업할 수 있기를 바랍니다.

---

**마지막 업데이트**: 2025-01-08
