import { useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import {
  PROFILES,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact-form";
import { COLUMN, Heading, TraceMark } from "./Trace";

const EMPTY: ContactValues = { name: "", email: "", profile: "", message: "" };

export function Contact({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
} = {}) {
  const { t } = useLang();
  const c = t.cta;
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof ContactValues) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (key in errors) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  };

  return (
    <section id="contact" className="section-space-xl">
      <div className={COLUMN}>
        <TraceMark label={c.label} filled />
        <div className="mt-6 grid gap-12 lg:grid-cols-2 lg:gap-12">
          <div>
            <Heading>{title ?? c.title}</Heading>
            <p className="mt-6 max-w-[52ch] leading-relaxed text-muted-foreground">
              {subtitle ?? c.subtitle}
            </p>
          </div>

          <div>
            {sent ? (
              <div role="status" className="rounded-2xl border border-border bg-card p-6 md:p-12">
                <h3 className="text-2xl leading-[1.15] tracking-[-1px] text-foreground">{c.successTitle}</h3>
                <p className="mt-4 text-muted-foreground">{c.successText}</p>
                <Button
                  variant="quiet"
                  size="xl"
                  className="mt-6"
                  onClick={() => {
                    setValues(EMPTY);
                    setSent(false);
                  }}
                >
                  {c.again}
                </Button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-6 rounded-2xl border border-border bg-card p-6 md:p-12">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="name" label={c.name} error={errors.name && c.errors.name}>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      className="field"
                      placeholder={c.namePh}
                      value={values.name}
                      onChange={update("name")}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                  </Field>
                  <Field id="email" label={c.email} error={errors.email && c.errors.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="field"
                      placeholder={c.emailPh}
                      value={values.email}
                      onChange={update("email")}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                  </Field>
                </div>
                <Field id="profile" label={c.profile} error={errors.profile && c.errors.profile}>
                  <div className="relative">
                    <select
                      id="profile"
                      name="profile"
                      className="field appearance-none pr-10"
                      value={values.profile}
                      onChange={update("profile")}
                      aria-invalid={!!errors.profile}
                      aria-describedby={errors.profile ? "profile-error" : undefined}
                    >
                      <option value="" disabled>
                        {c.profilePh}
                      </option>
                      {PROFILES.map((p) => (
                        <option key={p} value={p} className="bg-card text-foreground">
                          {c.profiles[p]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-subtle"
                    />
                  </div>
                </Field>
                <Field id="message" label={c.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="field resize-none"
                    placeholder={c.messagePh}
                    value={values.message}
                    onChange={update("message")}
                  />
                </Field>
                <Button type="submit" variant="primary" size="xl" className="w-full sm:w-auto">
                  {c.submit}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | false | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-2 text-sm text-muted-foreground">
          <svg aria-hidden className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
