import {
  CURL_LABELS,
  DAMAGE_LABELS,
  DENSITY_LABELS,
  THICKNESS_LABELS,
  calculateHairMatch,
} from "@/lib/hair-matching";
import type { HairProfile } from "@/types/hair";

export function HairBadgeRow({
  profile,
  compact = false,
}: {
  profile: HairProfile;
  compact?: boolean;
}) {
  const tags = compact
    ? [
        CURL_LABELS[profile.curl],
        THICKNESS_LABELS[profile.thickness],
        DAMAGE_LABELS[profile.damage],
      ]
    : [
        CURL_LABELS[profile.curl],
        THICKNESS_LABELS[profile.thickness],
        DENSITY_LABELS[profile.density],
        DAMAGE_LABELS[profile.damage],
      ];

  return (
    <div className="flex flex-wrap gap-1">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center rounded-md border border-[#ECE9E2] bg-[#FAF9F6] px-1.5 py-0.5 text-[11px] font-medium text-[#63605A]"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export function MatchBadge({
  userProfile,
  targetProfile,
}: {
  userProfile: HairProfile | null;
  targetProfile: HairProfile;
}) {
  if (!userProfile) return null;

  const match = calculateHairMatch(userProfile, targetProfile);

  if (match.matchedAxes >= 3) {
    return (
      <span className="inline-flex items-center rounded-full bg-[#FDF0EB] px-2 py-0.5 text-[11px] font-semibold text-[#C85A32] tabular-nums">
        내 모질 {match.matchedAxes}/4 일치
      </span>
    );
  }

  if (match.matchedAxes === 2) {
    return (
      <span className="inline-flex items-center rounded-full bg-[#F3F1EC] px-2 py-0.5 text-[11px] font-medium text-[#63605A] tabular-nums">
        모질 {match.matchedAxes}/4 일치
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full bg-[#F3F1EC] px-2 py-0.5 text-[11px] text-[#969188] tabular-nums">
      유사도 {match.similarityPct}%
    </span>
  );
}
