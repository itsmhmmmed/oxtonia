import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { COLUMN } from "./Trace";

const LINKS = [
  "concept",
  "labs",
  "science",
  "ethique",
  "souverainete",
  "ecosystem",
  "sos-expert",
  "contact",
] as const;

function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.meta.langToggle}
      className="flex rounded-sm border border-border p-0.5 text-xs font-medium bg-surface-1"
    >
      {(["fr", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "cursor-pointer rounded-sm px-2.5 py-1 transition-colors",
            lang === l
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-surface-2",
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <nav className={cn(COLUMN, "flex h-16 items-center justify-between gap-10")}>
        <a href="#top" aria-label="OXTONIA" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-10 xl:flex">
          {LINKS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground nav-link"
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <LangToggle />
          <a
            href="#contact"
            className="hidden h-10 px-4 text-sm font-medium rounded-md btn-primary sm:inline-flex"
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="cursor-pointer rounded-md p-2 text-foreground transition-colors duration-150 hover:bg-surface-2 xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.meta.closeMenu : t.meta.menu}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className={cn(
            COLUMN,
            "max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border pt-4 pb-8 xl:hidden"
          )}
        >
          <ul className="flex flex-col">
            {LINKS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-5 font-medium text-base text-foreground transition-colors duration-150 hover:bg-surface-2"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-8 w-full btn-primary text-center block"
          >
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
}