# Web App Starter (Next.js + Supabase)

Next.js (App Router), TypeScript, Tailwind CSS, Supabase 기반의 새 서비스 스타터 템플릿입니다.

## 시작하기 / Getting Started

1. 의존성 설치 (`Install dependencies`):
   ```bash
   npm install
   ```

2. 환경 변수 설정 (`Environment variables`):
   - `.env.example`을 복사하여 `.env.local`을 생성하고 Supabase 값을 입력하거나, Vercel CLI로 동기화합니다 (`vercel env pull .env.local`).
   - Vercel에 배포할 때는 Vercel Supabase Marketplace 연동 환경 변수가 자동으로 사용됩니다.

3. 개발 서버 실행 (`Run development server`):
   ```bash
   npm run dev
   ```

## 스크립트 / Scripts

- `npm run dev`: 개발 서버 실행 (`http://localhost:3000`)
- `npm run build`: 프로덕션 빌드
- `npm run start`: 프로덕션 서버 실행
- `npm run lint`: ESLint 검사
- `npm run typecheck`: TypeScript 타입 검사
