import { Github, Linkedin, Mail, Youtube } from "lucide-react";
import { CONTACT_EMAIL, useLang } from "@/lib/i18n";
import { Logo } from "./Logo";

const SOCIALS = [
  { label: "LinkedIn", icon: Linkedin },
  { label: "YouTube", icon: Youtube },
  { label: "GitHub", icon: Github },
];

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <Logo />
          <p className="mt-4 font-display text-2xl text-foreground italic">{t.footer.tagline}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-cyan"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {CONTACT_EMAIL}
          </a>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <ul className="flex gap-3">
            {SOCIALS.map(({ label, icon: Icon }) => (
              <li key={label}>
                <a
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-cyan/50 hover:text-cyan"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            {t.footer.rights} · {t.footer.status}
          </p>
        </div>
      </div>
    </footer>
  );
}
