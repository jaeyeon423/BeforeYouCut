"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircleHeart, Scissors, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { useHairStore } from "@/context/hair-store";
import { HairProfileSheet } from "@/components/hair-profile-sheet";

const NAV_ITEMS = [
  { href: "/", label: "일상 피드", icon: MessageCircleHeart },
  { href: "/cut", label: "머리 자를 때", icon: Scissors },
  { href: "/my-hair", label: "내 모질함", icon: UserRound },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const {
    hairProfile,
    savedWorkIds,
    savedPostIds,
    inquiries,
    isProfileSheetOpen,
  } = useHairStore();

  const isNavActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname.startsWith("/lounge");
    }
    if (href === "/cut") {
      return (
        pathname === "/cut" ||
        pathname.startsWith("/works") ||
        pathname.startsWith("/designers")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const myBadgeCount =
    savedWorkIds.length + savedPostIds.length + inquiries.length;

  return (
    <div className="min-h-dvh bg-[#F3F1EC] text-[#1C1B19]">
      <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-[#FAF9F6] shadow-[0_0_40px_rgba(28,27,25,0.06)]">
        <main className="flex-1 pb-20">{children}</main>

        <nav
          aria-label="주요 메뉴"
          className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-[#ECE9E2] bg-[#FAF9F6]/95 backdrop-blur-md"
        >
          <div className="grid grid-cols-3">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active = isNavActive(href);
              const showMyDot =
                href === "/my-hair" && (hairProfile !== null || myBadgeCount > 0);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-medium transition-colors ${
                    active
                      ? "text-[#1C1B19]"
                      : "text-[#969188] hover:text-[#63605A]"
                  }`}
                >
                  <span className="relative">
                    <Icon
                      className={`h-5 w-5 ${
                        active ? "stroke-[2.2]" : "stroke-[1.75]"
                      }`}
                    />
                    {showMyDot ? (
                      <span
                        className="absolute -top-0.5 -right-1 h-2 w-2 rounded-full bg-[#C85A32]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </span>
                  <span className={active ? "font-semibold" : undefined}>
                    {label}
                  </span>
                  {active ? (
                    <span className="absolute top-0 h-[2px] w-10 rounded-full bg-[#C85A32]" />
                  ) : null}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      {isProfileSheetOpen ? <HairProfileSheet /> : null}
    </div>
  );
}
