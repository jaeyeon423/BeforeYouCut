"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CURRENT_CUSTOMER_ID,
  INITIAL_DIRECT_MESSAGES,
  MOKDONG_LOUNGE_POSTS,
  getCurrentCustomer,
} from "@/data/mokdong-seed";
import { formatHairSummary } from "@/lib/hair-matching";
import type {
  CurlType,
  DamageType,
  DensityType,
  DirectMessage,
  HairProfile,
  LoungeComment,
  LoungePost,
  LoungeTopic,
  PreConsultInquiry,
  ProcedureCategory,
  StoryMood,
  ThicknessType,
} from "@/types/hair";

const STORAGE_KEY = "byc_v2_1_customer_state";

interface PersistedState {
  hairProfile: HairProfile | null;
  savedWorkIds: string[];
  savedPostIds: string[];
  followedDesignerIds: string[];
  empathyPostIds: string[];
  cheeredPostIds: string[];
  pollVotes: Record<string, "A" | "B">;
  userPosts: LoungePost[];
  userCommentsByPost: Record<string, LoungeComment[]>;
  inquiries: PreConsultInquiry[];
  customMessagesByDesigner: Record<string, DirectMessage[]>;
}

const DEFAULT_LOGGED_IN_CUSTOMER = getCurrentCustomer();

const INITIAL_PERSISTED_STATE: PersistedState = {
  hairProfile: DEFAULT_LOGGED_IN_CUSTOMER.hairProfile,
  savedWorkIds: [],
  savedPostIds: [],
  followedDesignerIds: ["designer-seoyoon"],
  empathyPostIds: [],
  cheeredPostIds: [],
  pollVotes: {},
  userPosts: [],
  userCommentsByPost: {},
  inquiries: [],
  customMessagesByDesigner: {},
};

interface HairStoreContextValue extends PersistedState {
  hydrated: boolean;
  allPosts: LoungePost[];
  messagesByDesigner: Record<string, DirectMessage[]>;
  isProfileSheetOpen: boolean;
  openProfileSheet: () => void;
  closeProfileSheet: () => void;
  setHairProfile: (profile: HairProfile) => void;
  clearHairProfile: () => void;
  toggleSaveWork: (workId: string) => void;
  toggleSavePost: (postId: string) => void;
  toggleFollowDesigner: (designerId: string) => void;
  toggleEmpathyPost: (postId: string) => void;
  toggleCheerPost: (postId: string) => void;
  votePoll: (postId: string, choice: "A" | "B") => void;
  addLoungePost: (input: {
    mood?: StoryMood;
    topic: LoungeTopic;
    title: string;
    body: string;
    hairProfile: HairProfile;
    illustrationUrl?: string;
  }) => LoungePost;
  addLoungeComment: (input: {
    postId: string;
    body: string;
    hairProfile: HairProfile | null;
  }) => LoungeComment;
  sendDirectMessage: (input: {
    designerId: string;
    body: string;
  }) => DirectMessage;
  submitInquiry: (input: {
    designerId: string;
    designerName: string;
    hairProfile: HairProfile;
    desiredCategory: ProcedureCategory;
    historyFlags: string[];
    preferredWindow: string;
    memo: string;
  }) => PreConsultInquiry;
}

const HairStoreContext = createContext<HairStoreContextValue | null>(null);

const VALID_CURLS: ReadonlySet<CurlType> = new Set([
  "straight",
  "wavy",
  "curly",
]);
const VALID_THICKNESSES: ReadonlySet<ThicknessType> = new Set([
  "thin",
  "medium",
  "thick",
]);
const VALID_DENSITIES: ReadonlySet<DensityType> = new Set([
  "low",
  "medium",
  "high",
]);
const VALID_DAMAGES: ReadonlySet<DamageType> = new Set([
  "healthy",
  "processed",
  "bleached",
]);

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function parseHairProfile(value: unknown): HairProfile | null {
  if (!isPlainRecord(value)) return null;
  const { curl, thickness, density, damage } = value;
  if (
    typeof curl === "string" &&
    VALID_CURLS.has(curl as CurlType) &&
    typeof thickness === "string" &&
    VALID_THICKNESSES.has(thickness as ThicknessType) &&
    typeof density === "string" &&
    VALID_DENSITIES.has(density as DensityType) &&
    typeof damage === "string" &&
    VALID_DAMAGES.has(damage as DamageType)
  ) {
    return {
      curl: curl as CurlType,
      thickness: thickness as ThicknessType,
      density: density as DensityType,
      damage: damage as DamageType,
    };
  }
  return null;
}

