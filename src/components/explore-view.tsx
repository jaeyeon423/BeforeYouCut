"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  Bookmark,
  ChevronRight,
  MessageCircle,
  PenLine,
  Sparkles,
  X,
} from "lucide-react";
import {
  getCustomerById,
  getDesignerById,
  getWorkById,
} from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import {
  DEFAULT_HAIR_PROFILE,
  calculateHairMatch,
  formatHairShort,
  validateLoungeText,
} from "@/lib/hair-matching";
import { HairProfileEditor } from "@/components/hair-profile-sheet";
import { WorkVisual } from "@/components/work-visual";
import type { HairProfile, LoungeTopic, StoryMood } from "@/types/hair";

const MOOD_FILTERS: Array<StoryMood | "전체"> = [
  "전체",
  "변신 성공기",
  "고민·투표",
  "집손질 꿀팁",
];

const MOOD_BADGE_STYLES: Record<StoryMood, string> = {
  "변신 성공기": "bg-[#EBF6F1]/95 text-[#1D6F52]",
  "고민·투표": "bg-[#FDF0EB]/95 text-[#C85A32]",
  "집손질 꿀팁": "bg-[#EEF0FA]/95 text-[#3949AB]",
};

export function ExploreView() {
  const {
    hairProfile,
    allPosts,
    empathyPostIds,
    cheeredPostIds,
    savedPostIds,
    pollVotes,
    toggleEmpathyPost,
    toggleCheerPost,
    toggleSavePost,
    votePoll,
    addLoungePost,
    openProfileSheet,
  } = useHairStore();

  const [selectedMood, setSelectedMood] = useState<StoryMood | "전체">("전체");
  const [sameHairOnly, setSameHairOnly] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);

  const [draftMood, setDraftMood] = useState<StoryMood>("고민·투표");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [draftHair, setDraftHair] = useState<HairProfile>(
    hairProfile ?? DEFAULT_HAIR_PROFILE,
  );
  const [showHairPicker, setShowHairPicker] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const effectiveSameHairOnly = sameHairOnly && hairProfile !== null;

  useEffect(() => {
    if (!isComposerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsComposerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isComposerOpen]);

  const featuredPollPost = useMemo(
    () => allPosts.find((post) => post.poll !== undefined),
    [allPosts],
  );

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      if (selectedMood !== "전체" && post.mood !== selectedMood) {
        return false;
      }
      if (effectiveSameHairOnly && hairProfile) {
        return calculateHairMatch(hairProfile, post.hairProfile).matchedAxes >= 2;
      }
      return true;
    });
  }, [allPosts, effectiveSameHairOnly, hairProfile, selectedMood]);

  const handleOpenComposer = () => {
    setDraftMood("고민·투표");
    setDraftHair(hairProfile ?? DEFAULT_HAIR_PROFILE);
    setShowHairPicker(false);
    setFormError(null);
    setIsComposerOpen(true);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    const titleCheck = validateLoungeText(draftTitle);
    if (!titleCheck.ok) {
      setFormError(titleCheck.reason);
      return;
    }
    const bodyCheck = validateLoungeText(draftBody);
    if (!bodyCheck.ok) {
      setFormError(bodyCheck.reason);
      return;
    }

    const topicMap: Record<StoryMood, LoungeTopic> = {
      "변신 성공기": "변신·후기",
      "고민·투표": "머리 고민",
      "집손질 꿀팁": "홈케어·드라이",
    };

    addLoungePost({
      mood: draftMood,
      topic: topicMap[draftMood],
      title: draftTitle,
      body: draftBody,
      hairProfile: draftHair,
    });

    setDraftTitle("");
    setDraftBody("");
    setShowHairPicker(false);
    setFormError(null);
    setIsComposerOpen(false);
  };

  const featuredVote = featuredPollPost
    ? pollVotes[featuredPollPost.id]
    : undefined;
  const featuredPoll = featuredPollPost?.poll;
  const pollTotalA =
    (featuredPoll?.votesA ?? 0) + (featuredVote === "A" ? 1 : 0);
  const pollTotalB =
    (featuredPoll?.votesB ?? 0) + (featuredVote === "B" ? 1 : 0);
  const pollTotal = pollTotalA + pollTotalB;
  const pollPctA =
    pollTotal > 0 ? Math.round((pollTotalA / pollTotal) * 100) : 50;
  const pollPctB = 100 - pollPctA;

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-[#1C1B19]">
                비포유컷
              </h1>
              <span className="rounded-full bg-[#FDF0EB] px-2 py-0.5 text-[10px] font-semibold text-[#C85A32]">
                목동 이웃 피드
              </span>
            </div>
            <p className="truncate text-[11px] text-[#63605A]">
              남들 머리 사연 구경하다가 내 모질 취향 찾는 곳
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={openProfileSheet}
              className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                hairProfile
                  ? "border-[#C85A32]/40 bg-[#FDF0EB] text-[#C85A32]"
                  : "border-[#ECE9E2] bg-white text-[#1C1B19]"
              }`}
            >
              <Sparkles className="h-3 w-3 shrink-0 text-[#C85A32]" />
              {hairProfile ? "내 모질 ✓" : "내 모질"}
            </button>
            <button
              type="button"
              onClick={handleOpenComposer}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#1C1B19] px-3 py-1.5 text-[11px] font-semibold text-white"
            >
              <PenLine className="h-3 w-3" />
              사연 쓰기
            </button>
          </div>
        </div>
      </header>

      <div className="space-y-4 px-4 pt-3.5 pb-4">
        {featuredPollPost && featuredPoll ? (
          <section className="overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white shadow-2xs">
            <div className="flex items-center gap-3 border-b border-[#ECE9E2] bg-[#FAF6F0] px-4 py-3">
              <div className="h-12 w-14 shrink-0 overflow-hidden rounded-xl border border-[#ECE9E2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredPollPost.illustrationUrl}
                  alt={featuredPollPost.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#C85A32]">
                  오늘의 거울 앞 투표 · 참여 {pollTotal}명
                </span>
                <h2 className="mt-0.5 text-sm font-bold leading-snug text-[#1C1B19]">
                  {featuredPoll.question}
                </h2>
              </div>
            </div>

            <div className="space-y-2 p-3.5">
              {(["A", "B"] as const).map((choice) => {
                const label =
                  choice === "A" ? featuredPoll.optionA : featuredPoll.optionB;
                const pct = choice === "A" ? pollPctA : pollPctB;
                const isSelected = featuredVote === choice;

                return (
                  <button
                    key={choice}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => votePoll(featuredPollPost.id, choice)}
                    className={`relative w-full overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "border-[#C85A32] bg-[#FDF0EB]/60"
                        : "border-[#ECE9E2] bg-[#FAF9F6] hover:border-[#D5CFC4]"
                    }`}
                  >
                    {featuredVote ? (
                      <span
                        className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                          isSelected ? "bg-[#C85A32]/18" : "bg-[#ECE9E2]/60"
                        }`}
                        style={{ width: `${pct}%` }}
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex items-center justify-between gap-2 text-xs">
                      <span
                        className={
                          isSelected
                            ? "font-bold text-[#C85A32]"
                            : "font-medium text-[#1C1B19]"
                        }
                      >
                        {label}
                      </span>
                      {featuredVote ? (
                        <span className="shrink-0 font-bold text-[#1C1B19] tabular-nums">
                          {pct}%
                        </span>
                      ) : (
                        <span className="shrink-0 text-[11px] font-semibold text-[#969188]">
                          투표
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

              <div className="flex items-center justify-between gap-2 pt-1 text-[11px]">
                <span className="truncate font-medium text-[#63605A]">
                  {featuredVote
                    ? featuredPoll.hairInsight
                    : "눌러서 이웃들 선택 결과 바로 보기"}
                </span>
                <Link
                  href={`/lounge/${featuredPollPost.id}`}
                  className="shrink-0 font-semibold text-[#C85A32]"
                >
                  사연·댓글 {featuredPollPost.comments.length} →
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        <div className="flex items-center justify-between gap-2">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
            {MOOD_FILTERS.map((mood) => {
              const active = selectedMood === mood;
              return (
                <button
                  key={mood}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedMood(mood)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#1C1B19] text-white"
                      : "border border-[#ECE9E2] bg-white text-[#63605A]"
                  }`}
                >
                  {mood}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={effectiveSameHairOnly}
            onClick={() => {
              if (!hairProfile) {
                openProfileSheet();
                return;
              }
              setSameHairOnly((prev) => !prev);
            }}
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
              effectiveSameHairOnly
                ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
                : "border-[#ECE9E2] bg-white text-[#63605A]"
            }`}
          >
            내 모질만
          </button>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-[#ECE9E2] bg-white px-5 py-10 text-center">
            <p className="text-sm font-semibold text-[#1C1B19]">
              내 모질과 딱 겹치는 사연이 아직 없어요
            </p>
            <p className="mt-1 text-xs text-[#63605A]">
              전체 목동 이웃들의 머리 사연도 가볍게 둘러보세요!
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedMood("전체");
                setSameHairOnly(false);
              }}
              className="mt-4 rounded-xl bg-[#1C1B19] px-4 py-2 text-xs font-semibold text-white"
            >
              전체 사연 보기
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post) => {
              const customer = post.customerId
                ? getCustomerById(post.customerId)
                : undefined;
              const linkedWork = post.linkedWorkId
                ? getWorkById(post.linkedWorkId)
                : undefined;
              const linkedDesigner = linkedWork
                ? getDesignerById(linkedWork.designerId)
                : undefined;
              const match = calculateHairMatch(hairProfile, post.hairProfile);
              const isMatched = hairProfile !== null && match.matchedAxes >= 3;
              const topComment = post.comments[0];
              const topDesigner = topComment?.designerId
                ? getDesignerById(topComment.designerId)
                : undefined;

              const hasEmpathy = empathyPostIds.includes(post.id);
              const hasCheer = cheeredPostIds.includes(post.id);
              const isSaved = savedPostIds.includes(post.id);

              return (
                <article
                  key={post.id}
                  className="overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{
                          backgroundColor: customer?.avatarBg ?? "#63605A",
                        }}
                      >
                        {(customer?.name ?? post.authorAlias).slice(0, 1)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-xs font-bold text-[#1C1B19]">
                            {post.authorAlias}
                          </span>
                          <span className="shrink-0 text-[11px] text-[#969188]">
                            · {post.createdLabel}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-[#63605A]">
                          {formatHairShort(post.hairProfile)}
                        </p>
                      </div>
                    </div>

                    {isMatched ? (
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FDF0EB] px-2 py-0.5 text-[10px] font-semibold text-[#C85A32]">
                        나랑 모질 똑같아요!
                      </span>
                    ) : null}
                  </div>

                  <div className="relative mx-4 overflow-hidden rounded-2xl border border-[#ECE9E2]">
                    <Link href={`/lounge/${post.id}`} className="block">
                      <WorkVisual
                        imageUrl={post.illustrationUrl}
                        alt={post.title}
                        variant="story"
                      />
                    </Link>
                    <span
                      className={`pointer-events-none absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-xs ${MOOD_BADGE_STYLES[post.mood]}`}
                    >
                      {post.mood}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSavePost(post.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? "사연 저장 해제" : "사연 저장"}
                      className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#63605A] shadow-xs"
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${
                          isSaved ? "fill-[#C85A32] text-[#C85A32]" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <div className="space-y-2.5 px-4 pt-3 pb-3.5">
                    <Link href={`/lounge/${post.id}`} className="block">
                      <h2 className="text-[15px] font-bold leading-snug text-[#1C1B19]">
                        {post.title}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#63605A]">
                        {post.body}
                      </p>
                    </Link>

                    {linkedWork && linkedDesigner ? (
                      <Link
                        href={`/works/${linkedWork.id}`}
                        className="flex items-center justify-between gap-2.5 rounded-xl border border-[#ECE9E2] bg-[#FAF6F0] p-2.5 transition-colors hover:border-[#C85A32]/40"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#ECE9E2]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={linkedWork.imageUrl}
                              alt={linkedWork.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[11px] font-bold text-[#1C1B19]">
                              이 사연 속 스타일 · {linkedWork.title}
                            </p>
                            <p className="truncate text-[10px] text-[#63605A]">
                              {linkedWork.stylingLabel} · {linkedDesigner.name}{" "}
                              ({linkedDesigner.area})
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-[#969188]" />
                      </Link>
                    ) : null}

                    {topComment ? (
                      <Link
                        href={`/lounge/${post.id}`}
                        className="block rounded-xl bg-[#F3F1EC]/70 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-1">
                          {topComment.authorType === "designer" ? (
                            <span className="inline-flex items-center gap-0.5 font-semibold text-[#3949AB]">
                              <BadgeCheck className="h-3 w-3" />
                              {topDesigner?.name ?? topComment.authorName}{" "}
                              디자이너
                            </span>
                          ) : (
                            <span className="font-semibold text-[#1C1B19]">
                              {topComment.authorName}
                            </span>
                          )}
                          <span className="text-[#969188]">·</span>
                          <span className="line-clamp-1 flex-1 text-[#63605A]">
                            {topComment.body}
                          </span>
                        </div>
                      </Link>
                    ) : null}

                    <div className="flex items-center justify-between border-t border-[#ECE9E2] pt-2.5 text-xs">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-pressed={hasEmpathy}
                          onClick={() => toggleEmpathyPost(post.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                            hasEmpathy
                              ? "bg-[#FDF0EB] text-[#C85A32]"
                              : "bg-[#FAF9F6] text-[#63605A]"
                          }`}
                        >
                          <span>😭</span>
                          공감돼요 {post.empathyCount + (hasEmpathy ? 1 : 0)}
                        </button>
                        <button
                          type="button"
                          aria-pressed={hasCheer}
                          onClick={() => toggleCheerPost(post.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                            hasCheer
                              ? "bg-[#EBF6F1] text-[#1D6F52]"
                              : "bg-[#FAF9F6] text-[#63605A]"
                          }`}
                        >
                          <span>✨</span>
                          머리 예뻐요{" "}
                          {post.styleLikeCount + (hasCheer ? 1 : 0)}
                        </button>
                      </div>

                      <Link
                        href={`/lounge/${post.id}`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#63605A] tabular-nums"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        댓글 {post.comments.length}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {isComposerOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center"
          onClick={() => setIsComposerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-story-title"
        >
          <div
            className="max-h-[90dvh] w-full max-w-[480px] overflow-y-auto rounded-t-3xl bg-[#FAF9F6] p-5 shadow-xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2
                id="new-story-title"
                className="text-base font-bold text-[#1C1B19]"
              >
                목동 이웃들에게 내 머리 사연 들려주기
              </h2>
              <button
                type="button"
                onClick={() => setIsComposerOpen(false)}
                className="rounded-full p-1 text-[#63605A]"
                aria-label="닫기"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="mt-4 space-y-3.5">
              <div>
                <p className="mb-1.5 text-xs font-semibold text-[#1C1B19]">
                  어떤 이야기인가요?
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(["고민·투표", "변신 성공기", "집손질 꿀팁"] as const).map(
                    (mood) => (
                      <button
                        key={mood}
                        type="button"
                        aria-pressed={draftMood === mood}
                        onClick={() => setDraftMood(mood)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          draftMood === mood
                            ? "bg-[#1C1B19] text-white"
                            : "border border-[#ECE9E2] bg-white text-[#63605A]"
                        }`}
                      >
                        {mood}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-[#ECE9E2] bg-white p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1C1B19]">
                    함께 표시될 내 모질 (유나)
                  </span>
                  <button
                    type="button"
                    aria-expanded={showHairPicker}
                    onClick={() => setShowHairPicker((prev) => !prev)}
                    className="text-xs font-medium text-[#C85A32]"
                  >
                    {showHairPicker ? "접기" : "모질 바꾸기"}
                  </button>
                </div>
                <p className="mt-1 text-xs text-[#C85A32]">
                  {formatHairShort(draftHair)}
                </p>
                {showHairPicker ? (
                  <div className="mt-3 border-t border-[#ECE9E2] pt-3">
                    <HairProfileEditor
                      value={draftHair}
                      onChange={setDraftHair}
                    />
                  </div>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="story-title-input"
                  className="mb-1 block text-xs font-semibold text-[#1C1B19]"
                >
                  제목
                </label>
                <input
                  id="story-title-input"
                  type="text"
                  value={draftTitle}
                  aria-invalid={formError !== null}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="예: 비 오는 날마다 앞머리 갈라지는데 저만 이런가요?"
                  className="w-full rounded-xl border border-[#ECE9E2] bg-white px-3 py-2.5 text-xs text-[#1C1B19] placeholder:text-[#969188] focus:border-[#1C1B19] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="story-body-input"
                  className="mb-1 block text-xs font-semibold text-[#1C1B19]"
                >
                  이야기
                </label>
                <textarea
                  id="story-body-input"
                  rows={4}
                  value={draftBody}
                  aria-invalid={formError !== null}
                  onChange={(e) => setDraftBody(e.target.value)}
                  placeholder="요즘 머리 때문에 겪은 에피소드나 궁금한 점을 편하게 적어보세요."
                  className="w-full rounded-xl border border-[#ECE9E2] bg-white px-3 py-2.5 text-xs text-[#1C1B19] placeholder:text-[#969188] focus:border-[#1C1B19] focus:outline-none"
                />
              </div>

              {formError ? (
                <p
                  role="alert"
                  className="rounded-xl bg-[#FDF0EB] px-3 py-2 text-xs font-medium text-[#C85A32]"
                >
                  {formError}
                </p>
              ) : null}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#1C1B19] py-3 text-sm font-semibold text-white"
              >
                이웃들에게 공유하기
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
