import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      className="flex rounded-sm border border-border p-0.5 text-xs font-medium"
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
              ? "bg-secondary text-foreground"
              : "text-muted-foreground hover:text-foreground",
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
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-background transition-colors duration-300",
        scrolled || open ? "border-border" : "border-transparent",
      )}
    >
      <nav className={cn(COLUMN, "flex h-16 items-center justify-between gap-10")}>
        <a href="#top" aria-label="OXTONIA" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-10 xl:flex">
          {LINKS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <LangToggle />
          <Button
            asChild
            variant="primary"
            size="sm"
            className="hidden h-10 px-6 text-sm font-medium sm:inline-flex"
          >
            <a href="#contact">{t.nav.cta}</a>
          </Button>
          <button
            type="button"
            className="cursor-pointer rounded-md p-2 text-foreground transition-colors duration-200 hover:bg-accent/20 xl:hidden"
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
            "max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border pt-4 pb-8 xl:hidden",
          )}
        >
          <ul className="flex flex-col">
            {LINKS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-5 font-medium text-base text-foreground transition-colors duration-200 hover:bg-accent/10"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="primary" size="xl" className="mt-8 w-full">
            <a href="#contact" onClick={() => setOpen(false)}>
              {t.nav.cta}
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