function parsePollVotes(value: unknown): Record<string, "A" | "B"> {
  if (!isPlainRecord(value)) return {};
  const result: Record<string, "A" | "B"> = {};
  for (const [key, choice] of Object.entries(value)) {
    if (choice === "A" || choice === "B") {
      result[key] = choice;
    }
  }
  return result;
}

function parseComment(value: unknown): LoungeComment | null {
  if (!isPlainRecord(value)) return null;
  if (
    typeof value.id !== "string" ||
    typeof value.postId !== "string" ||
    (value.authorType !== "customer" && value.authorType !== "designer") ||
    typeof value.authorName !== "string" ||
    typeof value.body !== "string" ||
    typeof value.createdLabel !== "string"
  ) {
    return null;
  }

  return {
    id: value.id,
    postId: value.postId,
    authorType: value.authorType,
    authorName: value.authorName,
    customerId: typeof value.customerId === "string" ? value.customerId : undefined,
    designerId: typeof value.designerId === "string" ? value.designerId : undefined,
    hairProfile: parseHairProfile(value.hairProfile) ?? undefined,
    body: value.body,
    createdLabel: value.createdLabel,
  };
}

function parseUserPosts(value: unknown): LoungePost[] {
  if (!Array.isArray(value)) return [];
  const posts: LoungePost[] = [];
  for (const item of value) {
    if (!isPlainRecord(item)) continue;
    const hairProfile = parseHairProfile(item.hairProfile);
    if (
      !hairProfile ||
      typeof item.id !== "string" ||
      typeof item.title !== "string" ||
      typeof item.body !== "string" ||
      typeof item.illustrationUrl !== "string" ||
      typeof item.authorAlias !== "string" ||
      typeof item.createdLabel !== "string"
    ) {
      continue;
    }

    const mood: StoryMood =
      item.mood === "변신 성공기" ||
      item.mood === "고민·투표" ||
      item.mood === "집손질 꿀팁"
        ? item.mood
        : "고민·투표";

    const topic: LoungeTopic =
      item.topic === "머리 고민" ||
      item.topic === "스타일 질문" ||
      item.topic === "홈케어·드라이" ||
      item.topic === "변신·후기"
        ? item.topic
        : "머리 고민";

    const comments = Array.isArray(item.comments)
      ? item.comments
          .map(parseComment)
          .filter((c): c is LoungeComment => c !== null)
      : [];

    posts.push({
      id: item.id,
      customerId: typeof item.customerId === "string" ? item.customerId : undefined,
      mood,
      topic,
      title: item.title,
      body: item.body,
      illustrationUrl: item.illustrationUrl,
      authorAlias: item.authorAlias,
      hairProfile,
      createdLabel: item.createdLabel,
      empathyCount: typeof item.empathyCount === "number" ? item.empathyCount : 0,
      styleLikeCount:
        typeof item.styleLikeCount === "number" ? item.styleLikeCount : 0,
      linkedWorkId:
        typeof item.linkedWorkId === "string" ? item.linkedWorkId : undefined,
      comments,
    });
  }
  return posts;
}

function parseUserCommentsByPost(
  value: unknown,
): Record<string, LoungeComment[]> {
  if (!isPlainRecord(value)) return {};
  const result: Record<string, LoungeComment[]> = {};
  for (const [postId, list] of Object.entries(value)) {
    if (!Array.isArray(list)) continue;
    result[postId] = list
      .map(parseComment)
      .filter((c): c is LoungeComment => c !== null);
  }
  return result;
}

function parseInquiries(value: unknown): PreConsultInquiry[] {
  if (!Array.isArray(value)) return [];
  const result: PreConsultInquiry[] = [];
  for (const item of value) {
    if (!isPlainRecord(item)) continue;
    const hairProfile = parseHairProfile(item.hairProfile);
    if (
      !hairProfile ||
      typeof item.id !== "string" ||
      typeof item.designerId !== "string" ||
      typeof item.designerName !== "string" ||
      typeof item.desiredCategory !== "string" ||
      typeof item.preferredWindow !== "string" ||
      typeof item.memo !== "string" ||
      typeof item.createdAtLabel !== "string"
    ) {
      continue;
    }

    const desiredCategory: ProcedureCategory =
      item.desiredCategory === "커트" ||
      item.desiredCategory === "펌" ||
      item.desiredCategory === "염색" ||
      item.desiredCategory === "매직·복구"
        ? item.desiredCategory
        : "커트";

    result.push({
      id: item.id,
      designerId: item.designerId,
      designerName: item.designerName,
      hairProfile,
      desiredCategory,
      historyFlags: parseStringArray(item.historyFlags),
      preferredWindow: item.preferredWindow,
      memo: item.memo,
      createdAtLabel: item.createdAtLabel,
    });
  }
  return result;
}

