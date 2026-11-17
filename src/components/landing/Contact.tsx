import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import {
  PROFILES,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact-form";
import { Reveal } from "./Reveal";

const EMPTY: ContactValues = { name: "", email: "", profile: "", message: "" };

export function Contact() {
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
    <section id="contact" className="relative py-24 md:py-32">
      <div
        aria-hidden
        className="glow-orb pointer-events-none absolute top-1/3 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full opacity-60"
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <span className="eyebrow">{c.eyebrow}</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-4xl leading-tight text-foreground md:text-5xl">{c.title}</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">{c.subtitle}</p>
          </Reveal>
        </div>

        <Reveal delay={120} className="glass rounded-3xl p-7 md:p-10">
          {sent ? (
            <div
              role="status"
              className="flex flex-col items-start gap-5 py-6 animate-in fade-in zoom-in-95 duration-500"
            >
              <CheckCircle2 className="h-12 w-12 text-success" aria-hidden />
              <h3 className="text-3xl text-foreground">{c.successTitle}</h3>
              <p className="text-muted-foreground">{c.successText}</p>
              <Button
                variant="glass"
                size="lg"
                onClick={() => {
                  setValues(EMPTY);
                  setSent(false);
                }}
              >
                {c.again}
              </Button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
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
                      <option key={p} value={p} className="bg-navy text-foreground">
                        {c.profiles[p]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-muted-foreground"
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
              <Button type="submit" variant="hero" size="xl" className="w-full">
                {c.submit}
                <ArrowRight />
              </Button>
            </form>
          )}
        </Reveal>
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
      <label htmlFor={id} className="text-sm font-medium text-foreground/90">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
