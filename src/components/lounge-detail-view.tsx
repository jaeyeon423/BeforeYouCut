"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Heart,
  MessageSquare,
  Send,
  ShieldAlert,
} from "lucide-react";
import { getDesignerById } from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import { validateLoungeText } from "@/lib/hair-matching";
import { HairBadgeRow } from "@/components/hair-badge";

export function LoungeDetailView({ postId }: { postId: string }) {
  const {
    allPosts,
    hairProfile,
    likedPostIds,
    toggleLikePost,
    addLoungeComment,
  } = useHairStore();

  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState<string | null>(null);

  const post = allPosts.find((item) => item.id === postId);
  if (!post) {
    notFound();
  }

  const liked = likedPostIds.includes(post.id);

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
          href="/lounge"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19]"
        >
          <ArrowLeft className="h-4 w-4" />
          라운지로
        </Link>
        <span className="rounded-md bg-[#F3F1EC] px-2 py-0.5 text-[11px] font-semibold text-[#63605A]">
          {post.topic}
        </span>
      </header>

      <div className="space-y-4 px-4 py-4">
        <article className="rounded-2xl border border-[#ECE9E2] bg-white p-4">
          <div className="flex items-center justify-between text-xs text-[#969188]">
            <span>{post.authorAlias} · 방문 매장 비공개</span>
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

          <div className="mt-4 flex items-center gap-4 border-t border-[#ECE9E2] pt-3">
            <button
              type="button"
              onClick={() => toggleLikePost(post.id)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums ${
                liked ? "text-[#C85A32]" : "text-[#63605A]"
              }`}
            >
              <Heart
                className={`h-4 w-4 ${
                  liked ? "fill-[#C85A32] text-[#C85A32]" : ""
                }`}
              />
              공감 {post.likesCount + (liked ? 1 : 0)}
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#63605A] tabular-nums">
              <MessageSquare className="h-4 w-4" />
              댓글 {post.comments.length}
            </span>
          </div>
        </article>

        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-[#1C1B19]">
              모질 이웃 &amp; 현직 디자이너 의견 ({post.comments.length})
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
                        {designer.name} 디자이너 작업물 · 팩트% 보기 →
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
            <textarea
              rows={2}
              value={commentText}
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
            <p className="mt-2 rounded-lg bg-[#FDF0EB] px-2.5 py-1.5 text-[11px] font-medium text-[#C85A32]">
              {commentError}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