function parseDirectMessage(value: unknown): DirectMessage | null {
  if (!isPlainRecord(value)) return null;
  if (
    typeof value.id !== "string" ||
    typeof value.designerId !== "string" ||
    (value.sender !== "customer" &&
      value.sender !== "designer" &&
      value.sender !== "system") ||
    typeof value.body !== "string" ||
    typeof value.createdLabel !== "string"
  ) {
    return null;
  }

  const kind =
    value.kind === "text" ||
    value.kind === "visit_note" ||
    value.kind === "consult_card"
      ? value.kind
      : "text";

  let consultSummary: DirectMessage["consultSummary"];
  if (isPlainRecord(value.consultSummary)) {
    const cs = value.consultSummary;
    const cat: ProcedureCategory =
      cs.desiredCategory === "커트" ||
      cs.desiredCategory === "펌" ||
      cs.desiredCategory === "염색" ||
      cs.desiredCategory === "매직·복구"
        ? cs.desiredCategory
        : "커트";
    if (
      typeof cs.hairSummary === "string" &&
      typeof cs.preferredWindow === "string"
    ) {
      consultSummary = {
        desiredCategory: cat,
        hairSummary: cs.hairSummary,
        historyFlags: parseStringArray(cs.historyFlags),
        preferredWindow: cs.preferredWindow,
      };
    }
  }

  return {
    id: value.id,
    designerId: value.designerId,
    sender: value.sender,
    body: value.body,
    createdLabel: value.createdLabel,
    kind,
    consultSummary,
  };
}

function parseMessagesByDesigner(
  value: unknown,
): Record<string, DirectMessage[]> {
  if (!isPlainRecord(value)) return {};
  const result: Record<string, DirectMessage[]> = {};
  for (const [designerId, list] of Object.entries(value)) {
    if (!Array.isArray(list)) continue;
    result[designerId] = list
      .map(parseDirectMessage)
      .filter((item): item is DirectMessage => item !== null);
  }
  return result;
}

function toggleIdInList(list: string[], id: string): string[] {
  return list.includes(id)
    ? list.filter((item) => item !== id)
    : [id, ...list];
}

function safeParseState(raw: string | null): PersistedState {
  if (!raw) return INITIAL_PERSISTED_STATE;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainRecord(parsed)) return INITIAL_PERSISTED_STATE;

    return {
      hairProfile:
        parsed.hairProfile === null
          ? null
          : (parseHairProfile(parsed.hairProfile) ??
            INITIAL_PERSISTED_STATE.hairProfile),
      savedWorkIds: parseStringArray(parsed.savedWorkIds),
      savedPostIds: parseStringArray(parsed.savedPostIds),
      followedDesignerIds: Array.isArray(parsed.followedDesignerIds)
        ? parseStringArray(parsed.followedDesignerIds)
        : INITIAL_PERSISTED_STATE.followedDesignerIds,
      empathyPostIds: parseStringArray(parsed.empathyPostIds),
      cheeredPostIds: parseStringArray(parsed.cheeredPostIds),
      pollVotes: parsePollVotes(parsed.pollVotes),
      userPosts: parseUserPosts(parsed.userPosts),
      userCommentsByPost: parseUserCommentsByPost(parsed.userCommentsByPost),
      inquiries: parseInquiries(parsed.inquiries),
      customMessagesByDesigner: parseMessagesByDesigner(
        parsed.customMessagesByDesigner,
      ),
    };
  } catch {
    return INITIAL_PERSISTED_STATE;
  }
}

const MOOD_DEFAULT_ILLUSTRATION: Record<StoryMood, string> = {
  "변신 성공기": "/illustrations/story-yuna-bob.jpg",
  "고민·투표": "/illustrations/story-jimin-dilemma.jpg",
  "집손질 꿀팁": "/illustrations/story-soyul-recovery.jpg",
};

