import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const configured = isSupabaseConfigured();

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
          Next.js + Supabase Starter
        </span>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900">
          새 서비스 템플릿이 준비되었습니다
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          기존 코드를 정리하고 로그인·결제 기능이 없는 공개형 Next.js (App Router) + TypeScript +
          Tailwind CSS + Supabase 기본 구조로 초기화했습니다.
        </p>

        <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-neutral-700">Supabase 환경 변수 상태</span>
            <span
              className={
                configured
                  ? "font-medium text-emerald-700"
                  : "font-medium text-amber-700"
              }
            >
              {configured ? "설정됨 (Configured)" : "미설정 (Unconfigured)"}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-neutral-500">
            실제 연결 상태는 헬스 체크 API에서 확인할 수 있습니다.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/api/health"
            className="inline-flex items-center rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            /api/health 확인하기
          </Link>
        </div>
      </div>
    </main>
  );
}
