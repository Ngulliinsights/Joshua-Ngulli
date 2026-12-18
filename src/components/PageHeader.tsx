import Link from "next/link";
import { profile } from "@/data/portfolio";
import { NiMark } from "./NiMark";

export function PageHeader() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-obsidian"
      >
        Skip to content
      </a>
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="group flex items-center gap-3 py-1.5 text-parchment">
            <NiMark className="h-6 w-auto shrink-0" />
            <span className="flex flex-col leading-tight">
              <span className="font-semibold">{profile.shortName}</span>
              <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-accent">
                {profile.brand}
              </span>
            </span>
          </Link>
          <Link href="/#work" className="py-2 text-sm text-body transition-colors hover:text-parchment">
            ← All work
          </Link>
        </div>
      </header>
    </>
  );
}
