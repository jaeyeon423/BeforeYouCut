"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  BadgeCheck,
  Bookmark,
  ClipboardCheck,
  Heart,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { getDesignerById, getWorkById } from "@/data/mokdong-seed";
import { useHairStore } from "@/context/hair-store";
import {
  DEFAULT_HAIR_PROFILE,
  formatHairShort,
  formatHairSummary,
} from "@/lib/hair-matching";
import { HairProfileEditor } from "@/components/hair-profile-sheet";
import { WorkVisual } from "@/components/work-visual";
import type { Designer, HairWork, LoungePost } from "@/types/hair";

type MyHairTab = "saved" | "designers" | "inquiries";

export function MyHairView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const tab: MyHairTab =
    tabParam === "designers" || tabParam === "inquiries" ? tabParam : "saved";

  const {
    hairProfile,
    setHairProfile,
    clearHairProfile,
    allPosts,
    savedWorkIds,
    savedPostIds,
    toggleSaveWork,
    toggleSavePost,
    followedDesignerIds,
    toggleFollowDesigner,
    inquiries,
  } = useHairStore();

  const [editing, setEditing] = useState(false);

  const savedWorks = savedWorkIds
    .map((id) => getWorkById(id))
    .filter((item): item is HairWork => item !== undefined);

  const savedPosts = savedPostIds
    .map((id) => allPosts.find((post) => post.id === id))
    .filter((item): item is LoungePost => item !== undefined);

  const followedDesigners = followedDesignerIds
    .map((id) => getDesignerById(id))
    .filter((item): item is Designer => item !== undefined);

  const totalSavedCount = savedWorks.length + savedPosts.length;

  const selectTab = (nextTab: MyHairTab) => {
    const query = nextTab === "saved" ? "" : `?tab=${nextTab}`;
    router.replace(`/my-hair${query}`, { scroll: false });
  };

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-[#ECE9E2] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md">
        <h1 className="text-base font-bold text-[#1C1B19]">내 모질함</h1>
        <p className="text-[11px] text-[#63605A]">
          로그인 없이 내 브라우저에 저장되는 나만의 헤어 스크랩북
        </p>
      </header>

      <div className="space-y-4 px-4 py-4">
        <section className="rounded-2xl border border-[#ECE9E2] bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C85A32]">
                <Sparkles className="h-3.5 w-3.5" />
                나의 4축 모질 프로필
              </span>
              {hairProfile ? (
                <p className="mt-1 text-sm font-bold leading-snug text-[#1C1B19]">
                  {formatHairSummary(hairProfile)}
                </p>
              ) : (
                <p className="mt-1 text-xs text-[#63605A]">
                  모질을 설정하면 피드와 스타일에서 나와 비슷한 머리만 딱 골라
                  표시해 드려요.
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {hairProfile ? (
                <button
                  type="button"
                  onClick={() => {
                    clearHairProfile();
                    setEditing(false);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#ECE9E2] px-2.5 py-1.5 text-[11px] font-medium text-[#63605A]"
                >
                  <RotateCcw className="h-3 w-3" />
                  초기화
                </button>
              ) : null}
              <button
                type="button"
                aria-expanded={editing}
                onClick={() => {
                  if (editing) {
                    setEditing(false);
                    return;
                  }
                  if (!hairProfile) {
                    setHairProfile(DEFAULT_HAIR_PROFILE);
                  }
                  setEditing(true);
                }}
                className="shrink-0 whitespace-nowrap rounded-lg bg-[#1C1B19] px-3 py-1.5 text-[11px] font-semibold text-white"
              >
                {editing ? "완료" : hairProfile ? "수정" : "설정하기"}
              </button>
            </div>
          </div>

          {editing ? (
            <div className="mt-4 border-t border-[#ECE9E2] pt-4">
              <HairProfileEditor
                value={hairProfile ?? DEFAULT_HAIR_PROFILE}
                onChange={setHairProfile}
              />
            </div>
          ) : null}
        </section>

        <div>
          <div
            role="tablist"
            aria-label="내 모질함 탭"
            className="grid grid-cols-3 rounded-xl bg-[#F3F1EC] p-1 text-xs font-semibold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "saved"}
              onClick={() => selectTab("saved")}
              className={`rounded-lg py-1.5 transition-colors ${
                tab === "saved"
                  ? "bg-white text-[#1C1B19] shadow-xs"
                  : "text-[#63605A]"
              }`}
            >
              저장함 ({totalSavedCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "designers"}
              onClick={() => selectTab("designers")}
              className={`rounded-lg py-1.5 transition-colors ${
                tab === "designers"
                  ? "bg-white text-[#1C1B19] shadow-xs"
                  : "text-[#63605A]"
              }`}
            >
              관심 디자이너 ({followedDesigners.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "inquiries"}
              onClick={() => selectTab("inquiries")}
              className={`rounded-lg py-1.5 transition-colors ${
                tab === "inquiries"
                  ? "bg-white text-[#1C1B19] shadow-xs"
                  : "text-[#63605A]"
              }`}
            >
              사전 문의 ({inquiries.length})
            </button>
          </div>

          {tab === "saved" ? (
            totalSavedCount === 0 ? (
              <div className="mt-3 rounded-2xl border border-[#ECE9E2] bg-white p-6 text-center">
                <p className="text-xs font-semibold text-[#1C1B19]">
                  저장한 사연이나 스타일이 아직 없어요
                </p>
                <p className="mt-1 text-[11px] text-[#63605A]">
                  피드에서 마음에 드는 사연이나 헤어 스타일을 저장해 두세요.
                </p>
                <div className="mt-3 flex justify-center gap-2">
                  <Link
                    href="/"
                    className="rounded-xl border border-[#ECE9E2] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1B19]"
                  >
                    일상 피드 보기
                  </Link>
                  <Link
                    href="/cut"
                    className="rounded-xl bg-[#1C1B19] px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    스타일 구경하기
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-3 space-y-4">
                {savedPosts.length > 0 ? (
                  <div>
                    <h2 className="mb-2 text-xs font-bold text-[#63605A]">
                      저장한 이웃 사연 ({savedPosts.length})
                    </h2>
                    <div className="space-y-2.5">
                      {savedPosts.map((post) => (
                        <div
                          key={post.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-[#ECE9E2] bg-white p-3"
                        >
                          <Link
                            href={`/lounge/${post.id}`}
                            className="flex min-w-0 items-center gap-3"
                          >
                            <div className="h-12 w-14 shrink-0 overflow-hidden rounded-xl border border-[#ECE9E2]">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={post.illustrationUrl}
                                alt={post.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <span className="text-[10px] font-semibold text-[#C85A32]">
                                {post.mood}
                              </span>
                              <p className="line-clamp-1 text-xs font-bold text-[#1C1B19]">
                                {post.title}
                              </p>
                              <p className="text-[11px] text-[#63605A]">
                                {post.authorAlias}
                              </p>
                            </div>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleSavePost(post.id)}
                            aria-label={`${post.title} 사연 저장 해제`}
                            className="shrink-0 p-1.5 text-[#C85A32]"
                          >
                            <Bookmark className="h-4 w-4 fill-[#C85A32]" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {savedWorks.length > 0 ? (
                  <div>
                    <h2 className="mb-2 text-xs font-bold text-[#63605A]">
                      스크랩한 스타일 ({savedWorks.length})
                    </h2>
                    <div className="grid grid-cols-2 gap-3">
                      {savedWorks.map((work) => (
                        <div
                          key={work.id}
                          className="relative overflow-hidden rounded-2xl border border-[#ECE9E2] bg-white"
                        >
                          <Link href={`/works/${work.id}`} className="block">
                            <WorkVisual
                              preset={work.visualPreset}
                              imageUrl={work.imageUrl}
                              alt={work.title}
                              variant="card"
                            />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleSaveWork(work.id)}
                            aria-label={`${work.title} 스크랩 해제`}
                            className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#C85A32]"
                          >
                            <Heart className="h-3.5 w-3.5 fill-[#C85A32]" />
                          </button>
                          <Link
                            href={`/works/${work.id}`}
                            className="block p-2.5"
                          >
                            <p className="line-clamp-2 text-xs font-semibold text-[#1C1B19]">
                              {work.title}
                            </p>
                            <p className="mt-1 truncate text-[11px] text-[#63605A]">
                              {formatHairShort(work.customerHair)}
                            </p>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            )
          ) : null}

          {tab === "designers" ? (
            followedDesigners.length === 0 ? (
              <div className="mt-3 rounded-2xl border border-[#ECE9E2] bg-white p-6 text-center">
                <p className="text-xs font-semibold text-[#1C1B19]">
                  저장한 관심 디자이너가 없습니다
                </p>
                <p className="mt-1 text-[11px] text-[#63605A]">
                  마음에 드는 목동 디자이너를 저장하면 빈 타임·휴무 소식을
                  모아볼 수 있어요.
                </p>
                <Link
                  href="/designers"
                  className="mt-3 inline-block rounded-xl bg-[#1C1B19] px-4 py-2 text-xs font-semibold text-white"
                >
                  목동 디자이너 3인 보기
                </Link>
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                {followedDesigners.map((designer) => (
                  <div
                    key={designer.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#ECE9E2] bg-white p-3.5"
                  >
                    <Link
                      href={`/designers/${designer.id}`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-[#ECE9E2] bg-[#FAF6F0]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={designer.avatarUrl}
                          alt={designer.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-bold text-[#1C1B19]">
                            {designer.name}
                          </span>
                          {designer.verified ? (
                            <BadgeCheck className="h-4 w-4 text-[#3949AB]" />
                          ) : null}
                        </div>
                        <p className="truncate text-[11px] text-[#63605A]">
                          {designer.area} · {designer.salonName}
                        </p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleFollowDesigner(designer.id)}
                      aria-label={`${designer.name} 디자이너 관심 저장 해제`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C85A32] bg-[#FDF0EB] px-2.5 py-1 text-[11px] font-semibold text-[#C85A32]"
                    >
                      <Bookmark className="h-3 w-3 fill-[#C85A32]" />
                      해제
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : null}

          {tab === "inquiries" ? (
            inquiries.length === 0 ? (
              <div className="mt-3 rounded-2xl border border-[#ECE9E2] bg-white p-6 text-center">
                <p className="text-xs font-semibold text-[#1C1B19]">
                  보낸 사전 문의 카드가 없습니다
                </p>
                <p className="mt-1 text-[11px] text-[#63605A]">
                  디자이너 프로필에서 내 4축 모질과 시술 이력을 카드 형태로 먼저
                  보내보세요.
                </p>
                <Link
                  href="/designers"
                  className="mt-3 inline-block rounded-xl bg-[#1C1B19] px-4 py-2 text-xs font-semibold text-white"
                >
                  디자이너 찾아보기
                </Link>
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                {inquiries.map((inq) => (
                  <article
                    key={inq.id}
                    className="rounded-2xl border border-[#ECE9E2] bg-white p-4 text-xs"
                  >
                    <div className="flex items-center justify-between border-b border-[#ECE9E2] pb-2">
                      <span className="inline-flex items-center gap-1 font-bold text-[#1C1B19]">
                        <ClipboardCheck className="h-3.5 w-3.5 text-[#1D6F52]" />
                        {inq.designerName} 디자이너 · {inq.desiredCategory}
                      </span>
                      <span className="text-[11px] text-[#969188]">
                        {inq.createdAtLabel}
                      </span>
                    </div>
                    <p className="mt-2 font-medium text-[#C85A32]">
                      {formatHairSummary(inq.hairProfile)}
                    </p>
                    <p className="mt-1 text-[#63605A]">
                      이력: {inq.historyFlags.join(", ")} · 희망:{" "}
                      {inq.preferredWindow}
                    </p>
                    {inq.memo ? (
                      <p className="mt-1.5 rounded-lg bg-[#FAF9F6] p-2 text-[#1C1B19]">
                        {inq.memo}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            )
          ) : null}
        </div>
      </div>
    </div>
  );
}
