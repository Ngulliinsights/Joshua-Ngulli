import { navLinks, profile } from "@/data/portfolio";
import { ExtLink } from "./ExtLink";
import { MobileNav } from "./MobileNav";
import { NiMark } from "./NiMark";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-obsidian/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3 py-1.5 text-parchment">
          <NiMark className="h-6 w-auto shrink-0" />
          <span className="flex flex-col leading-tight">
            <span className="font-semibold">{profile.shortName}</span>
            <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-accent">
              {profile.brand}
            </span>
          </span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-sm text-body transition-colors hover:text-parchment"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ExtLink
            href={profile.mailto}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-accent text-accent transition-colors hover:bg-accent hover:text-obsidian sm:h-10 sm:w-auto sm:px-4 sm:text-sm sm:font-medium"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 sm:hidden" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span className="sr-only sm:hidden">Get in touch</span>
            <span className="hidden sm:inline">Get in Touch ↗</span>
          </ExtLink>
          <MobileNav links={navLinks} />
        </div>
      </div>
    </header>
  );
}
