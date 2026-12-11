"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  BadgeCheck,
  Bell,
  ClipboardCheck,
  ExternalLink,
  MessageCircle,
  Send,
  Sparkles,
  Star,
} from "lucide-react";
import {
  MOKDONG_DESIGNERS,
  MOKDONG_VISIT_SUMMARIES,
  getCurrentCustomer,
} from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import { formatHairShort } from "@/lib/hair-matching";
import { PreConsultSheet } from "@/components/pre-consult-sheet";
import type { Designer, DirectMessage, NoticeType } from "@/types/hair";

const NOTICE_BADGES: Record<
  NoticeType,
  { label: string; className: string }
> = {
  open_slot: { label: "빈 타임", className: "bg-[#EBF6F1] text-[#1D6F52]" },
  day_off: { label: "휴무 안내", className: "bg-[#FDF5E7] text-[#A86416]" },
  relocation: { label: "근무지 이동", className: "bg-[#EEF0FA] text-[#3949AB]" },
  general: { label: "손질 팁", className: "bg-[#F3F1EC] text-[#63605A]" },
};

const QUICK_MESSAGE_TEMPLATES = [
  {
    label: "집 손질 질문",
    text: "집에서 말릴 때 손질 방법 하나만 여쭤봐도 될까요?",
  },
  {
    label: "빈 타임 문의",
    text: "이번 주에 시술 가능한 빈 타임이 있을까요?",
  },
  {
    label: "다듬기·재방문",
    text: "지난번 시술 자리 잡혀서 기장만 살짝 다듬으러 가고 싶어요!",
  },
] as const;

function sortDesignersForSwitcher(
  designers: Designer[],
  followedIds: string[],
): Designer[] {
  return [...designers].sort((a, b) => {
    const aFollowed = followedIds.includes(a.id) ? 0 : 1;
    const bFollowed = followedIds.includes(b.id) ? 0 : 1;
    if (aFollowed !== bFollowed) return aFollowed - bFollowed;
    const aVisits = MOKDONG_VISIT_SUMMARIES[a.id]?.visitCount ?? 0;
    const bVisits = MOKDONG_VISIT_SUMMARIES[b.id]?.visitCount ?? 0;
    return bVisits - aVisits;
  });
}

