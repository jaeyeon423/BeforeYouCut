import type {
  CurlType,
  DamageType,
  DensityType,
  HairProfile,
  MokdongArea,
  ProcedureCategory,
  ThicknessType,
  LoungeTopic,
} from "@/types/hair";

export const CURL_LABELS: Record<CurlType, string> = {
  straight: "직모",
  wavy: "반곱슬",
  curly: "곱슬",
};

export const THICKNESS_LABELS: Record<ThicknessType, string> = {
  thin: "얇은 모발",
  medium: "보통 굵기",
  thick: "두꺼운 모발",
};

export const DENSITY_LABELS: Record<DensityType, string> = {
  low: "머리숱 적음",
  medium: "머리숱 보통",
  high: "머리숱 많음",
};

export const DAMAGE_LABELS: Record<DamageType, string> = {
  healthy: "건강모",
  processed: "펌·염색모",
  bleached: "탈색·극손상",
};

export const CURL_OPTIONS: Array<{
  value: CurlType;
  label: string;
  hint: string;
}> = [
  { value: "straight", label: "직모", hint: "축 처지거나 뻗는 편" },
  { value: "wavy", label: "반곱슬", hint: "습할 때 부스스·잔웨이브" },
  { value: "curly", label: "곱슬", hint: "뿌리부터 강한 컬·볼륨" },
];

export const THICKNESS_OPTIONS: Array<{
  value: ThicknessType;
  label: string;
  hint: string;
}> = [
  { value: "thin", label: "얇은 모발", hint: "힘이 약하고 엉킴 잦음" },
  { value: "medium", label: "보통 굵기", hint: "표준 탄력과 굵기" },
  { value: "thick", label: "두꺼운 모발", hint: "단단하고 약제 반응 느림" },
];

export const DENSITY_OPTIONS: Array<{
  value: DensityType;
  label: string;
  hint: string;
}> = [
  { value: "low", label: "머리숱 적음", hint: "가르마·볼륨 보완 필요" },
  { value: "medium", label: "머리숱 보통", hint: "무난한 모량" },
  { value: "high", label: "머리숱 많음", hint: "삼각김밥·무게감 고민" },
];

export const DAMAGE_OPTIONS: Array<{
  value: DamageType;
  label: string;
  hint: string;
}> = [
  { value: "healthy", label: "건강모", hint: "최근 1년 화학 시술 없음" },
  { value: "processed", label: "펌·염색모", hint: "일반 펌 또는 염색 이력" },
  { value: "bleached", label: "탈색·극손상", hint: "탈색·열손상·끊어짐 주의" },
];

export const MOKDONG_AREAS: MokdongArea[] = [
  "오목교역",
  "목동역",
  "신목동·파리공원",
  "목동 로데오",
];

export const PROCEDURE_CATEGORIES: ProcedureCategory[] = [
  "커트",
  "펌",
  "염색",
  "매직·복구",
];

export const LOUNGE_TOPICS: LoungeTopic[] = [
  "머리 고민",
  "스타일 질문",
  "홈케어·드라이",
  "변신·후기",
];

export const DEFAULT_HAIR_PROFILE: HairProfile = {
  curl: "wavy",
  thickness: "thin",
  density: "medium",
  damage: "processed",
};

/**
 * Formats a 4-axis hair profile into a concise Korean summary string.
 */
export function formatHairSummary(profile: HairProfile): string {
  return `${CURL_LABELS[profile.curl]} · ${THICKNESS_LABELS[profile.thickness]} · ${DENSITY_LABELS[profile.density]} · ${DAMAGE_LABELS[profile.damage]}`;
}

/**
 * Formats a compact 2-3 word label used on tight card layouts.
 */
export function formatHairShort(profile: HairProfile): string {
  const densityShort: Record<DensityType, string> = {
    low: "숱 적음",
    medium: "숱 보통",
    high: "숱 많음",
  };
  const thicknessShort: Record<ThicknessType, string> = {
    thin: "가는모",
    medium: "보통모",
    thick: "두꺼운모",
  };
  return `${CURL_LABELS[profile.curl]} · ${thicknessShort[profile.thickness]} · ${densityShort[profile.density]}`;
}

