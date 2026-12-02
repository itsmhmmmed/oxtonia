import { Link } from "@tanstack/react-router";
import { CONTACT_EMAIL, PLATFORM_ROUTES, useLang } from "@/lib/i18n";
import { Logo } from "./Logo";
import { COLUMN, TraceMark } from "./Trace";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-border">
      <div className={`${COLUMN} py-12`}>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Link to="/" aria-label="OXTONIA">
              <Logo />
            </Link>
            <p className="mt-4 text-2xl font-medium leading-[1.3] tracking-[-0.3px] text-foreground md:text-3xl">
              {t.footer.tagline}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">
                {t.footer.platformsTitle}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PLATFORM_ROUTES.map(({ href, key }) => (
                  <li key={href}>
                    <Link
                      to={href}
                      className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      {t.nav[key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">
                {t.footer.legalTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {t.footer.legalText}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-8 text-sm text-subtle">
          <TraceMark label={t.footer.status} filled />
          <span>{t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