function MessageBubble({
  msg,
  designer,
}: {
  msg: DirectMessage;
  designer: Designer;
}) {
  if (msg.kind === "visit_note") {
    return (
      <div className="rounded-2xl border border-[#ECE9E2] bg-[#FAF6F0] px-3.5 py-2.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-[#C85A32]">최근 방문 시술 노트</span>
          <span className="text-[10px] text-[#969188]">{msg.createdLabel}</span>
        </div>
        <p className="mt-1 leading-relaxed text-[#1C1B19]">{msg.body}</p>
      </div>
    );
  }

  if (msg.kind === "consult_card" && msg.consultSummary) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm border border-[#1D6F52]/25 bg-[#EBF6F1] p-3 text-xs">
          <div className="flex items-center justify-between gap-3 border-b border-[#1D6F52]/15 pb-1.5">
            <span className="inline-flex items-center gap-1 font-bold text-[#1D6F52]">
              <ClipboardCheck className="h-3.5 w-3.5" />
              사전 문의 카드 · {msg.consultSummary.desiredCategory}
            </span>
            <span className="text-[10px] text-[#1D6F52]/80">
              {msg.createdLabel}
            </span>
          </div>
          <p className="mt-2 text-[11px] font-semibold text-[#C85A32]">
            {msg.consultSummary.hairSummary}
          </p>
          <p className="mt-1 text-[11px] text-[#63605A]">
            이력: {msg.consultSummary.historyFlags.join(", ")} ·{" "}
            {msg.consultSummary.preferredWindow}
          </p>
          <p className="mt-1.5 rounded-lg bg-white/80 px-2.5 py-1.5 text-[11px] text-[#1C1B19]">
            {msg.body}
          </p>
        </div>
      </div>
    );
  }

  if (msg.sender === "designer") {
    return (
      <div className="flex items-start gap-2">
        <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#ECE9E2] bg-[#FAF6F0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={designer.avatarUrl}
            alt={designer.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="max-w-[78%] space-y-1">
          <span className="text-[10px] font-semibold text-[#63605A]">
            {designer.name} {designer.title.split("·")[0].trim()}
          </span>
          <div className="rounded-2xl rounded-tl-sm border border-[#ECE9E2] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#1C1B19] shadow-2xs">
            {msg.body}
          </div>
          <span className="block text-[10px] text-[#969188]">
            {msg.createdLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end">
      <div className="max-w-[78%] rounded-2xl rounded-tr-sm bg-[#1C1B19] px-3.5 py-2.5 text-xs leading-relaxed text-white">
        {msg.body}
      </div>
      <span className="mt-1 text-[10px] text-[#969188]">
        {msg.createdLabel}
      </span>
    </div>
  );
}

export function MessagesView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const designerParam = searchParams.get("designer");

  const {
    hairProfile,
    followedDesignerIds,
    messagesByDesigner,
    toggleFollowDesigner,
    sendDirectMessage,
    openProfileSheet,
  } = useHairStore();

  const currentCustomer = getCurrentCustomer();

  const sortedDesigners = useMemo(
    () => sortDesignersForSwitcher(MOKDONG_DESIGNERS, followedDesignerIds),
    [followedDesignerIds],
  );

  const activeDesigner = useMemo(() => {
    if (designerParam) {
      const matched = MOKDONG_DESIGNERS.find((d) => d.id === designerParam);
      if (matched) return matched;
    }
    return sortedDesigners[0] ?? MOKDONG_DESIGNERS[0];
  }, [designerParam, sortedDesigners]);

  const [draftMessage, setDraftMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [consultOpen, setConsultOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isRegular = followedDesignerIds.includes(activeDesigner.id);
  const visitSummary = MOKDONG_VISIT_SUMMARIES[activeDesigner.id];
  const latestNotice = activeDesigner.notices[0];
  const threadMessages = messagesByDesigner[activeDesigner.id] ?? [];

  const selectDesigner = (designerId: string) => {
    setFormError(null);
    router.replace(`/messages?designer=${designerId}`, { scroll: false });
  };

  const fillDraftAndFocus = (text: string) => {
    setDraftMessage(text);
    setFormError(null);
    inputRef.current?.focus();
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftMessage.trim()) {
      setFormError("보낼 메시지를 입력해 주세요.");
      return;
    }
    sendDirectMessage({
      designerId: activeDesigner.id,
      body: draftMessage,
    });
    setDraftMessage("");
    setFormError(null);
  };

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 pt-3 pb-2.5 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-bold text-[#1C1B19]">메시지</h1>
            <p className="text-[11px] text-[#63605A]">
              자주 가는 단골 디자이너와 손질·일정을 바로 나누는 창구
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-[#FDF0EB] px-2.5 py-1 text-[10px] font-semibold text-[#C85A32]">
            {currentCustomer.name}님 로그인
          </span>
        </div>

        <div
          role="tablist"
          aria-label="디자이너 대화방 선택"
          className="no-scrollbar mt-2.5 flex gap-1.5 overflow-x-auto pb-0.5"
        >
          {sortedDesigners.map((designer) => {
            const active = designer.id === activeDesigner.id;
            const regular = followedDesignerIds.includes(designer.id);
            return (
              <button
                key={designer.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectDesigner(designer.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#1C1B19] text-white"
                    : "border border-[#ECE9E2] bg-white text-[#63605A]"
                }`}
              >
                {regular ? (
                  <Star
                    className={`h-3 w-3 ${
                      active
                        ? "fill-[#F5B041] text-[#F5B041]"
                        : "fill-[#C85A32] text-[#C85A32]"
                    }`}
                  />
                ) : null}
                <span>
                  {designer.name} {designer.title.split("·")[0].trim()}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="space-y-3 px-4 pt-3 pb-4">
        <section className="overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white shadow-2xs">
          <div className="flex items-start justify-between gap-2.5 p-3.5">
            <Link
              href={`/designers/${activeDesigner.id}`}
              className="flex min-w-0 items-center gap-2.5"
            >
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-[#ECE9E2] bg-[#FAF6F0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeDesigner.avatarUrl}
                  alt={activeDesigner.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <h2 className="text-sm font-bold text-[#1C1B19]">
                    {activeDesigner.name}
                  </h2>
                  {activeDesigner.verified ? (
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#3949AB]" />
                  ) : null}
                  {visitSummary ? (
                    <span className="rounded-full bg-[#FDF0EB] px-1.5 py-0.5 text-[10px] font-semibold text-[#C85A32]">
                      {visitSummary.visitCount}회 방문 단골
                    </span>
                  ) : null}
                </div>
                <p className="truncate text-[11px] text-[#63605A]">
                  {activeDesigner.area} · {activeDesigner.salonName}
                </p>
              </div>
            </Link>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleFollowDesigner(activeDesigner.id)}
                aria-pressed={isRegular}
                aria-label={
                  isRegular
                    ? `${activeDesigner.name} 디자이너 단골 해제`
                    : `${activeDesigner.name} 디자이너 단골 등록`
                }
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  isRegular
                    ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
                    : "border-[#ECE9E2] bg-white text-[#63605A]"
                }`}
              >
                <Star
                  className={`h-3 w-3 ${isRegular ? "fill-[#C85A32]" : ""}`}
                />
                {isRegular ? "내 단골" : "단골 등록"}
              </button>
              <a
                href={activeDesigner.naverBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#1C1B19] px-2.5 py-1 text-[11px] font-semibold text-white"
              >
                예약
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-[#ECE9E2] bg-[#FAF9F6] px-3.5 py-2 text-[11px]">
            <div className="flex min-w-0 items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C85A32]" />
              <span className="shrink-0 font-semibold text-[#1C1B19]">
                공유 모질
              </span>
              <span className="truncate font-medium text-[#C85A32]">
                {hairProfile ? formatHairShort(hairProfile) : "미설정"}
              </span>
            </div>
            <button
              type="button"
              onClick={openProfileSheet}
              className="shrink-0 font-semibold text-[#63605A] underline underline-offset-2"
            >
              변경
            </button>
          </div>

          {latestNotice ? (
            <div className="flex items-center justify-between gap-2 border-t border-[#ECE9E2] bg-[#FDF5E7]/70 px-3.5 py-2 text-[11px]">
              <div className="flex min-w-0 items-center gap-1.5">
                <Bell className="h-3.5 w-3.5 shrink-0 text-[#A86416]" />
                <span className="shrink-0 font-semibold text-[#A86416]">
                  [{NOTICE_BADGES[latestNotice.type].label}]
                </span>
                <span className="truncate text-[#1C1B19]">
                  {latestNotice.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  fillDraftAndFocus(
                    `'${latestNotice.title}' 공지 보고 연락드려요! 일정 조율 가능할까요?`,
                  )
                }
                className="shrink-0 font-semibold text-[#C85A32]"
              >
                이 소식 문의
              </button>
            </div>
          ) : null}
        </section>

        <section
          aria-label={`${activeDesigner.name} 디자이너 대화 내용`}
          className="space-y-3 rounded-2xl border border-[#ECE9E2] bg-white p-3.5"
        >
          {threadMessages.length === 0 ? (
            <div className="py-8 text-center">
              <MessageCircle className="mx-auto h-7 w-7 text-[#C85A32]" />
              <p className="mt-2 text-xs font-bold text-[#1C1B19]">
                {activeDesigner.name} 디자이너와의 첫 대화방
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#63605A]">
                시술 전 내 모질에 맞는지, 집에서 손질이 어렵진 않은지 먼저
                편하게 물어보세요.
              </p>
            </div>
          ) : (
            threadMessages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} designer={activeDesigner} />
            ))
          )}
        </section>

        <div className="space-y-2.5 rounded-2xl border border-[#ECE9E2] bg-white p-3">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
            {QUICK_MESSAGE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.label}
                type="button"
                onClick={() => fillDraftAndFocus(tpl.text)}
                className="shrink-0 rounded-full border border-[#ECE9E2] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-semibold text-[#63605A] hover:border-[#C85A32]/40 hover:text-[#1C1B19]"
              >
                {tpl.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#1D6F52]/30 bg-[#EBF6F1] px-2.5 py-1 text-[11px] font-semibold text-[#1D6F52]"
            >
              <ClipboardCheck className="h-3 w-3" />
              사전 문의 카드
            </button>
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2">
            <label htmlFor="dm-message-input" className="sr-only">
              메시지 입력
            </label>
            <input
              ref={inputRef}
              id="dm-message-input"
              type="text"
              value={draftMessage}
              aria-invalid={formError !== null}
              onChange={(e) => {
                setDraftMessage(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder={`${activeDesigner.name} 디자이너에게 메시지 남기기`}
              className="flex-1 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] px-3 py-2.5 text-xs text-[#1C1B19] placeholder:text-[#969188] focus:border-[#1C1B19] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="메시지 보내기"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1C1B19] text-white"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          {formError ? (
            <p
              role="alert"
              className="rounded-lg bg-[#FDF0EB] px-2.5 py-1.5 text-[11px] font-medium text-[#C85A32]"
            >
              {formError}
            </p>
          ) : null}
        </div>
      </div>

      {consultOpen ? (
        <PreConsultSheet
          designer={activeDesigner}
          isOpen={consultOpen}
          onClose={() => setConsultOpen(false)}
        />
      ) : null}
    </div>
  );
}
