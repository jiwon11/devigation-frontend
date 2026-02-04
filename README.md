# Devigation Frontend

> 개발자의 성장을 위한 로드맵 플랫폼 - 프론트엔드

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Supabase-Auth-3ECF8E?style=for-the-badge&logo=supabase" alt="Supabase" />
</p>

## 📋 프로젝트 소개

Devigation은 개발자들이 체계적으로 학습 경로를 설계하고, 기술 포스트를 작성하며, 커뮤니티와 함께 성장할 수 있는 플랫폼입니다.

### 주요 기능

- **로드맵 생성 & 관리**: 인터랙티브한 노드 기반 로드맵 에디터
- **기술 포스트**: 마크다운 기반 기술 블로그 작성
- **소셜 기능**: 팔로우, 좋아요, 댓글, Fork
- **활동 지표**: 레이더 차트 기반 활동 분석
- **실시간 기능**: 채팅, 알림

## 🛠 기술 스택

| 카테고리 | 기술 |
|---------|------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5.0+ (Strict Mode) |
| Styling | TailwindCSS 3.4, shadcn/ui |
| State | Zustand, TanStack Query |
| Auth | Supabase Auth (OAuth) |
| Realtime | Supabase Realtime |
| Editor | React Flow (로드맵), Tiptap (포스트) |
| Testing | Vitest, Playwright |

## 📁 프로젝트 구조

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # 인증 관련 페이지
│   │   ├── (main)/            # 메인 레이아웃
│   │   │   ├── roadmaps/      # 로드맵 페이지
│   │   │   ├── posts/         # 게시글 페이지
│   │   │   └── profile/       # 프로필 페이지
│   │   ├── api/               # API Routes
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                # shadcn/ui 컴포넌트
│   │   ├── roadmap/           # 로드맵 관련 컴포넌트
│   │   ├── post/              # 포스트 관련 컴포넌트
│   │   └── layout/            # 레이아웃 컴포넌트
│   ├── hooks/                  # 커스텀 훅
│   ├── lib/
│   │   ├── supabase/          # Supabase 클라이언트
│   │   └── utils/             # 유틸리티 함수
│   ├── stores/                 # Zustand 스토어
│   └── types/                  # TypeScript 타입 정의
├── public/                     # 정적 파일
├── tests/                      # 테스트 파일
└── package.json
```

## 🚀 시작하기

### 사전 요구사항

- Node.js 18.17+
- pnpm 8.0+
- Supabase 프로젝트

### 설치

```bash
# 저장소 클론
git clone https://github.com/jiwon11/devigation-frontend.git
cd devigation-frontend

# 의존성 설치
pnpm install

# 환경 변수 설정
cp .env.example .env.local
```

### 환경 변수

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 개발 서버 실행

```bash
pnpm dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 📜 스크립트

```bash
pnpm dev          # 개발 서버 실행
pnpm build        # 프로덕션 빌드
pnpm start        # 프로덕션 서버 실행
pnpm lint         # ESLint 검사
pnpm type-check   # TypeScript 타입 검사
pnpm test         # 테스트 실행
pnpm test:e2e     # E2E 테스트 실행
```

## 🎨 디자인 시스템

### 컬러 팔레트

| 이름 | 색상 | 용도 |
|------|------|------|
| Primary | `#2563EB` | 주요 액션, 링크 |
| Secondary | `#6366F1` | 보조 요소 |
| Success | `#10B981` | 성공 상태 |
| Warning | `#F59E0B` | 경고 |
| Error | `#EF4444` | 에러 |

## 🔗 관련 저장소

- [Backend Repository](https://github.com/jiwon11/devigation-backend)

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

MIT License - 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.

---

<p align="center">
  Made with ❤️ by Devigation Team
</p>
