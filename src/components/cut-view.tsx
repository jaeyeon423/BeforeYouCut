"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Bell,
  CheckCircle2,
  Heart,
  MapPin,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Star,
  Wind,
} from "lucide-react";
import {
  MOKDONG_DESIGNERS,
  MOKDONG_WORKS,
  getDesignerById,
} from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import {
  PROCEDURE_CATEGORIES,
  calculateHairMatch,
  formatHairShort,
} from "@/lib/hair-matching";
import { FactReportCard } from "@/components/fact-report-card";
import { MatchBadge } from "@/components/hair-badge";
import { WorkVisual } from "@/components/work-visual";
import type { NoticeType, ProcedureCategory } from "@/types/hair";

const NOTICE_BADGES: Record<
  NoticeType,
  { label: string; className: string }
> = {
  open_slot: { label: "빈 타임", className: "bg-[#EBF6F1] text-[#1D6F52]" },
  day_off: { label: "휴무 안내", className: "bg-[#FDF5E7] text-[#A86416]" },
  relocation: { label: "근무지 이동", className: "bg-[#EEF0FA] text-[#3949AB]" },
  general: { label: "손질 팁", className: "bg-[#F3F1EC] text-[#63605A]" },
};

function formatCompactPrice(priceRange: string): string {
  if (priceRange.includes("~")) {
    return `${priceRange.split("~")[0].trim()}~`;
  }
  return priceRange;
}

