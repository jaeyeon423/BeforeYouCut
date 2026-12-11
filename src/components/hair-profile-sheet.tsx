"use client";

import { useEffect, useState } from "react";
import { X, RotateCcw, Check } from "lucide-react";
import { useHairStore } from "@/context/hair-store";
import {
  CURL_OPTIONS,
  DAMAGE_OPTIONS,
  DEFAULT_HAIR_PROFILE,
  DENSITY_OPTIONS,
  THICKNESS_OPTIONS,
  formatHairSummary,
} from "@/lib/hair-matching";
import type { HairProfile } from "@/types/hair";

export function HairProfileEditor({
  value,
  onChange,
}: {
  value: HairProfile;
  onChange: (next: HairProfile) => void;
}) {
  return (
    <div className="space-y-4">
      <AxisGroup
        title="1. 곱슬 정도"
        options={CURL_OPTIONS}
        selected={value.curl}
        onSelect={(curl) => onChange({ ...value, curl })}
      />
      <AxisGroup
        title="2. 모발 굵기"
        options={THICKNESS_OPTIONS}
        selected={value.thickness}
        onSelect={(thickness) => onChange({ ...value, thickness })}
      />
      <AxisGroup
        title="3. 머리숱"
        options={DENSITY_OPTIONS}
        selected={value.density}
        onSelect={(density) => onChange({ ...value, density })}
      />
      <AxisGroup
        title="4. 탈색 · 손상 이력"
        options={DAMAGE_OPTIONS}
        selected={value.damage}
        onSelect={(damage) => onChange({ ...value, damage })}
      />
    </div>
  );
}

function AxisGroup<T extends string>({
  title,
  options,
  selected,
  onSelect,
}: {
  title: string;
  options: Array<{ value: T; label: string; hint: string }>;
  selected: T;
  onSelect: (val: T) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold text-[#1C1B19]">{title}</p>
      <div className="grid grid-cols-3 gap-2">
        {options.map((opt) => {
          const active = selected === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(opt.value)}
              className={`rounded-xl border px-2.5 py-2 text-left transition-colors ${
                active
                  ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
                  : "border-[#ECE9E2] bg-white text-[#1C1B19] hover:border-[#D6D1C7]"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-semibold">{opt.label}</span>
                {active ? <Check className="h-3.5 w-3.5 shrink-0" /> : null}
              </div>
              <p
                className={`mt-0.5 text-[10px] leading-snug ${
                  active ? "text-[#C85A32]/85" : "text-[#969188]"
                }`}
              >
                {opt.hint}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function HairProfileSheet() {
  const {
    hairProfile,
    closeProfileSheet,
    setHairProfile,
    clearHairProfile,
  } = useHairStore();

  const [draft, setDraft] = useState<HairProfile>(
    hairProfile ?? DEFAULT_HAIR_PROFILE,
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeProfileSheet();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeProfileSheet]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center"
      onClick={closeProfileSheet}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hair-profile-sheet-title"
    >
      <div
        className="max-h-[90dvh] w-full max-w-[480px] overflow-y-auto rounded-t-3xl bg-[#FAF9F6] p-5 shadow-xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold text-[#C85A32]">
              10초 모질 설정
            </span>
            <h2
              id="hair-profile-sheet-title"
              className="mt-0.5 text-lg font-bold text-[#1C1B19]"
            >
              내 모질 프로필 선택
            </h2>
            <p className="mt-1 text-xs text-[#63605A]">
              저장하면 나와 같은 모질의 사연과 핸드드라이 스타일을 우선
              보여드려요.
            </p>
          </div>
          <button
            type="button"
            onClick={closeProfileSheet}
            className="rounded-full p-1.5 text-[#63605A] hover:bg-[#ECE9E2]/60"
            aria-label="닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-[#ECE9E2] bg-white px-3.5 py-2.5">
          <p className="text-[11px] text-[#969188]">선택된 내 모질 배지</p>
          <p className="mt-0.5 text-xs font-semibold text-[#C85A32]">
            {formatHairSummary(draft)}
          </p>
        </div>

        <div className="mt-4">
          <HairProfileEditor value={draft} onChange={setDraft} />
        </div>

        <div className="mt-6 flex items-center gap-2">
          {hairProfile ? (
            <button
              type="button"
              onClick={() => {
                clearHairProfile();
                closeProfileSheet();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#ECE9E2] bg-white px-3.5 py-3 text-xs font-semibold text-[#63605A] hover:bg-[#F3F1EC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              초기화
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setHairProfile(draft);
              closeProfileSheet();
            }}
            className="flex-1 rounded-xl bg-[#1C1B19] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#33312D]"
          >
            이 모질로 저장하기
          </button>
        </div>
      </div>
    </div>
  );
}
