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
import { MOKDONG_LOUNGE_POSTS } from "@/data/mokdong-seed";
import type {
  HairProfile,
  LoungeComment,
  LoungePost,
  LoungeTopic,
  PreConsultInquiry,
  ProcedureCategory,
} from "@/types/hair";

const STORAGE_KEY = "byc_stage1_state_v1";

interface PersistedState {
  hairProfile: HairProfile | null;
  savedWorkIds: string[];
  followedDesignerIds: string[];
  likedPostIds: string[];
  userPosts: LoungePost[];
  userCommentsByPost: Record<string, LoungeComment[]>;
  inquiries: PreConsultInquiry[];
}

const INITIAL_PERSISTED_STATE: PersistedState = {
  hairProfile: null,
  savedWorkIds: [],
  followedDesignerIds: [],
  likedPostIds: [],
  userPosts: [],
  userCommentsByPost: {},
  inquiries: [],
};

interface HairStoreContextValue extends PersistedState {
  hydrated: boolean;
  allPosts: LoungePost[];
  isProfileSheetOpen: boolean;
  openProfileSheet: () => void;
  closeProfileSheet: () => void;
  setHairProfile: (profile: HairProfile) => void;
  clearHairProfile: () => void;
  toggleSaveWork: (workId: string) => void;
  toggleFollowDesigner: (designerId: string) => void;
  toggleLikePost: (postId: string) => void;
  addLoungePost: (input: {
    topic: LoungeTopic;
    title: string;
    body: string;
    hairProfile: HairProfile;
  }) => LoungePost;
  addLoungeComment: (input: {
    postId: string;
    body: string;
    hairProfile: HairProfile | null;
  }) => LoungeComment;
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

function safeParseState(raw: string | null): PersistedState {
  if (!raw) return INITIAL_PERSISTED_STATE;

  try {
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      hairProfile: parsed.hairProfile ?? null,
      savedWorkIds: Array.isArray(parsed.savedWorkIds) ? parsed.savedWorkIds : [],
      followedDesignerIds: Array.isArray(parsed.followedDesignerIds)
        ? parsed.followedDesignerIds
        : [],
      likedPostIds: Array.isArray(parsed.likedPostIds) ? parsed.likedPostIds : [],
      userPosts: Array.isArray(parsed.userPosts) ? parsed.userPosts : [],
      userCommentsByPost:
        parsed.userCommentsByPost && typeof parsed.userCommentsByPost === "object"
          ? parsed.userCommentsByPost
          : {},
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return INITIAL_PERSISTED_STATE;
  }
}

export function HairStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(INITIAL_PERSISTED_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [isProfileSheetOpen, setIsProfileSheetOpen] = useState(false);

  useEffect(() => {
    const loaded = safeParseState(window.localStorage.getItem(STORAGE_KEY));
    // Hydrate from localStorage after mount to keep server/client initial HTML identical.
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
    setState((prev) => {
      const exists = prev.savedWorkIds.includes(workId);
      return {
        ...prev,
        savedWorkIds: exists
          ? prev.savedWorkIds.filter((id) => id !== workId)
          : [workId, ...prev.savedWorkIds],
      };
    });
  }, []);

  const toggleFollowDesigner = useCallback((designerId: string) => {
    setState((prev) => {
      const exists = prev.followedDesignerIds.includes(designerId);
      return {
        ...prev,
        followedDesignerIds: exists
          ? prev.followedDesignerIds.filter((id) => id !== designerId)
          : [designerId, ...prev.followedDesignerIds],
      };
    });
  }, []);

  const toggleLikePost = useCallback((postId: string) => {
    setState((prev) => {
      const exists = prev.likedPostIds.includes(postId);
      return {
        ...prev,
        likedPostIds: exists
          ? prev.likedPostIds.filter((id) => id !== postId)
          : [...prev.likedPostIds, postId],
      };
    });
  }, []);

  const addLoungePost = useCallback(
    (input: {
      topic: LoungeTopic;
      title: string;
      body: string;
      hairProfile: HairProfile;
    }): LoungePost => {
      const newPost: LoungePost = {
        id: `user-post-${Date.now()}`,
        topic: input.topic,
        title: input.title.trim(),
        body: input.body.trim(),
        authorAlias: "목동 익명 이웃",
        hairProfile: input.hairProfile,
        createdLabel: "방금 전",
        likesCount: 0,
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
        authorName: "목동 익명 이웃",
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

      setState((prev) => ({
        ...prev,
        inquiries: [inquiry, ...prev.inquiries],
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

  const value = useMemo<HairStoreContextValue>(
    () => ({
      ...state,
      hydrated,
      allPosts,
      isProfileSheetOpen,
      openProfileSheet,
      closeProfileSheet,
      setHairProfile,
      clearHairProfile,
      toggleSaveWork,
      toggleFollowDesigner,
      toggleLikePost,
      addLoungePost,
      addLoungeComment,
      submitInquiry,
    }),
    [
      state,
      hydrated,
      allPosts,
      isProfileSheetOpen,
      openProfileSheet,
      closeProfileSheet,
      setHairProfile,
      clearHairProfile,
      toggleSaveWork,
      toggleFollowDesigner,
      toggleLikePost,
      addLoungePost,
      addLoungeComment,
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
