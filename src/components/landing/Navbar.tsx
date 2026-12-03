import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLATFORM_ROUTES, useLang, type Dict, type Lang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { COLUMN } from "./Trace";

const LINKS: ReadonlyArray<{ href: string; key: keyof Dict["nav"] }> = [
  { href: "/", key: "home" },
  ...PLATFORM_ROUTES,
];

function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.meta.langToggle}
      className="flex rounded-lg border border-border bg-card p-0.5 text-xs font-medium"
    >
      {(["fr", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "cursor-pointer rounded-md px-2.5 py-1 transition-colors duration-200",
            lang === l
              ? "bg-secondary text-foreground"
              : "text-subtle hover:text-foreground",
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const label = theme === "dark" ? t.meta.themeToLight : t.meta.themeToDark;
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={theme === "light"}
      className="inline-flex h-8 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors duration-200 hover:text-foreground"
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}

export function Navbar() {
  const { t } = useLang();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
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
        "sticky inset-x-0 top-0 z-50 border-b bg-background",
        scrolled || open ? "border-[var(--hairline-strong)]" : "border-border",
      )}
    >
      <nav className={cn(COLUMN, "flex h-16 items-center justify-between gap-4")}>
        <Link to="/" aria-label="OXTONIA" onClick={() => setOpen(false)} className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-4 xl:flex">
          {LINKS.map(({ href, key }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  to={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap text-xs font-medium transition-colors duration-200 hover:text-foreground",
                    active ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {t.nav[key]}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <LangToggle />
          <ThemeToggle />
          <Button asChild variant="primary" size="sm" className="hidden sm:inline-flex">
            <a href="#contact">{t.nav.contact}</a>
          </Button>
          <button
            type="button"
            className="cursor-pointer rounded-lg p-2 text-foreground transition-colors duration-200 hover:bg-card xl:hidden"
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
            "max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background pt-2 pb-6 xl:hidden",
          )}
        >
          <ul className="flex flex-col">
            {LINKS.map(({ href, key }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    to={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block border-b border-border py-4 text-sm font-medium transition-colors duration-200 hover:bg-card hover:text-foreground",
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {t.nav[key]}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Button asChild variant="primary" size="xl" className="mt-6 w-full">
            <a href="#contact" onClick={() => setOpen(false)}>
              {t.nav.contact}
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
