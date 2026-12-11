import { Suspense } from "react";
import { MyHairView } from "@/components/my-hair-view";

export default function MyHairPage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-10 text-center text-xs text-[#969188]">
          내 모질 정보를 불러오는 중...
        </div>
      }
    >
      <MyHairView />
    </Suspense>
  );
}
