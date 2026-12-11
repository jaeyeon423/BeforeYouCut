"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  ChevronRight,
  MessageSquare,
  Send,
  ShieldAlert,
} from "lucide-react";
import {
  getCustomerById,
  getDesignerById,
  getWorkById,
} from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import { validateLoungeText } from "@/lib/hair-matching";
import { HairBadgeRow } from "@/components/hair-badge";
import { WorkVisual } from "@/components/work-visual";

export function LoungeDetailView({ postId }: { postId: string }) {
  const {
    hydrated,
    allPosts,
    hairProfile,
    empathyPostIds,
    cheeredPostIds,
    savedPostIds,
    pollVotes,
    toggleEmpathyPost,
    toggleCheerPost,
    toggleSavePost,
    votePoll,
    addLoungeComment,
  } = useHairStore();

  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState<string | null>(null);

  const post = allPosts.find((item) => item.id === postId);
  if (!post) {
    if (!hydrated) {
      return (
        <div className="px-4 py-12 text-center text-xs text-[#969188]">
          사연을 불러오는 중입니다...
        </div>
      );
    }
    notFound();
  }

  const customer = post.customerId
    ? getCustomerById(post.customerId)
    : undefined;
  const linkedWork = post.linkedWorkId
    ? getWorkById(post.linkedWorkId)
    : undefined;
  const linkedDesigner = linkedWork
    ? getDesignerById(linkedWork.designerId)
    : undefined;

  const hasEmpathy = empathyPostIds.includes(post.id);
  const hasCheer = cheeredPostIds.includes(post.id);
  const isSaved = savedPostIds.includes(post.id);

  const vote = pollVotes[post.id];
  const pollTotalA = (post.poll?.votesA ?? 0) + (vote === "A" ? 1 : 0);
  const pollTotalB = (post.poll?.votesB ?? 0) + (vote === "B" ? 1 : 0);
  const pollTotal = pollTotalA + pollTotalB;
  const pollPctA =
    pollTotal > 0 ? Math.round((pollTotalA / pollTotal) * 100) : 50;
  const pollPctB = 100 - pollPctA;

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateLoungeText(commentText);
    if (!check.ok) {
      setCommentError(check.reason);
      return;
    }

    addLoungeComment({
      postId: post.id,
      body: commentText,
      hairProfile,
    });
    setCommentText("");
    setCommentError(null);
  };

  return (
    <div>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19]"
        >
          <ArrowLeft className="h-4 w-4" />
          일상 피드로
        </Link>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-[#F3F1EC] px-2 py-0.5 text-[11px] font-semibold text-[#63605A]">
            {post.mood}
          </span>
          <button
            type="button"
            onClick={() => toggleSavePost(post.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? "사연 저장 해제" : "사연 저장"}
            className="rounded-full p-1 text-[#63605A]"
          >
            <Bookmark
              className={`h-4 w-4 ${
                isSaved ? "fill-[#C85A32] text-[#C85A32]" : ""
              }`}
            />
          </button>
        </div>
      </header>

      <div className="space-y-4 px-4 py-4">
        <article className="overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white">
          <WorkVisual
            imageUrl={post.illustrationUrl}
            alt={post.title}
            variant="story"
          />

          <div className="p-4">
            <div className="flex items-center justify-between text-xs text-[#969188]">
              <span className="font-medium text-[#63605A]">
                {post.authorAlias} · {customer?.area ?? "목동"}
              </span>
              <span>{post.createdLabel}</span>
            </div>

            <h1 className="mt-2 text-base font-bold leading-snug text-[#1C1B19]">
              {post.title}
            </h1>

            <div className="mt-2.5">
              <HairBadgeRow profile={post.hairProfile} />
            </div>

            <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-[#1C1B19]">
              {post.body}
            </p>

            {post.poll ? (
              <div className="mt-4 space-y-2 rounded-xl border border-[#ECE9E2] bg-[#FAF6F0] p-3">
                <p className="text-xs font-bold text-[#1C1B19]">
                  {post.poll.question}
                </p>
                {(["A", "B"] as const).map((choice) => {
                  const label =
                    choice === "A" ? post.poll!.optionA : post.poll!.optionB;
                  const pct = choice === "A" ? pollPctA : pollPctB;
                  const isSelected = vote === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => votePoll(post.id, choice)}
                      className={`relative w-full overflow-hidden rounded-lg border px-3 py-2 text-left text-xs ${
                        isSelected
                          ? "border-[#C85A32] bg-[#FDF0EB]/70"
                          : "border-[#ECE9E2] bg-white"
                      }`}
                    >
                      {vote ? (
                        <span
                          className={`absolute inset-y-0 left-0 ${
                            isSelected ? "bg-[#C85A32]/18" : "bg-[#ECE9E2]/60"
                          }`}
                          style={{ width: `${pct}%` }}
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="relative flex items-center justify-between">
                        <span className="font-medium text-[#1C1B19]">
                          {label}
                        </span>
                        {vote ? (
                          <span className="font-bold tabular-nums">{pct}%</span>
                        ) : null}
                      </span>
                    </button>
                  );
                })}
                {vote ? (
                  <p className="text-[11px] font-medium text-[#63605A]">
                    {post.poll.hairInsight}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECE9E2] pt-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-pressed={hasEmpathy}
                  onClick={() => toggleEmpathyPost(post.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold tabular-nums ${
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
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold tabular-nums ${
                    hasCheer
                      ? "bg-[#EBF6F1] text-[#1D6F52]"
                      : "bg-[#FAF9F6] text-[#63605A]"
                  }`}
                >
                  <span>✨</span>
                  머리 예뻐요 {post.styleLikeCount + (hasCheer ? 1 : 0)}
                </button>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#63605A] tabular-nums">
                <MessageSquare className="h-3.5 w-3.5" />
                댓글 {post.comments.length}
              </span>
            </div>
          </div>
        </article>

        {linkedWork && linkedDesigner ? (
          <Link
            href={`/works/${linkedWork.id}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#ECE9E2] bg-white p-3.5"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#ECE9E2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={linkedWork.imageUrl}
                  alt={linkedWork.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#C85A32]">
                  이 사연과 연결된 스타일
                </p>
                <p className="truncate text-xs font-bold text-[#1C1B19]">
                  {linkedWork.title}
                </p>
                <p className="truncate text-[11px] text-[#63605A]">
                  {linkedWork.stylingLabel} · {linkedDesigner.name} (
                  {linkedDesigner.area})
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#969188]" />
          </Link>
        ) : null}

        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-[#1C1B19]">
              목동 이웃 &amp; 현직 디자이너 수다 ({post.comments.length})
            </h2>
            <span className="inline-flex items-center gap-1 text-[10px] text-[#3949AB]">
              <ShieldAlert className="h-3 w-3" />
              직접 호객 금지
            </span>
          </div>

          {post.comments.map((comment) => {
            const designer = comment.designerId
              ? getDesignerById(comment.designerId)
              : undefined;

            if (comment.authorType === "designer") {
              return (
                <div
                  key={comment.id}
                  className="rounded-2xl border border-[#3949AB]/20 bg-[#EEF0FA]/55 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#3949AB] px-2 py-0.5 text-[10px] font-semibold text-white">
                        <BadgeCheck className="h-3 w-3" />
                        현직 인증 디자이너
                      </span>
                      <span className="text-xs font-bold text-[#1C1B19]">
                        {comment.authorName}
                        {designer ? ` (${designer.area})` : ""}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#969188]">
                      {comment.createdLabel}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#1C1B19]">
                    {comment.body}
                  </p>

                  {designer ? (
                    <div className="mt-2.5 flex justify-end">
                      <Link
                        href={`/designers/${designer.id}`}
                        className="text-[11px] font-semibold text-[#3949AB] hover:underline"
                      >
                        {designer.name} 디자이너 스타일 · 팩트% 보기 →
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <div
                key={comment.id}
                className="rounded-2xl border border-[#ECE9E2] bg-white p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1C1B19]">
                    {comment.authorName}
                  </span>
                  <span className="text-[11px] text-[#969188]">
                    {comment.createdLabel}
                  </span>
                </div>
                {comment.hairProfile ? (
                  <div className="mt-1.5">
                    <HairBadgeRow profile={comment.hairProfile} compact />
                  </div>
                ) : null}
                <p className="mt-2 text-xs leading-relaxed text-[#63605A]">
                  {comment.body}
                </p>
              </div>
            );
          })}
        </section>

        <form
          onSubmit={handleSubmitComment}
          className="rounded-2xl border border-[#ECE9E2] bg-white p-3"
        >
          <p className="mb-2 text-[11px] font-medium text-[#63605A]">
            {hairProfile
              ? "내 모질 배지가 댓글에 자동으로 함께 표시됩니다."
              : "익명 이웃으로 댓글을 남길 수 있습니다."}
          </p>
          <div className="flex items-end gap-2">
            <label htmlFor="lounge-comment-input" className="sr-only">
              댓글 내용
            </label>
            <textarea
              id="lounge-comment-input"
              rows={2}
              value={commentText}
              aria-invalid={commentError !== null}
              onChange={(e) => {
                setCommentText(e.target.value);
                if (commentError) setCommentError(null);
              }}
              placeholder="같은 모질 경험이나 손질 팁을 나눠보세요 (카톡·DM·예약 유도는 제한)"
              className="flex-1 resize-none rounded-xl border border-[#ECE9E2] bg-[#FAF9F6] px-3 py-2 text-xs text-[#1C1B19] placeholder:text-[#969188] focus:border-[#1C1B19] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="댓글 등록"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1C1B19] text-white"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          {commentError ? (
            <p
              role="alert"
              className="mt-2 rounded-lg bg-[#FDF0EB] px-2.5 py-1.5 text-[11px] font-medium text-[#C85A32]"
            >
              {commentError}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
