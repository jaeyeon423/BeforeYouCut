import { Suspense } from "react";
import { MyView } from "@/components/my-view";

export default function MyPage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-10 text-center text-xs text-[#969188]">
          마이 페이지를 불러오는 중...
        </div>
      }
    >
      <MyView />
    </Suspense>
  );
}