export function HairStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(INITIAL_PERSISTED_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [isProfileSheetOpen, setIsProfileSheetOpen] = useState(false);

  useEffect(() => {
    let loaded = INITIAL_PERSISTED_STATE;
    try {
      loaded = safeParseState(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      loaded = INITIAL_PERSISTED_STATE;
    }
    // Hydrate from localStorage after mount so initial SSR and client HTML match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing mode.
    }
  }, [hydrated, state]);

  const openProfileSheet = useCallback(() => setIsProfileSheetOpen(true), []);
  const closeProfileSheet = useCallback(() => setIsProfileSheetOpen(false), []);

  const setHairProfile = useCallback((profile: HairProfile) => {
    setState((prev) => ({ ...prev, hairProfile: profile }));
  }, []);

  const clearHairProfile = useCallback(() => {
    setState((prev) => ({ ...prev, hairProfile: null }));
  }, []);

  const toggleSaveWork = useCallback((workId: string) => {
    setState((prev) => ({
      ...prev,
      savedWorkIds: toggleIdInList(prev.savedWorkIds, workId),
    }));
  }, []);

  const toggleSavePost = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      savedPostIds: toggleIdInList(prev.savedPostIds, postId),
    }));
  }, []);

  const toggleFollowDesigner = useCallback((designerId: string) => {
    setState((prev) => ({
      ...prev,
      followedDesignerIds: toggleIdInList(prev.followedDesignerIds, designerId),
    }));
  }, []);

  const toggleEmpathyPost = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      empathyPostIds: toggleIdInList(prev.empathyPostIds, postId),
    }));
  }, []);

  const toggleCheerPost = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      cheeredPostIds: toggleIdInList(prev.cheeredPostIds, postId),
    }));
  }, []);

  const votePoll = useCallback((postId: string, choice: "A" | "B") => {
    setState((prev) => ({
      ...prev,
      pollVotes: {
        ...prev.pollVotes,
        [postId]: choice,
      },
    }));
  }, []);

  const addLoungePost = useCallback(
    (input: {
      mood?: StoryMood;
      topic: LoungeTopic;
      title: string;
      body: string;
      hairProfile: HairProfile;
      illustrationUrl?: string;
    }): LoungePost => {
      const mood: StoryMood =
        input.mood ??
        (input.topic === "변신·후기"
          ? "변신 성공기"
          : input.topic === "홈케어·드라이"
            ? "집손질 꿀팁"
            : "고민·투표");

      const newPost: LoungePost = {
        id: `user-post-${Date.now()}`,
        customerId: CURRENT_CUSTOMER_ID,
        mood,
        topic: input.topic,
        title: input.title.trim(),
        body: input.body.trim(),
        illustrationUrl:
          input.illustrationUrl ?? MOOD_DEFAULT_ILLUSTRATION[mood],
        authorAlias: `${DEFAULT_LOGGED_IN_CUSTOMER.name} · ${DEFAULT_LOGGED_IN_CUSTOMER.tag}`,
        hairProfile: input.hairProfile,
        createdLabel: "방금 전",
        empathyCount: 0,
        styleLikeCount: 0,
        comments: [],
      };

      setState((prev) => ({
        ...prev,
        userPosts: [newPost, ...prev.userPosts],
      }));

      return newPost;
    },
    [],
  );

  const addLoungeComment = useCallback(
    (input: {
      postId: string;
      body: string;
      hairProfile: HairProfile | null;
    }): LoungeComment => {
      const newComment: LoungeComment = {
        id: `user-comment-${Date.now()}`,
        postId: input.postId,
        authorType: "customer",
        customerId: CURRENT_CUSTOMER_ID,
        authorName: DEFAULT_LOGGED_IN_CUSTOMER.name,
        hairProfile: input.hairProfile ?? undefined,
        body: input.body.trim(),
        createdLabel: "방금 전",
      };

      setState((prev) => ({
        ...prev,
        userCommentsByPost: {
          ...prev.userCommentsByPost,
          [input.postId]: [
            ...(prev.userCommentsByPost[input.postId] ?? []),
            newComment,
          ],
        },
      }));

      return newComment;
    },
    [],
  );

  const sendDirectMessage = useCallback(
    (input: { designerId: string; body: string }): DirectMessage => {
      const now = new Date();
      const createdLabel = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes(),
      ).padStart(2, "0")}`;

      const message: DirectMessage = {
        id: `dm-${Date.now()}`,
        designerId: input.designerId,
        sender: "customer",
        kind: "text",
        body: input.body.trim(),
        createdLabel,
      };

      setState((prev) => ({
        ...prev,
        customMessagesByDesigner: {
          ...prev.customMessagesByDesigner,
          [input.designerId]: [
            ...(prev.customMessagesByDesigner[input.designerId] ?? []),
            message,
          ],
        },
      }));

      return message;
    },
    [],
  );

  const submitInquiry = useCallback(
    (input: {
      designerId: string;
      designerName: string;
      hairProfile: HairProfile;
      desiredCategory: ProcedureCategory;
      historyFlags: string[];
      preferredWindow: string;
      memo: string;
    }): PreConsultInquiry => {
      const now = new Date();
      const createdAtLabel = `${now.getMonth() + 1}/${now.getDate()} ${String(
        now.getHours(),
      ).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

      const inquiry: PreConsultInquiry = {
        id: `inq-${Date.now()}`,
        designerId: input.designerId,
        designerName: input.designerName,
        hairProfile: input.hairProfile,
        desiredCategory: input.desiredCategory,
        historyFlags: input.historyFlags,
        preferredWindow: input.preferredWindow,
        memo: input.memo.trim(),
        createdAtLabel,
      };

      const consultMessage: DirectMessage = {
        id: `dm-consult-${Date.now()}`,
        designerId: input.designerId,
        sender: "customer",
        kind: "consult_card",
        body: input.memo.trim() || `${input.desiredCategory} 사전 시술 문의 카드`,
        createdLabel: `${String(now.getHours()).padStart(2, "0")}:${String(
          now.getMinutes(),
        ).padStart(2, "0")}`,
        consultSummary: {
          desiredCategory: input.desiredCategory,
          hairSummary: formatHairSummary(input.hairProfile),
          historyFlags: input.historyFlags,
          preferredWindow: input.preferredWindow,
        },
      };

      setState((prev) => ({
        ...prev,
        inquiries: [inquiry, ...prev.inquiries],
        customMessagesByDesigner: {
          ...prev.customMessagesByDesigner,
          [input.designerId]: [
            ...(prev.customMessagesByDesigner[input.designerId] ?? []),
            consultMessage,
          ],
        },
      }));

      return inquiry;
    },
    [],
  );

  const allPosts = useMemo(() => {
    const mergedSeed = MOKDONG_LOUNGE_POSTS.map((post) => ({
      ...post,
      comments: [
        ...post.comments,
        ...(state.userCommentsByPost[post.id] ?? []),
      ],
    }));

    const mergedUser = state.userPosts.map((post) => ({
      ...post,
      comments: [
        ...post.comments,
        ...(state.userCommentsByPost[post.id] ?? []),
      ],
    }));

    return [...mergedUser, ...mergedSeed];
  }, [state.userCommentsByPost, state.userPosts]);

  const messagesByDesigner = useMemo(() => {
    const merged: Record<string, DirectMessage[]> = {};
    const allIds = new Set([
      ...Object.keys(INITIAL_DIRECT_MESSAGES),
      ...Object.keys(state.customMessagesByDesigner),
    ]);
    for (const designerId of allIds) {
      merged[designerId] = [
        ...(INITIAL_DIRECT_MESSAGES[designerId] ?? []),
        ...(state.customMessagesByDesigner[designerId] ?? []),
      ];
    }
    return merged;
  }, [state.customMessagesByDesigner]);

  const value = useMemo<HairStoreContextValue>(
    () => ({
      ...state,
      hydrated,
      allPosts,
      messagesByDesigner,
      isProfileSheetOpen,
      openProfileSheet,
      closeProfileSheet,
      setHairProfile,
      clearHairProfile,
      toggleSaveWork,
      toggleSavePost,
      toggleFollowDesigner,
      toggleEmpathyPost,
      toggleCheerPost,
      votePoll,
      addLoungePost,
      addLoungeComment,
      sendDirectMessage,
      submitInquiry,
    }),
    [
      state,
      hydrated,
      allPosts,
      messagesByDesigner,
      isProfileSheetOpen,
      openProfileSheet,
      closeProfileSheet,
      setHairProfile,
      clearHairProfile,
      toggleSaveWork,
      toggleSavePost,
      toggleFollowDesigner,
      toggleEmpathyPost,
      toggleCheerPost,
      votePoll,
      addLoungePost,
      addLoungeComment,
      sendDirectMessage,
      submitInquiry,
    ],
  );

  return (
    <HairStoreContext.Provider value={value}>{children}</HairStoreContext.Provider>
  );
}

export function useHairStore(): HairStoreContextValue {
  const ctx = useContext(HairStoreContext);
  if (!ctx) {
    throw new Error("useHairStore must be used inside HairStoreProvider.");
  }
  return ctx;
}
