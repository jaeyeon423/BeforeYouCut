"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Heart,
  MessageSquare,
  PenLine,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { useHairStore } from "@/context/hair-store";
import {
  DEFAULT_HAIR_PROFILE,
  LOUNGE_TOPICS,
  calculateHairMatch,
  formatHairShort,
  validateLoungeText,
} from "@/lib/hair-matching";
import { HairBadgeRow } from "@/components/hair-badge";
import { HairProfileEditor } from "@/components/hair-profile-sheet";
import type { HairProfile, LoungeTopic } from "@/types/hair";

export function LoungeView() {
  const {
    hairProfile,
    allPosts,
    likedPostIds,
    toggleLikePost,
    addLoungePost,
    openProfileSheet,
  } = useHairStore();

  const [selectedTopic, setSelectedTopic] = useState<LoungeTopic | "전체">(
    "전체",
  );
  const [sameHairOnly, setSameHairOnly] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);

  const [draftTopic, setDraftTopic] = useState<LoungeTopic>("머리 고민");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [draftHair, setDraftHair] = useState<HairProfile>(
    hairProfile ?? DEFAULT_HAIR_PROFILE,
  );
  const [showHairPicker, setShowHairPicker] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      if (selectedTopic !== "전체" && post.topic !== selectedTopic) {
        return false;
      }
      if (sameHairOnly && hairProfile) {
        return calculateHairMatch(hairProfile, post.hairProfile).matchedAxes >= 2;
      }
      return true;
    });
  }, [allPosts, hairProfile, sameHairOnly, selectedTopic]);

  const handleOpenComposer = () => {
    setDraftHair(hairProfile ?? DEFAULT_HAIR_PROFILE);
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

    addLoungePost({
      topic: draftTopic,
      title: draftTitle,
      body: draftBody,
      hairProfile: draftHair,
    });

    setDraftTitle("");
    setDraftBody("");
    setFormError(null);
    setIsComposerOpen(false);
  };

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-bold text-[#1C1B19]">
              89일 일상 헤어 라운지
            </h1>
            <p className="text-[11px] text-[#63605A]">
              모질 배지 익명 고객과 현직 디자이너가 함께 나누는 헤어 수다
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenComposer}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1C1B19] px-3 py-1.5 text-xs font-semibold text-white"
          >
            <PenLine className="h-3.5 w-3.5" />
            글쓰기
          </button>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 rounded-xl bg-[#EEF0FA]/75 px-3 py-2 text-[11px] text-[#3949AB]">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
          <span>
            방문 매장 비공개 · 댓글 내 호객·연락처·매장 홍보는 자동 차단됩니다.
          </span>
        </div>
      </header>

      <div className="space-y-3 px-4 pt-3 pb-4">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
          {(["전체", ...LOUNGE_TOPICS] as const).map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#1C1B19] text-white"
                    : "border border-[#ECE9E2] bg-white text-[#63605A]"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (!hairProfile) {
                openProfileSheet();
                return;
              }
              setSameHairOnly((prev) => !prev);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              sameHairOnly && hairProfile
                ? "border-[#C85A32] bg-[#FDF0EB] text-[#C85A32]"
                : "border-[#ECE9E2] bg-white text-[#63605A]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {hairProfile
              ? "비슷한 모질 고민만 보기"
              : "내 모질 설정하고 맞춤 고민 보기"}
          </button>

          <span className="text-[11px] text-[#969188] tabular-nums">
            게시글 {filteredPosts.length}개
          </span>
        </div>

        <div className="space-y-3">
          {filteredPosts.map((post) => {
            const liked = likedPostIds.includes(post.id);
            const designerReplyCount = post.comments.filter(
              (c) => c.authorType === "designer",
            ).length;

            return (
              <article
                key={post.id}
                className="rounded-2xl border border-[#ECE9E2] bg-white p-4 transition-shadow hover:shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-[#F3F1EC] px-2 py-0.5 text-[10px] font-semibold text-[#63605A]">
                      {post.topic}
                    </span>
                    {designerReplyCount > 0 ? (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-[#EEF0FA] px-2 py-0.5 text-[10px] font-semibold text-[#3949AB]">
                        <BadgeCheck className="h-3 w-3" />
                        현직 디자이너 답변 {designerReplyCount}
                      </span>
                    ) : null}
                  </div>
                  <span className="text-[11px] text-[#969188]">
                    {post.createdLabel}
                  </span>
                </div>

                <Link href={`/lounge/${post.id}`} className="mt-2.5 block">
                  <h2 className="text-sm font-bold leading-snug text-[#1C1B19]">
                    {post.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#63605A]">
                    {post.body}
                  </p>
                </Link>

                <div className="mt-3">
                  <HairBadgeRow profile={post.hairProfile} compact />
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[#ECE9E2] pt-2.5 text-xs text-[#63605A]">
                  <span className="text-[11px] text-[#969188]">
                    {post.authorAlias}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleLikePost(post.id)}
                      className={`inline-flex items-center gap-1 text-xs font-medium tabular-nums ${
                        liked ? "text-[#C85A32]" : "text-[#63605A]"
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${
                          liked ? "fill-[#C85A32] text-[#C85A32]" : ""
                        }`}
                      />
                      {post.likesCount + (liked ? 1 : 0)}
                    </button>
                    <Link
                      href={`/lounge/${post.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#63605A] tabular-nums"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      {post.comments.length}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {isComposerOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center"
          onClick={() => setIsComposerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-lounge-post-title"
        >
          <div
            className="max-h-[90dvh] w-full max-w-[480px] overflow-y-auto rounded-t-3xl bg-[#FAF9F6] p-5 shadow-xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2
                id="new-lounge-post-title"
                className="text-base font-bold text-[#1C1B19]"
              >
                라운지에 모질 고민·팁 남기기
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
                  주제 선택
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LOUNGE_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setDraftTopic(topic)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        draftTopic === topic
                          ? "bg-[#1C1B19] text-white"
                          : "border border-[#ECE9E2] bg-white text-[#63605A]"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#ECE9E2] bg-white p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1C1B19]">
                    작성자 모질 배지 (익명)
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowHairPicker((prev) => !prev)}
                    className="text-xs font-medium text-[#C85A32]"
                  >
                    {showHairPicker ? "접기" : "모질 변경"}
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
                  htmlFor="lounge-post-title"
                  className="mb-1 block text-xs font-semibold text-[#1C1B19]"
                >
                  제목
                </label>
                <input
                  id="lounge-post-title"
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  placeholder="예: 반곱슬 단발, 아침마다 바깥으로 뻗칠 때 어떻게 말리나요?"
                  className="w-full rounded-xl border border-[#ECE9E2] bg-white px-3 py-2.5 text-xs text-[#1C1B19] placeholder:text-[#969188] focus:border-[#1C1B19] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="lounge-post-body"
                  className="mb-1 block text-xs font-semibold text-[#1C1B19]"
                >
                  내용
                </label>
                <textarea
                  id="lounge-post-body"
                  rows={4}
                  value={draftBody}
                  onChange={(e) => setDraftBody(e.target.value)}
                  placeholder="고민되는 모질 상태나 사용 중인 홈케어 루틴을 편하게 적어주세요."
                  className="w-full rounded-xl border border-[#ECE9E2] bg-white px-3 py-2.5 text-xs text-[#1C1B19] placeholder:text-[#969188] focus:border-[#1C1B19] focus:outline-none"
                />
              </div>

              {formError ? (
                <p className="rounded-xl bg-[#FDF0EB] px-3 py-2 text-xs font-medium text-[#C85A32]">
                  {formError}
                </p>
              ) : null}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#1C1B19] py-3 text-sm font-semibold text-white"
              >
                익명으로 글 올리기
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
