"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, ClipboardCheck, X } from "lucide-react";
import { useHairStore } from "@/context/hair-store";
import { HairProfileEditor } from "@/components/hair-profile-sheet";
import {
  DEFAULT_HAIR_PROFILE,
  PROCEDURE_CATEGORIES,
  formatHairSummary,
} from "@/lib/hair-matching";
import type {
  Designer,
  HairProfile,
  PreConsultInquiry,
  ProcedureCategory,
} from "@/types/hair";

const HISTORY_FLAG_OPTIONS = [
  "탈색 이력",
  "블랙·어두운 염색",
  "셀프 염색",
  "매직·볼륨매직",
  "최근 1년 이력 없음",
];

const PREFERRED_WINDOWS = [
  "평일 낮 (11시~16시)",
  "평일 저녁 (18시 이후)",
  "주말 오전",
  "주말 오후",
];

export function PreConsultSheet({
  designer,
  initialCategory,
  isOpen,
  onClose,
}: {
  designer: Designer;
  initialCategory?: ProcedureCategory;
  isOpen: boolean;
  onClose: () => void;
}) {
  const { hairProfile, submitInquiry } = useHairStore();

  const [draftHair, setDraftHair] = useState<HairProfile>(
    hairProfile ?? DEFAULT_HAIR_PROFILE,
  );
  const [showHairEdit, setShowHairEdit] = useState(false);
  const [category, setCategory] = useState<ProcedureCategory>(
    initialCategory ?? "커트",
  );
  const [historyFlags, setHistoryFlags] = useState<string[]>([
    "최근 1년 이력 없음",
  ]);
  const [preferredWindow, setPreferredWindow] = useState<string>(
    PREFERRED_WINDOWS[0],
  );
  const [memo, setMemo] = useState("");
  const [submittedCard, setSubmittedCard] = useState<PreConsultInquiry | null>(
    null,
  );

  const handleClose = useCallback(() => {
    setSubmittedCard(null);
    setShowHairEdit(false);
    setMemo("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose, isOpen]);

  if (!isOpen) return null;

  const toggleFlag = (flag: string) => {
    if (flag === "최근 1년 이력 없음") {
      setHistoryFlags(["최근 1년 이력 없음"]);
      return;
    }

    setHistoryFlags((prev) => {
      const cleaned = prev.filter((item) => item !== "최근 1년 이력 없음");
      if (cleaned.includes(flag)) {
        const next = cleaned.filter((item) => item !== flag);
        return next.length === 0 ? ["최근 1년 이력 없음"] : next;
      }
      return [...cleaned, flag];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = submitInquiry({
      designerId: designer.id,
      designerName: designer.name,
      hairProfile: draftHair,
      desiredCategory: category,
      historyFlags,
      preferredWindow,
      memo,
    });
    setSubmittedCard(created);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pre-consult-title"
    >
      <div
        className="max-h-[90dvh] w-full max-w-[480px] overflow-y-auto rounded-t-3xl bg-[#FAF9F6] p-5 shadow-xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D6F52]">
              <ClipboardCheck className="h-3.5 w-3.5" />
              정형화 사전 문의 카드
            </span>
            <h2
              id="pre-consult-title"
              className="mt-0.5 text-lg font-bold text-[#1C1B19]"
            >
              {designer.name} {designer.title.split("·")[0].trim()}에게 사전
              모질 전달
            </h2>
            <p className="mt-1 text-xs text-[#63605A]">
              시술 중 긴 카톡 대신 4축 모질과 시술 이력만 깔끔하게 전달해
              실패와 추가 금액 변수를 줄입니다.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-1.5 text-[#63605A] hover:bg-[#ECE9E2]/60"
            aria-label="닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submittedCard ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-[#1D6F52]/25 bg-[#EBF6F1] p-4">
              <div className="flex items-center gap-2 text-[#1D6F52]">
                <CheckCircle2 className="h-5 w-5" />
                <p className="text-sm font-bold">사전 문의 카드가 저장되었습니다</p>
              </div>
              <p className="mt-1 text-xs text-[#1D6F52]/90">
                디자이너에게 아래 규격 카드로 전달되며, 실제 예약 일정 확정은
                네이버 예약에서 바로 진행할 수 있습니다.
              </p>
            </div>

            <div className="rounded-2xl border border-[#ECE9E2] bg-white p-4 text-xs">
              <div className="flex items-center justify-between border-b border-[#ECE9E2] pb-2">
                <span className="font-semibold text-[#1C1B19]">
                  {submittedCard.designerName} 디자이너 ·{" "}
                  {submittedCard.desiredCategory}
                </span>
                <span className="text-[#969188]">
                  {submittedCard.createdAtLabel}
                </span>
              </div>
              <dl className="mt-3 space-y-2">
                <div>
                  <dt className="text-[11px] text-[#969188]">전달된 모질</dt>
                  <dd className="mt-0.5 font-medium text-[#C85A32]">
                    {formatHairSummary(submittedCard.hairProfile)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#969188]">
                    최근 1년 시술 이력
                  </dt>
                  <dd className="mt-0.5 text-[#1C1B19]">
                    {submittedCard.historyFlags.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#969188]">희망 방문 시간대</dt>
                  <dd className="mt-0.5 text-[#1C1B19]">
                    {submittedCard.preferredWindow}
                  </dd>
                </div>
                {submittedCard.memo ? (
                  <div>
                    <dt className="text-[11px] text-[#969188]">한 줄 메모</dt>
                    <dd className="mt-0.5 text-[#1C1B19]">
                      {submittedCard.memo}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>

            <div className="flex gap-2">
              <Link
                href={`/messages?designer=${designer.id}`}
                onClick={handleClose}
                className="flex-1 rounded-xl border border-[#ECE9E2] bg-white py-3 text-center text-xs font-semibold text-[#1C1B19]"
              >
                1:1 대화방에서 보기
              </Link>
              <a
                href={designer.naverBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl bg-[#1D6F52] py-3 text-center text-xs font-semibold text-white"
              >
                네이버 예약 이어가기 ↗
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="rounded-2xl border border-[#ECE9E2] bg-white p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1C1B19]">
                  1. 내 4축 모질 정보
                </span>
                <button
                  type="button"
                  aria-expanded={showHairEdit}
                  onClick={() => setShowHairEdit((prev) => !prev)}
                  className="text-xs font-medium text-[#C85A32]"
                >
                  {showHairEdit ? "접기" : "변경하기"}
                </button>
              </div>
              <p className="mt-1 text-xs font-medium text-[#C85A32]">
                {formatHairSummary(draftHair)}
              </p>
              {showHairEdit ? (
                <div className="mt-3 border-t border-[#ECE9E2] pt-3">
                  <HairProfileEditor value={draftHair} onChange={setDraftHair} />
                </div>
              ) : null}
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#1C1B19]">
                2. 희망 시술 종류
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {PROCEDURE_CATEGORIES.map((item) => {
                  const active = category === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(item)}
                      className={`rounded-xl border py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "border-[#1C1B19] bg-[#1C1B19] text-white"
                          : "border-[#ECE9E2] bg-white text-[#63605A]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#1C1B19]">
                3. 최근 1년 내 시술 이력 (중복 선택)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {HISTORY_FLAG_OPTIONS.map((flag) => {
                  const active = historyFlags.includes(flag);
                  return (
                    <button
                      key={flag}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleFlag(flag)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
                          : "border-[#ECE9E2] bg-white text-[#63605A]"
                      }`}
                    >
                      {flag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-[#1C1B19]">
                4. 희망 방문 시간대
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {PREFERRED_WINDOWS.map((slot) => {
                  const active = preferredWindow === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPreferredWindow(slot)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? "border-[#1C1B19] bg-[#1C1B19] text-white"
                          : "border-[#ECE9E2] bg-white text-[#63605A]"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="pre-consult-memo"
                  className="text-xs font-semibold text-[#1C1B19]"
                >
                  5. 한 줄 참고 메모 (선택)
                </label>
                <span className="text-[11px] text-[#969188] tabular-nums">
                  {memo.length}/100
                </span>
              </div>
              <textarea
                id="pre-consult-memo"
                value={memo}
                maxLength={100}
                rows={2}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="예: 귀 옆 잔머리가 습할 때 많이 떠요. 고데기 없이 말리고 싶습니다."
                className="w-full rounded-xl border border-[#ECE9E2] bg-white px-3 py-2 text-xs text-[#1C1B19] placeholder:text-[#969188] focus:border-[#1C1B19] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#1C1B19] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#33312D]"
            >
              사전 시술 문의 카드 보내기
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
