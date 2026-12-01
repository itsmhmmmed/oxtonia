import { CONTACT_EMAIL, useLang } from "@/lib/i18n";
import { Logo } from "./Logo";
import { COLUMN, TraceMark } from "./Trace";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-trace/20 section-space relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay" aria-hidden />
      <div className={`${COLUMN} relative z-10`}>
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
          <div className="fade-in-up stagger-1">
            <Logo />
            <p className="mt-4 font-display text-2xl text-foreground md:text-3xl text-gradient-primary">{t.footer.tagline}</p>
          </div>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-end md:gap-8 fade-in-up stagger-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-trace transition-colors font-medium"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              {CONTACT_EMAIL}
            </a>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <TraceMark label={t.footer.status} filled />
              <span>{t.footer.rights}</span>
            </div>
          </div>
        </div>
        {/* Neon divider */}
        <div className="mt-12 section-divider" aria-hidden />
      </div>
    </footer>
  );
}
