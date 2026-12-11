"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  Check,
  ClipboardCheck,
  ExternalLink,
  MapPin,
  MessageSquare,
  Star,
} from "lucide-react";
import { useHairStore } from "@/context/hair-store";
import { formatHairShort } from "@/lib/hair-matching";
import { FactReportCard } from "@/components/fact-report-card";
import { MatchBadge } from "@/components/hair-badge";
import { PreConsultSheet } from "@/components/pre-consult-sheet";
import { WorkVisual } from "@/components/work-visual";
import type { Designer, HairWork, NoticeType } from "@/types/hair";

const NOTICE_BADGES: Record<
  NoticeType,
  { label: string; className: string }
> = {
  open_slot: { label: "빈 타임", className: "bg-[#EBF6F1] text-[#1D6F52]" },
  day_off: { label: "휴무 안내", className: "bg-[#FDF5E7] text-[#A86416]" },
  relocation: { label: "근무지 이동", className: "bg-[#EEF0FA] text-[#3949AB]" },
  general: { label: "손질 팁", className: "bg-[#F3F1EC] text-[#63605A]" },
};

export function DesignerDetailView({
  designer,
  works,
}: {
  designer: Designer;
  works: HairWork[];
}) {
  const { hairProfile, followedDesignerIds, toggleFollowDesigner } =
    useHairStore();
  const [tab, setTab] = useState<"works" | "notices">("works");
  const [consultOpen, setConsultOpen] = useState(false);

  const isFollowed = followedDesignerIds.includes(designer.id);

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
          onClick={() => toggleFollowDesigner(designer.id)}
          aria-pressed={isFollowed}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
            isFollowed
              ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
              : "border-[#ECE9E2] bg-white text-[#63605A]"
          }`}
        >
          <Star
            className={`h-3.5 w-3.5 ${isFollowed ? "fill-[#C85A32]" : ""}`}
          />
          {isFollowed ? "내 단골" : "단골 등록"}
        </button>
      </header>

      <div className="space-y-4 px-4 py-4">
        <section className="rounded-2xl border border-[#ECE9E2] bg-white p-4">
          <div className="flex items-start gap-3.5">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#ECE9E2] bg-[#FAF6F0]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={designer.avatarUrl}
                alt={designer.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <h1 className="text-lg font-bold text-[#1C1B19]">
                  {designer.name}
                </h1>
                {designer.verified ? (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#EEF0FA] px-2 py-0.5 text-[10px] font-semibold text-[#3949AB]">
                    <BadgeCheck className="h-3 w-3" />
                    현직 인증
                  </span>
                ) : null}
              </div>
              <p className="mt-0.5 text-xs font-medium text-[#63605A]">
                {designer.title} · 경력 {designer.careerYears}년
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#969188]">
                <MapPin className="h-3.5 w-3.5 text-[#C85A32]" />
                {designer.area} · {designer.salonName}
              </p>
            </div>
          </div>

          <div className="mt-3.5 rounded-xl bg-[#FAF6F0] p-3">
            <p className="text-[11px] font-bold text-[#C85A32]">
              이런 고민일 때 오세요
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#1C1B19]">
              {designer.customerPitch}
            </p>
            <ul className="mt-2 space-y-1">
              {designer.recommendFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-[11px] text-[#63605A]"
                >
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#1D6F52]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#63605A]">
            {designer.bio}
          </p>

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

          <div className="mt-4 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href={`/messages?designer=${designer.id}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1C1B19] py-3 text-xs font-semibold text-white"
              >
                <MessageSquare className="h-4 w-4" />
                1:1 메시지
              </Link>
              <button
                type="button"
                onClick={() => setConsultOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] py-3 text-xs font-semibold text-[#1C1B19]"
              >
                <ClipboardCheck className="h-4 w-4 text-[#1D6F52]" />
                사전 문의 카드
              </button>
            </div>
            <a
              href={designer.naverBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#1D6F52]/25 bg-[#EBF6F1] py-2.5 text-xs font-semibold text-[#1D6F52]"
            >
              네이버 예약하기
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <p className="mt-2 text-center text-[11px] text-[#969188]">
            매장 예약·결제는 기존 네이버 예약 시스템을 그대로 사용합니다.
          </p>
        </section>

        <FactReportCard report={designer.factReport} />

        <div>
          <div
            role="tablist"
            aria-label="디자이너 정보 탭"
            className="grid grid-cols-2 rounded-xl bg-[#F3F1EC] p-1 text-xs font-semibold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "works"}
              onClick={() => setTab("works")}
              className={`rounded-lg py-1.5 transition-colors ${
                tab === "works"
                  ? "bg-white text-[#1C1B19] shadow-xs"
                  : "text-[#63605A]"
              }`}
            >
              대표 스타일 ({works.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "notices"}
              onClick={() => setTab("notices")}
              className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 transition-colors ${
                tab === "notices"
                  ? "bg-white text-[#1C1B19] shadow-xs"
                  : "text-[#63605A]"
              }`}
            >
              <Bell className="h-3.5 w-3.5 text-[#A86416]" />
              단골 공지 ({designer.notices.length})
            </button>
          </div>

          {tab === "works" ? (
            <div className="mt-3 grid grid-cols-2 gap-3">
              {works.map((work) => (
                <Link
                  key={work.id}
                  href={`/works/${work.id}`}
                  className="overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white"
                >
                  <div className="relative">
                    <WorkVisual
                      preset={work.visualPreset}
                      imageUrl={work.imageUrl}
                      alt={work.title}
                      variant="card"
                    />
                    <span
                      className={`absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        work.isHandDryOnly
                          ? "bg-[#EBF6F1] text-[#1D6F52]"
                          : "bg-white/90 text-[#63605A]"
                      }`}
                    >
                      {work.stylingLabel}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <div className="mb-1">
                      <MatchBadge
                        userProfile={hairProfile}
                        targetProfile={work.customerHair}
                      />
                    </div>
                    <p className="line-clamp-2 text-xs font-semibold text-[#1C1B19]">
                      {work.title}
                    </p>
                    <p className="mt-1 truncate text-[11px] text-[#63605A]">
                      {formatHairShort(work.customerHair)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-3 space-y-2.5">
              {designer.notices.map((notice) => {
                const badge = NOTICE_BADGES[notice.type];
                return (
                  <article
                    key={notice.id}
                    className="rounded-2xl border border-[#ECE9E2] bg-white p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-[11px] text-[#969188]">
                        {notice.dateLabel}
                      </span>
                    </div>
                    <h2 className="mt-2 text-sm font-bold text-[#1C1B19]">
                      {notice.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#63605A]">
                      {notice.body}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {consultOpen ? (
        <PreConsultSheet
          designer={designer}
          isOpen={consultOpen}
          onClose={() => setConsultOpen(false)}
        />
      ) : null}
    </div>
  );
}
