"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Heart,
  MapPin,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Wind,
} from "lucide-react";
import { MOKDONG_WORKS, getDesignerById } from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import {
  CURL_LABELS,
  DAMAGE_LABELS,
  DENSITY_LABELS,
  MOKDONG_AREAS,
  PROCEDURE_CATEGORIES,
  THICKNESS_LABELS,
  calculateHairMatch,
  formatHairShort,
  formatHairSummary,
} from "@/lib/hair-matching";
import { MatchBadge } from "@/components/hair-badge";
import { WorkVisual } from "@/components/work-visual";
import type {
  CurlType,
  DamageType,
  DensityType,
  MokdongArea,
  ProcedureCategory,
  ThicknessType,
} from "@/types/hair";

type SortMode = "match" | "popular" | "recent";

export function ExploreView() {
  const { hairProfile, savedWorkIds, toggleSaveWork, openProfileSheet } =
    useHairStore();

  const [handDryOnly, setHandDryOnly] = useState(false);
  const [selectedArea, setSelectedArea] = useState<MokdongArea | "전체">(
    "전체",
  );
  const [selectedCategory, setSelectedCategory] = useState<
    ProcedureCategory | "전체"
  >("전체");
  const [sortMode, setSortMode] = useState<SortMode>("match");
  const [showManualFilter, setShowManualFilter] = useState(false);
  const [manualCurl, setManualCurl] = useState<CurlType | "all">("all");
  const [manualThickness, setManualThickness] = useState<ThicknessType | "all">(
    "all",
  );
  const [manualDensity, setManualDensity] = useState<DensityType | "all">(
    "all",
  );
  const [manualDamage, setManualDamage] = useState<DamageType | "all">("all");

  const activeManualCount = [
    manualCurl !== "all",
    manualThickness !== "all",
    manualDensity !== "all",
    manualDamage !== "all",
  ].filter(Boolean).length;

  const filteredWorks = useMemo(() => {
    const base = MOKDONG_WORKS.filter((work) => {
      if (handDryOnly && !work.isHandDryOnly) return false;
      if (selectedArea !== "전체" && work.area !== selectedArea) return false;
      if (selectedCategory !== "전체" && work.category !== selectedCategory)
        return false;
      if (manualCurl !== "all" && work.customerHair.curl !== manualCurl)
        return false;
      if (
        manualThickness !== "all" &&
        work.customerHair.thickness !== manualThickness
      )
        return false;
      if (manualDensity !== "all" && work.customerHair.density !== manualDensity)
        return false;
      if (manualDamage !== "all" && work.customerHair.damage !== manualDamage)
        return false;
      return true;
    });

    return [...base].sort((a, b) => {
      if (sortMode === "match" && hairProfile) {
        const diff =
          calculateHairMatch(hairProfile, b.customerHair).similarityPct -
          calculateHairMatch(hairProfile, a.customerHair).similarityPct;
        if (diff !== 0) return diff;
      }
      if (sortMode === "popular") {
        return b.savedCount - a.savedCount;
      }
      if (sortMode === "recent") {
        return a.createdDaysAgo - b.createdDaysAgo;
      }
      return b.savedCount - a.savedCount;
    });
  }, [
    handDryOnly,
    hairProfile,
    manualCurl,
    manualDamage,
    manualDensity,
    manualThickness,
    selectedArea,
    selectedCategory,
    sortMode,
  ]);

  const resetFilters = () => {
    setHandDryOnly(false);
    setSelectedArea("전체");
    setSelectedCategory("전체");
    setManualCurl("all");
    setManualThickness("all");
    setManualDensity("all");
    setManualDamage("all");
  };

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-base font-bold tracking-tight text-[#1C1B19]">
              비포유컷
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#ECE9E2] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#63605A]">
              <MapPin className="h-3 w-3 text-[#C85A32]" />
              목동 주변
            </span>
          </div>

          <button
            type="button"
            onClick={openProfileSheet}
            className="inline-flex items-center gap-1 rounded-full border border-[#ECE9E2] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1B19] transition-colors hover:border-[#C85A32]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C85A32]" />
            {hairProfile ? "내 모질 수정" : "내 모질 10초 설정"}
          </button>
        </div>
      </header>

      <div className="space-y-4 px-4 pt-4">
        {hairProfile ? (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#C85A32]/25 bg-[#FDF0EB] px-3.5 py-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#C85A32]">
                내 모질 기준 맞춤 탐색 중
              </p>
              <p className="mt-0.5 truncate text-xs font-medium text-[#1C1B19]">
                {formatHairSummary(hairProfile)}
              </p>
            </div>
            <button
              type="button"
              onClick={openProfileSheet}
              className="shrink-0 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#C85A32] shadow-xs"
            >
              변경
            </button>
          </div>
        ) : (
          <section className="rounded-2xl border border-[#ECE9E2] bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-[#C85A32]">
                  Before You Cut · 실패 확률 낮추기
                </p>
                <h1 className="mt-1 text-base font-bold leading-snug text-[#1C1B19]">
                  고데기 연출이 아닌, 내 모질의 실제 결과를 먼저 보세요
                </h1>
                <p className="mt-1.5 text-xs leading-relaxed text-[#63605A]">
                  곱슬·굵기·숱·손상도 4가지를 고르면 목동 주변 디자이너의{" "}
                  <strong className="font-semibold text-[#1C1B19]">
                    유사 모질 작업물
                  </strong>
                  만 골라 보여드립니다.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openProfileSheet}
              className="mt-3 w-full rounded-xl bg-[#1C1B19] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#33312D]"
            >
              10초 만에 내 모질 프로필 설정하기
            </button>
          </section>
        )}

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setHandDryOnly((prev) => !prev)}
              aria-pressed={handDryOnly}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                handDryOnly
                  ? "border-[#1D6F52] bg-[#EBF6F1] text-[#1D6F52]"
                  : "border-[#ECE9E2] bg-white text-[#63605A] hover:text-[#1C1B19]"
              }`}
            >
              <Wind className="h-3.5 w-3.5" />
              100% 핸드드라이만 (고데기 X)
              {handDryOnly ? <CheckCircle2 className="h-3.5 w-3.5" /> : null}
            </button>

            <button
              type="button"
              onClick={() => setShowManualFilter((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                showManualFilter || activeManualCount > 0
                  ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
                  : "border-[#ECE9E2] bg-white text-[#63605A]"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              모질 직접 필터
              {activeManualCount > 0 ? ` (${activeManualCount})` : ""}
            </button>
          </div>

          {showManualFilter ? (
            <div className="space-y-2 rounded-2xl border border-[#ECE9E2] bg-white p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#1C1B19]">
                  모질 조건 좁히기
                </span>
                {activeManualCount > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setManualCurl("all");
                      setManualThickness("all");
                      setManualDensity("all");
                      setManualDamage("all");
                    }}
                    className="text-[11px] font-medium text-[#C85A32]"
                  >
                    모질 필터 비우기
                  </button>
                ) : null}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="곱슬 정도 필터"
                  value={manualCurl}
                  onChange={(e) =>
                    setManualCurl(e.target.value as CurlType | "all")
                  }
                  className="rounded-lg border border-[#ECE9E2] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#1C1B19]"
                >
                  <option value="all">곱슬: 전체</option>
                  {(Object.keys(CURL_LABELS) as CurlType[]).map((key) => (
                    <option key={key} value={key}>
                      곱슬: {CURL_LABELS[key]}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="모발 굵기 필터"
                  value={manualThickness}
                  onChange={(e) =>
                    setManualThickness(e.target.value as ThicknessType | "all")
                  }
                  className="rounded-lg border border-[#ECE9E2] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#1C1B19]"
                >
                  <option value="all">굵기: 전체</option>
                  {(Object.keys(THICKNESS_LABELS) as ThicknessType[]).map(
                    (key) => (
                      <option key={key} value={key}>
                        굵기: {THICKNESS_LABELS[key]}
                      </option>
                    ),
                  )}
                </select>

                <select
                  aria-label="머리숱 필터"
                  value={manualDensity}
                  onChange={(e) =>
                    setManualDensity(e.target.value as DensityType | "all")
                  }
                  className="rounded-lg border border-[#ECE9E2] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#1C1B19]"
                >
                  <option value="all">머리숱: 전체</option>
                  {(Object.keys(DENSITY_LABELS) as DensityType[]).map((key) => (
                    <option key={key} value={key}>
                      {DENSITY_LABELS[key]}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="손상 이력 필터"
                  value={manualDamage}
                  onChange={(e) =>
                    setManualDamage(e.target.value as DamageType | "all")
                  }
                  className="rounded-lg border border-[#ECE9E2] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#1C1B19]"
                >
                  <option value="all">손상도: 전체</option>
                  {(Object.keys(DAMAGE_LABELS) as DamageType[]).map((key) => (
                    <option key={key} value={key}>
                      {DAMAGE_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : null}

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

          <div className="flex items-center justify-between gap-2">
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
              {(["전체", ...PROCEDURE_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? "bg-[#F3F1EC] text-[#1C1B19] ring-1 ring-[#1C1B19]/20"
                        : "text-[#969188] hover:text-[#63605A]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <select
              aria-label="작업물 정렬"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="shrink-0 rounded-lg border border-[#ECE9E2] bg-white px-2 py-1 text-[11px] font-medium text-[#63605A]"
            >
              <option value="match">
                {hairProfile ? "내 모질 유사순" : "추천순"}
              </option>
              <option value="popular">스크랩순</option>
              <option value="recent">최신순</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#63605A]">
          <span className="tabular-nums">
            목동 주변 작업물{" "}
            <strong className="font-semibold text-[#1C1B19]">
              {filteredWorks.length}개
            </strong>
          </span>
          <span className="text-[11px] text-[#969188]">
            고데기 사용 여부 100% 표기
          </span>
        </div>

        {filteredWorks.length === 0 ? (
          <div className="rounded-2xl border border-[#ECE9E2] bg-white px-5 py-10 text-center">
            <p className="text-sm font-semibold text-[#1C1B19]">
              조건에 딱 맞는 작업물이 아직 없습니다
            </p>
            <p className="mt-1 text-xs text-[#63605A]">
              상권이나 모질 필터를 조금 넓히면 목동 주변 시술 사례를 확인할 수
              있어요.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B19] px-4 py-2 text-xs font-semibold text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              필터 초기화
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {filteredWorks.map((work) => {
              const designer = getDesignerById(work.designerId);
              const isSaved = savedWorkIds.includes(work.id);

              return (
                <article
                  key={work.id}
                  className="group overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white transition-shadow hover:shadow-sm"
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
                      {work.isHandDryOnly ? "100% 핸드드라이" : "스타일링 포함"}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleSaveWork(work.id)}
                      aria-label={isSaved ? "스크랩 해제" : "작업물 스크랩"}
                      className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#63605A] shadow-xs transition-colors hover:text-[#C85A32]"
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${
                          isSaved ? "fill-[#C85A32] text-[#C85A32]" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <Link href={`/works/${work.id}`} className="block p-3">
                    <div className="mb-1.5 min-h-[20px]">
                      {hairProfile ? (
                        <MatchBadge
                          userProfile={hairProfile}
                          targetProfile={work.customerHair}
                        />
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-[#F3F1EC] px-2 py-0.5 text-[10px] font-medium text-[#63605A]">
                          {work.category}
                        </span>
                      )}
                    </div>

                    <h2 className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#1C1B19]">
                      {work.title}
                    </h2>

                    <p className="mt-1 truncate text-[11px] font-medium text-[#63605A]">
                      {formatHairShort(work.customerHair)}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between border-t border-[#ECE9E2] pt-2 text-[11px] text-[#969188]">
                      <span className="truncate font-medium text-[#1C1B19]">
                        {designer?.name ?? "디자이너"} · {work.area}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        저장 {work.savedCount + (isSaved ? 1 : 0)}
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
