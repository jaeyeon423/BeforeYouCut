export type CurlType = "straight" | "wavy" | "curly";
export type ThicknessType = "thin" | "medium" | "thick";
export type DensityType = "low" | "medium" | "high";
export type DamageType = "healthy" | "processed" | "bleached";

export interface HairProfile {
  curl: CurlType;
  thickness: ThicknessType;
  density: DensityType;
  damage: DamageType;
}

export type MokdongArea =
  | "오목교역"
  | "목동역"
  | "신목동·파리공원"
  | "목동 로데오";

export type ProcedureCategory = "커트" | "펌" | "염색" | "매직·복구";

export type VisualPreset =
  | "sleek-bob"
  | "layered-wave"
  | "volume-magic"
  | "hush-cut"
  | "recovery-silk"
  | "leaf-cut"
  | "ash-gloss"
  | "build-perm";

export const MIN_FACT_SAMPLE_COUNT = 5;

export interface DesignerFactReport {
  sampleCount: number;
  reproducibilityPct: number;
  priceTransparencyPct: number;
  consultativeStylePct: number;
  revisitRatePct: number;
}

export type NoticeType = "open_slot" | "day_off" | "relocation" | "general";

export interface DesignerNotice {
  id: string;
  designerId: string;
  type: NoticeType;
  title: string;
  body: string;
  dateLabel: string;
}

export interface Designer {
  id: string;
  name: string;
  title: string;
  area: MokdongArea;
  salonName: string;
  careerYears: number;
  verified: boolean;
  specialties: string[];
  bio: string;
  naverBookingUrl: string;
  avatarColor: string;
  followerCount: number;
  factReport: DesignerFactReport;
  notices: DesignerNotice[];
}

export interface HairWork {
  id: string;
  designerId: string;
  title: string;
  category: ProcedureCategory;
  area: MokdongArea;
  isHandDryOnly: boolean;
  stylingLabel: string;
  customerHair: HairProfile;
  durationMinutes: number;
  priceRange: string;
  beforeConcern: string;
  procedureSummary: string;
  homeCareTip: string;
  visualPreset: VisualPreset;
  imageUrl?: string;
  createdDaysAgo: number;
  savedCount: number;
}

export type LoungeTopic =
  | "머리 고민"
  | "스타일 질문"
  | "홈케어·드라이"
  | "변신·후기";

export interface LoungeComment {
  id: string;
  postId: string;
  authorType: "customer" | "designer";
  authorName: string;
  designerId?: string;
  hairProfile?: HairProfile;
  body: string;
  createdLabel: string;
}

export interface LoungePost {
  id: string;
  topic: LoungeTopic;
  title: string;
  body: string;
  authorAlias: string;
  hairProfile: HairProfile;
  createdLabel: string;
  likesCount: number;
  comments: LoungeComment[];
}

export interface PreConsultInquiry {
  id: string;
  designerId: string;
  designerName: string;
  hairProfile: HairProfile;
  desiredCategory: ProcedureCategory;
  historyFlags: string[];
  preferredWindow: string;
  memo: string;
  createdAtLabel: string;
}
