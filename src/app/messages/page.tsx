import { Suspense } from "react";
import { MessagesView } from "@/components/messages-view";

export default function MessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-10 text-center text-xs text-[#969188]">
          메시지를 불러오는 중...
        </div>
      }
    >
      <MessagesView />
    </Suspense>
  );
}
