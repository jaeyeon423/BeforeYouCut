"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  ChevronRight,
  Clock,
  ClipboardCheck,
  ExternalLink,
  Heart,
  MessageCircleHeart,
  MessageSquare,
  Sparkles,
  Wind,
} from "lucide-react";
import { getCustomerById } from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import {
  CURL_LABELS,
  DAMAGE_LABELS,
  DENSITY_LABELS,
  THICKNESS_LABELS,
  calculateHairMatch,
} from "@/lib/hair-matching";
import { WorkVisual } from "@/components/work-visual";
import { PreConsultSheet } from "@/components/pre-consult-sheet";
import {
  MIN_FACT_SAMPLE_COUNT,
  type Designer,
  type HairWork,
} from "@/types/hair";

const MATCH_BADGE_MAP = {
  exact: { label: "일치", className: "bg-[#EBF6F1] text-[#1D6F52]" },
  close: { label: "유사", className: "bg-[#FDF5E7] text-[#A86416]" },
  different: { label: "다름", className: "bg-[#F3F1EC] text-[#969188]" },
} as const;

export function WorkDetailView({
  work,
  designer,
}: {
  work: HairWork;
  designer: Designer;
}) {
  const { hairProfile, savedWorkIds, toggleSaveWork, openProfileSheet } =
    useHairStore();
  const [consultOpen, setConsultOpen] = useState(false);

  const isSaved = savedWorkIds.includes(work.id);
  const match = calculateHairMatch(hairProfile, work.customerHair);
  const relatedCustomer = work.customerId
    ? getCustomerById(work.customerId)
    : undefined;

  const axisRows = [
    {
      axis: "곱슬 정도",
      customerValue: CURL_LABELS[work.customerHair.curl],
      userValue: hairProfile ? CURL_LABELS[hairProfile.curl] : null,
      state: match.axisMatches.curl,
    },
    {
      axis: "모발 굵기",
      customerValue: THICKNESS_LABELS[work.customerHair.thickness],
      userValue: hairProfile ? THICKNESS_LABELS[hairProfile.thickness] : null,
      state: match.axisMatches.thickness,
    },
    {
      axis: "머리숱",
      customerValue: DENSITY_LABELS[work.customerHair.density],
      userValue: hairProfile ? DENSITY_LABELS[hairProfile.density] : null,
      state: match.axisMatches.density,
    },
    {
      axis: "손상·탈색",
      customerValue: DAMAGE_LABELS[work.customerHair.damage],
      userValue: hairProfile ? DAMAGE_LABELS[hairProfile.damage] : null,
      state: match.axisMatches.damage,
    },
  ];

  return (
    <div>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md">
        <Link
          href="/cut"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19]"
        >
          <ArrowLeft className="h-4 w-4" />
          탐색으로
        </Link>
        <button
          type="button"
          onClick={() => toggleSaveWork(work.id)}
          aria-pressed={isSaved}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
            isSaved
              ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
              : "border-[#ECE9E2] bg-white text-[#63605A]"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${isSaved ? "fill-[#C85A32]" : ""}`} />
          {isSaved ? "스크랩됨" : "스크랩"}
        </button>
      </header>

      <div className="relative">
        <WorkVisual
          preset={work.visualPreset}
          imageUrl={work.imageUrl}
          alt={work.title}
          variant="hero"
        />
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-xs ${
              work.isHandDryOnly
                ? "bg-[#EBF6F1] text-[#1D6F52]"
                : "bg-white text-[#63605A]"
            }`}
          >
            <Wind className="h-3.5 w-3.5" />
            {work.stylingLabel}
          </span>
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#1C1B19]">
            {work.area} · {work.category}
          </span>
        </div>
      </div>

      <div className="space-y-4 px-4 py-4">
        <div>
          <h1 className="text-lg font-bold leading-snug text-[#1C1B19]">
            {work.title}
          </h1>
          <p className="mt-1 text-xs font-medium text-[#C85A32]">
            {work.recommendedConcern}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#63605A]">
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#969188]" />
              약 {work.durationMinutes}분 소요
            </span>
            <span className="font-semibold text-[#1C1B19]">
              {work.priceRange}
            </span>
          </div>
        </div>

        {work.relatedStoryId ? (
          <Link
            href={`/lounge/${work.relatedStoryId}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#C85A32]/25 bg-[#FDF0EB]/70 p-3.5"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <MessageCircleHeart className="h-5 w-5 shrink-0 text-[#C85A32]" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#1C1B19]">
                  이 머리를 한{" "}
                  {relatedCustomer ? `'${relatedCustomer.name}'님` : "목동 이웃"}
                  의 실제 사연 보기
                </p>
                <p className="truncate text-[11px] text-[#63605A]">
                  집에서 직접 말려본 솔직 후기와 댓글 반응 확인하기
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#C85A32]" />
          </Link>
        ) : null}

        <section className="rounded-2xl border border-[#ECE9E2] bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#1C1B19]">
              내 모질 vs 고객 모질 비교
            </h2>
            {hairProfile ? (
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FDF0EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#C85A32] tabular-nums">
                4축 중 {match.matchedAxes}개 일치 ({match.similarityPct}%)
              </span>
            ) : (
              <button
                type="button"
                onClick={openProfileSheet}
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#C85A32]"
              >
                <Sparkles className="h-3.5 w-3.5" />내 모질 설정
              </button>
            )}
          </div>

          <div className="mt-3 divide-y divide-[#ECE9E2]">
            {axisRows.map((row) => {
              const badge = MATCH_BADGE_MAP[row.state];
              return (
                <div
                  key={row.axis}
                  className="flex items-center justify-between py-2 text-xs"
                >
                  <span className="text-[#63605A]">{row.axis}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#1C1B19]">
                      {row.customerValue}
                    </span>
                    {row.userValue ? (
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-3 rounded-2xl border border-[#ECE9E2] bg-white p-4">
          <div>
            <p className="text-[11px] font-semibold text-[#969188]">
              시술 전 모질 고민
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#1C1B19]">
              {work.beforeConcern}
            </p>
          </div>
          <div className="border-t border-[#ECE9E2] pt-3">
            <p className="text-[11px] font-semibold text-[#969188]">
              실제 시술 포인트
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#1C1B19]">
              {work.procedureSummary}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-[#1D6F52]/25 bg-[#EBF6F1] p-4">
          <p className="text-xs font-bold text-[#1D6F52]">
            집에서 말리는 89일 손질 팁
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#1C1B19]">
            {work.homeCareTip}
          </p>
        </section>

        <section className="rounded-2xl border border-[#ECE9E2] bg-white p-4">
          <Link
            href={`/designers/${designer.id}`}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-[#ECE9E2] bg-[#FAF6F0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={designer.avatarUrl}
                  alt={designer.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-[#1C1B19]">
                    {designer.name}
                  </span>
                  {designer.verified ? (
                    <BadgeCheck className="h-4 w-4 text-[#3949AB]" />
                  ) : null}
                  <span className="text-xs text-[#63605A]">
                    · 경력 {designer.careerYears}년
                  </span>
                </div>
                <p className="text-xs text-[#63605A]">
                  {designer.area} · {designer.salonName}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#1D6F52] tabular-nums">
                  {designer.factReport.sampleCount >= MIN_FACT_SAMPLE_COUNT
                    ? `손질 재현성 ${designer.factReport.reproducibilityPct}% · 가격 투명성 ${designer.factReport.priceTransparencyPct}%`
                    : `팩트 리포트 집계 중 (${designer.factReport.sampleCount}/${MIN_FACT_SAMPLE_COUNT}건)`}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-xs font-semibold text-[#63605A]">
              프로필 →
            </span>
          </Link>

          <div className="mt-3.5 grid grid-cols-3 gap-2">
            <Link
              href={`/messages?designer=${designer.id}`}
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#1C1B19] py-2.5 text-xs font-semibold text-white"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              1:1 메시지
            </Link>
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] py-2.5 text-xs font-semibold text-[#1C1B19]"
            >
              <ClipboardCheck className="h-3.5 w-3.5 text-[#1D6F52]" />
              문의 카드
            </button>
            <a
              href={designer.naverBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#1D6F52]/25 bg-[#EBF6F1] py-2.5 text-xs font-semibold text-[#1D6F52]"
            >
              네이버 예약
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </section>
      </div>

      {consultOpen ? (
        <PreConsultSheet
          designer={designer}
          initialCategory={work.category}
          isOpen={consultOpen}
          onClose={() => setConsultOpen(false)}
        />
      ) : null}
    </div>
  );
}