export function CutView({
  initialTab = "styles",
}: {
  initialTab?: "styles" | "designers";
}) {
  const {
    hairProfile,
    savedWorkIds,
    followedDesignerIds,
    toggleSaveWork,
    toggleFollowDesigner,
    openProfileSheet,
  } = useHairStore();

  const [tab, setTab] = useState<"styles" | "designers">(initialTab);
  const [handDryOnly, setHandDryOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<
    ProcedureCategory | "전체"
  >("전체");

  const filteredWorks = useMemo(() => {
    const base = MOKDONG_WORKS.filter((work) => {
      if (handDryOnly && !work.isHandDryOnly) return false;
      if (selectedCategory !== "전체" && work.category !== selectedCategory) {
        return false;
      }
      return true;
    });

    if (!hairProfile) return base;

    return [...base].sort(
      (a, b) =>
        calculateHairMatch(hairProfile, b.customerHair).similarityPct -
        calculateHairMatch(hairProfile, a.customerHair).similarityPct,
    );
  }, [hairProfile, handDryOnly, selectedCategory]);

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-bold text-[#1C1B19]">탐색</h1>
            <p className="text-[11px] text-[#63605A]">
              내 모질에 맞는 목동 스타일 {MOKDONG_WORKS.length}선 &amp;
              디자이너 {MOKDONG_DESIGNERS.length}인
            </p>
          </div>
          <button
            type="button"
            onClick={openProfileSheet}
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] font-semibold ${
              hairProfile
                ? "border-[#C85A32]/40 bg-[#FDF0EB] text-[#C85A32]"
                : "border-[#ECE9E2] bg-white text-[#1C1B19]"
            }`}
          >
            <Sparkles className="h-3 w-3 text-[#C85A32]" />
            {hairProfile ? "내 모질 ✓" : "내 모질 설정"}
          </button>
        </div>

        <div
          role="tablist"
          aria-label="탐색 메뉴"
          className="mt-3 grid grid-cols-2 rounded-xl bg-[#F3F1EC] p-1 text-xs font-semibold"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "styles"}
            onClick={() => setTab("styles")}
            className={`rounded-lg py-1.5 transition-colors ${
              tab === "styles"
                ? "bg-white text-[#1C1B19] shadow-xs"
                : "text-[#63605A]"
            }`}
          >
            스타일 고르기 ({MOKDONG_WORKS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "designers"}
            onClick={() => setTab("designers")}
            className={`rounded-lg py-1.5 transition-colors ${
              tab === "designers"
                ? "bg-white text-[#1C1B19] shadow-xs"
                : "text-[#63605A]"
            }`}
          >
            목동 디자이너 ({MOKDONG_DESIGNERS.length})
          </button>
        </div>
      </header>

      <div className="space-y-3.5 px-4 pt-3.5 pb-4">
        {tab === "styles" ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setHandDryOnly((prev) => !prev)}
                aria-pressed={handDryOnly}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  handDryOnly
                    ? "border-[#1D6F52] bg-[#EBF6F1] text-[#1D6F52]"
                    : "border-[#ECE9E2] bg-white text-[#63605A]"
                }`}
              >
                <Wind className="h-3.5 w-3.5" />
                100% 핸드드라이만
                {handDryOnly ? <CheckCircle2 className="h-3.5 w-3.5" /> : null}
              </button>

              <span className="text-[11px] text-[#969188] tabular-nums">
                {hairProfile ? "내 모질 유사순" : `총 ${filteredWorks.length}개`}
              </span>
            </div>

            <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
              {(["전체", ...PROCEDURE_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#1C1B19] text-white"
                        : "border border-[#ECE9E2] bg-white text-[#63605A]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {filteredWorks.length === 0 ? (
              <div className="rounded-2xl border border-[#ECE9E2] bg-white px-5 py-10 text-center">
                <p className="text-sm font-semibold text-[#1C1B19]">
                  선택한 조건의 스타일이 아직 준비 중이에요
                </p>
                <p className="mt-1 text-xs text-[#63605A]">
                  전체 시술을 보면 목동 디자이너 3인의 검증된 스타일을 확인할 수
                  있어요.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setHandDryOnly(false);
                    setSelectedCategory("전체");
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B19] px-4 py-2 text-xs font-semibold text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  필터 초기화
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {filteredWorks.map((work) => {
                  const designer = getDesignerById(work.designerId);
                  const isSaved = savedWorkIds.includes(work.id);

                  return (
                    <article
                      key={work.id}
                      className="overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white shadow-2xs"
                    >
                      <div className="relative">
                        <Link href={`/works/${work.id}`} className="block">
                          <WorkVisual
                            preset={work.visualPreset}
                            imageUrl={work.imageUrl}
                            alt={work.title}
                            variant="card"
                          />
                        </Link>
                        <span
                          className={`pointer-events-none absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold backdrop-blur-xs ${
                            work.isHandDryOnly
                              ? "bg-[#EBF6F1]/95 text-[#1D6F52]"
                              : "bg-white/90 text-[#63605A]"
                          }`}
                        >
                          {work.stylingLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleSaveWork(work.id)}
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? `${work.title} 스크랩 해제`
                              : `${work.title} 스크랩`
                          }
                          className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#63605A] shadow-xs"
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${
                              isSaved ? "fill-[#C85A32] text-[#C85A32]" : ""
                            }`}
                          />
                        </button>
                      </div>

                      <Link href={`/works/${work.id}`} className="block p-3">
                        <div className="mb-1.5 flex flex-wrap items-center gap-1">
                          {hairProfile ? (
                            <MatchBadge
                              userProfile={hairProfile}
                              targetProfile={work.customerHair}
                            />
                          ) : (
                            <span className="rounded-full bg-[#F3F1EC] px-2 py-0.5 text-[10px] font-medium text-[#63605A]">
                              {work.category}
                            </span>
                          )}
                          {work.relatedStoryId ? (
                            <span className="rounded-full bg-[#FDF0EB] px-1.5 py-0.5 text-[9px] font-semibold text-[#C85A32]">
                              사연 있음
                            </span>
                          ) : null}
                        </div>

                        <h2 className="line-clamp-2 text-[13px] font-bold leading-snug text-[#1C1B19]">
                          {work.title}
                        </h2>
                        <p className="mt-1 line-clamp-1 text-[11px] text-[#63605A]">
                          {formatHairShort(work.customerHair)}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between border-t border-[#ECE9E2] pt-2 text-[11px]">
                          <span className="truncate font-semibold text-[#1C1B19]">
                            {designer?.name} · {work.area}
                          </span>
                          <span className="shrink-0 text-[#969188]">
                            {formatCompactPrice(work.priceRange)}
                          </span>
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="space-y-3.5">
            {MOKDONG_DESIGNERS.map((designer) => {
              const followed = followedDesignerIds.includes(designer.id);
              const latestNotice = designer.notices[0];

              return (
                <article
                  key={designer.id}
                  className="overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={`/designers/${designer.id}`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[#ECE9E2] bg-[#FAF6F0]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={designer.avatarUrl}
                          alt={designer.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <h2 className="text-sm font-bold text-[#1C1B19]">
                            {designer.name}
                          </h2>
                          {designer.verified ? (
                            <BadgeCheck className="h-4 w-4 shrink-0 text-[#3949AB]" />
                          ) : null}
                          <span className="text-xs text-[#63605A]">
                            · {designer.careerYears}년차
                          </span>
                        </div>
                        <p className="truncate text-xs font-medium text-[#63605A]">
                          {designer.title}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 truncate text-[11px] text-[#969188]">
                          <MapPin className="h-3 w-3 shrink-0 text-[#C85A32]" />
                          {designer.area} · {designer.salonName}
                        </p>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleFollowDesigner(designer.id)}
                      aria-pressed={followed}
                      aria-label={
                        followed
                          ? `${designer.name} 디자이너 단골 해제`
                          : `${designer.name} 디자이너 단골 등록`
                      }
                      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        followed
                          ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
                          : "border-[#ECE9E2] bg-white text-[#63605A]"
                      }`}
                    >
                      <Star
                        className={`h-3 w-3 ${followed ? "fill-[#C85A32]" : ""}`}
                      />
                      {followed ? "내 단골" : "단골 등록"}
                    </button>
                  </div>

                  <div className="mt-3 rounded-xl bg-[#FAF6F0] px-3 py-2.5">
                    <p className="text-[10px] font-bold text-[#C85A32]">
                      이런 고민일 때 오세요
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#1C1B19]">
                      {designer.customerPitch}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {designer.specialties.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F3F1EC] px-2 py-0.5 text-[11px] font-medium text-[#63605A]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3">
                    <FactReportCard report={designer.factReport} compact />
                  </div>

                  {latestNotice ? (
                    <Link
                      href={`/messages?designer=${designer.id}`}
                      className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#FDF5E7]/80 px-3 py-2 text-xs"
                    >
                      <div className="flex min-w-0 items-center gap-1.5">
                        <Bell className="h-3.5 w-3.5 shrink-0 text-[#A86416]" />
                        <span className="shrink-0 font-semibold text-[#A86416]">
                          [{NOTICE_BADGES[latestNotice.type].label}]
                        </span>
                        <span className="truncate text-[#1C1B19]">
                          {latestNotice.title}
                        </span>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold text-[#C85A32]">
                        문의 →
                      </span>
                    </Link>
                  ) : null}

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Link
                      href={`/messages?designer=${designer.id}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1C1B19] py-2.5 text-xs font-semibold text-white"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      1:1 메시지
                    </Link>
                    <Link
                      href={`/designers/${designer.id}`}
                      className="inline-flex items-center justify-center rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] py-2.5 text-xs font-semibold text-[#1C1B19]"
                    >
                      프로필 · 팩트%
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
