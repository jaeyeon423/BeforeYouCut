"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Bell,
  Bookmark,
  CalendarClock,
  MapPin,
  MoveRight,
} from "lucide-react";
import { MOKDONG_DESIGNERS, getAllNotices } from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import { MOKDONG_AREAS } from "@/lib/hair-matching";
import { FactReportCard } from "@/components/fact-report-card";
import type { MokdongArea, NoticeType } from "@/types/hair";

const NOTICE_BADGES: Record<
  NoticeType,
  { label: string; className: string }
> = {
  open_slot: { label: "빈 타임", className: "bg-[#EBF6F1] text-[#1D6F52]" },
  day_off: { label: "휴무 안내", className: "bg-[#FDF5E7] text-[#A86416]" },
  relocation: { label: "근무지 이동", className: "bg-[#EEF0FA] text-[#3949AB]" },
  general: { label: "손질 팁", className: "bg-[#F3F1EC] text-[#63605A]" },
};

export function DesignersView() {
  const { followedDesignerIds, toggleFollowDesigner } = useHairStore();
  const [activeTab, setActiveTab] = useState<"list" | "notices">("list");
  const [selectedArea, setSelectedArea] = useState<MokdongArea | "전체">(
    "전체",
  );

  const filteredDesigners = useMemo(() => {
    if (selectedArea === "전체") return MOKDONG_DESIGNERS;
    return MOKDONG_DESIGNERS.filter((d) => d.area === selectedArea);
  }, [selectedArea]);

  const notices = useMemo(() => {
    const all = getAllNotices();
    if (selectedArea === "전체") return all;
    return all.filter((item) => item.designer.area === selectedArea);
  }, [selectedArea]);

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-[#1C1B19]">
              목동 디자이너 &amp; 단골 공지
            </h1>
            <p className="text-[11px] text-[#63605A]">
              매장이 아닌 디자이너 개인에게 평생 남는 팩트 평판
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#ECE9E2] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#63605A]">
            <MapPin className="h-3 w-3 text-[#C85A32]" />
            목동
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 rounded-xl bg-[#F3F1EC] p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab("list")}
            className={`rounded-lg py-1.5 transition-colors ${
              activeTab === "list"
                ? "bg-white text-[#1C1B19] shadow-xs"
                : "text-[#63605A]"
            }`}
          >
            목동 디자이너 ({filteredDesigners.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("notices")}
            className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 transition-colors ${
              activeTab === "notices"
                ? "bg-white text-[#1C1B19] shadow-xs"
                : "text-[#63605A]"
            }`}
          >
            <Bell className="h-3.5 w-3.5 text-[#A86416]" />
            단골 공지 피드 ({notices.length})
          </button>
        </div>
      </header>

      <div className="space-y-3 px-4 pt-3 pb-4">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
          {(["전체", ...MOKDONG_AREAS] as const).map((area) => {
            const active = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => setSelectedArea(area)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#1C1B19] text-white"
                    : "border border-[#ECE9E2] bg-white text-[#63605A]"
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>

        {activeTab === "list" ? (
          <div className="space-y-3">
            {filteredDesigners.map((designer) => {
              const followed = followedDesignerIds.includes(designer.id);
              const latestNotice = designer.notices[0];

              return (
                <article
                  key={designer.id}
                  className="rounded-2xl border border-[#ECE9E2] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={`/designers/${designer.id}`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                        style={{ backgroundColor: designer.avatarColor }}
                      >
                        {designer.name.slice(0, 1)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <h2 className="text-sm font-bold text-[#1C1B19]">
                            {designer.name}
                          </h2>
                          {designer.verified ? (
                            <BadgeCheck className="h-4 w-4 shrink-0 text-[#3949AB]" />
                          ) : null}
                          <span className="truncate text-xs text-[#63605A]">
                            · {designer.careerYears}년차
                          </span>
                        </div>
                        <p className="truncate text-xs font-medium text-[#63605A]">
                          {designer.title}
                        </p>
                        <p className="truncate text-[11px] text-[#969188]">
                          {designer.area} · {designer.salonName}
                        </p>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleFollowDesigner(designer.id)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        followed
                          ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
                          : "border-[#ECE9E2] bg-white text-[#63605A]"
                      }`}
                    >
                      <Bookmark
                        className={`h-3 w-3 ${followed ? "fill-[#C85A32]" : ""}`}
                      />
                      {followed ? "단골" : "단골 저장"}
                    </button>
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
                      href={`/designers/${designer.id}`}
                      className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#FDF5E7]/70 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="mr-1.5 font-semibold text-[#A86416]">
                          [{NOTICE_BADGES[latestNotice.type].label}]
                        </span>
                        <span className="truncate text-[#1C1B19]">
                          {latestNotice.title}
                        </span>
                      </div>
                      <MoveRight className="h-3.5 w-3.5 shrink-0 text-[#A86416]" />
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {notices.map((notice) => {
              const badge = NOTICE_BADGES[notice.type];
              return (
                <article
                  key={notice.id}
                  className="rounded-2xl border border-[#ECE9E2] bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-xs font-semibold text-[#1C1B19]">
                        {notice.designer.name} · {notice.designer.area}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#969188]">
                      <CalendarClock className="h-3 w-3" />
                      {notice.dateLabel}
                    </span>
                  </div>

                  <h2 className="mt-2 text-sm font-bold text-[#1C1B19]">
                    {notice.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#63605A]">
                    {notice.body}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-[#ECE9E2] pt-2.5 text-xs">
                    <span className="text-[11px] text-[#969188]">
                      {notice.designer.salonName}
                    </span>
                    <Link
                      href={`/designers/${notice.designer.id}`}
                      className="font-semibold text-[#C85A32]"
                    >
                      프로필 · 사전 문의 →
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