export type AxisMatchState = "exact" | "close" | "different";

export interface HairMatchResult {
  matchedAxes: number;
  totalAxes: 4;
  similarityPct: number;
  axisMatches: Record<keyof HairProfile, AxisMatchState>;
}

const CURL_ORDER: Record<CurlType, number> = {
  straight: 0,
  wavy: 1,
  curly: 2,
};

const THICKNESS_ORDER: Record<ThicknessType, number> = {
  thin: 0,
  medium: 1,
  thick: 2,
};

const DENSITY_ORDER: Record<DensityType, number> = {
  low: 0,
  medium: 1,
  high: 2,
};

const DAMAGE_ORDER: Record<DamageType, number> = {
  healthy: 0,
  processed: 1,
  bleached: 2,
};

function compareOrderedAxis(a: number, b: number): AxisMatchState {
  const diff = Math.abs(a - b);
  if (diff === 0) return "exact";
  if (diff === 1) return "close";
  return "different";
}

/**
 * Calculates how closely a target hair profile matches the user's 4-axis hair profile.
 */
export function calculateHairMatch(
  user: HairProfile | null,
  target: HairProfile,
): HairMatchResult {
  if (!user) {
    return {
      matchedAxes: 0,
      totalAxes: 4,
      similarityPct: 0,
      axisMatches: {
        curl: "different",
        thickness: "different",
        density: "different",
        damage: "different",
      },
    };
  }

  const axisMatches: Record<keyof HairProfile, AxisMatchState> = {
    curl: compareOrderedAxis(CURL_ORDER[user.curl], CURL_ORDER[target.curl]),
    thickness: compareOrderedAxis(
      THICKNESS_ORDER[user.thickness],
      THICKNESS_ORDER[target.thickness],
    ),
    density: compareOrderedAxis(
      DENSITY_ORDER[user.density],
      DENSITY_ORDER[target.density],
    ),
    damage: compareOrderedAxis(
      DAMAGE_ORDER[user.damage],
      DAMAGE_ORDER[target.damage],
    ),
  };

  const values = Object.values(axisMatches);
  const matchedAxes = values.filter((state) => state === "exact").length;
  const scoreSum = values.reduce((acc, state) => {
    if (state === "exact") return acc + 25;
    if (state === "close") return acc + 10;
    return acc;
  }, 0);

  return {
    matchedAxes,
    totalAxes: 4,
    similarityPct: scoreSum,
    axisMatches,
  };
}

const SOLICITATION_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /(카톡|카카오톡|오픈채팅|디엠|DM\s*(주|보내)|인스타\s*아이디)/i,
    reason:
      "라운지에서는 외부 메신저(카톡·DM·오픈채팅) 유도 및 직접 호객 표현을 작성할 수 없습니다.",
  },
  {
    pattern: /(010[-\s]?\d{3,4}[-\s]?\d{4}|전화\s*주시면|예약\s*문의는\s*아래)/i,
    reason:
      "연락처 남기기나 직접 예약 유도는 금지되어 있습니다. 프로필을 통해 자연스럽게 소통해 주세요.",
  },
  {
    pattern: /(할인\s*해드|서비스\s*해드|무료\s*시술|방문\s*해주세요|지명\s*예약)/i,
    reason:
      "매장 홍보 및 할인·방문 유도 문구는 라운지 운영 원칙상 제한됩니다.",
  },
  {
    pattern: /(https?:\/\/|naver\.me|booking\.naver)/i,
    reason:
      "라운지 본문·댓글에는 외부 예약 링크를 직접 첨부할 수 없습니다.",
  },
];

/**
 * Validates lounge post or comment text against direct solicitation and promo rules.
 */
export function validateLoungeText(
  text: string,
): { ok: true } | { ok: false; reason: string } {
  const trimmed = text.trim();
  if (!trimmed) {
    return { ok: false, reason: "내용을 입력해 주세요." };
  }

  for (const rule of SOLICITATION_PATTERNS) {
    if (rule.pattern.test(trimmed)) {
      return { ok: false, reason: rule.reason };
    }
  }

  return { ok: true };
}
