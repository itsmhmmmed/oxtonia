import { CONTACT_EMAIL, useLang } from "@/lib/i18n";
import { Logo } from "./Logo";
import { COLUMN, TraceMark } from "./Trace";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-hairline">
      <div className={`${COLUMN} py-14`}>
        <Logo />
        <p className="mt-4 font-display text-2xl text-foreground md:text-3xl">{t.footer.tagline}</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground text-link"
        >
          {CONTACT_EMAIL}
        </a>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-subtle">
          <TraceMark label={t.footer.status} filled />
          <span>{t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}