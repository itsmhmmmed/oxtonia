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
      className="flex rounded-lg border border-trace/30 p-1 text-xs font-medium bg-card/50 backdrop-blur-sm"
    >
      {(["fr", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "cursor-pointer rounded-md px-3 py-1.5 transition-all duration-200",
            lang === l
              ? "bg-trace text-signal shadow-[0_0_12px_var(--trace)/40] text-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-accent/10",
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
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-trace/20 shadow-[0_4px_40px_-10px_rgba(0,0,0,0.5)]"
          : "bg-transparent border-transparent"
      )}
    >
      <nav className={cn(COLUMN, "flex h-18 items-center justify-between gap-10")}>
        <a href="#top" aria-label="OXTONIA" onClick={() => setOpen(false)} className="lift-hover">
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 xl:flex">
          {LINKS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="relative whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-trace after:transition-all hover:after:w-full"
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
            className="hidden h-11 px-7 text-sm font-medium sm:inline-flex card-glow border-trace/30 hover:border-trace/60"
          >
            <a href="#contact">{t.nav.cta}</a>
          </Button>
          <button
            type="button"
            className="cursor-pointer rounded-lg p-2 text-foreground transition-colors duration-200 hover:bg-accent/10 hover:text-trace xl:hidden card-edgy"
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
            "max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border pt-6 pb-10 xl:hidden bg-background/95 backdrop-blur-xl"
          )}
        >
          <ul className="flex flex-col gap-1">
            {LINKS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg border border-transparent py-4 px-5 font-medium text-base text-muted-foreground transition-all duration-200 hover:text-foreground hover:bg-trace/10 hover:border-trace/20"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="primary" size="xl" className="mt-6 w-full card-glow border-trace/30 hover:border-trace/60">
            <a href="#contact" onClick={() => setOpen(false)}>
              {t.nav.cta}
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
