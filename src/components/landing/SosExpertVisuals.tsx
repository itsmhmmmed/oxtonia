import {
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  CircleHelp,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  Handshake,
  KeyRound,
  Network,
  Rocket,
  ShieldCheck,
  Target,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useLang } from "@/lib/i18n";

type SosIcon = typeof BadgeCheck;

const JOURNEY_ICONS: SosIcon[] = [UserRound, FileCheck2, BadgeCheck, BriefcaseBusiness];
const FINISH_ICONS: SosIcon[] = [BadgeCheck, ShieldCheck, Rocket];
const TAXONOMY_ICONS: SosIcon[] = [BrainCircuit, Network, Rocket, KeyRound, UsersRound];
const PORTAL_ICONS: SosIcon[] = [Globe2, UserRound, Building2, ShieldCheck];
const ENGINE_ICONS: SosIcon[] = [
  Target,
  Network,
  Handshake,
  ChartNoAxesCombined,
  BrainCircuit,
];
const STATUS_ICONS: SosIcon[] = [Target, ClipboardCheck, CircleHelp];

export function SosExpertJourney() {
  const { t } = useLang();
  const steps = t.sosExpert.journeySteps;

  return (
    <div
      role="img"
      aria-label={t.pages.sosExpert.imageAlt}
      className="relative my-10 overflow-hidden rounded-2xl border border-border bg-card p-5 md:p-8"
    >
      <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,var(--surface-2),transparent_70%)] opacity-80" />
      <div className="pointer-events-none absolute inset-x-[10%] top-12 hidden h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent md:block" />
      <div className="relative grid gap-3 md:grid-cols-4 md:gap-4">
        {JOURNEY_ICONS.map((Icon, index) => (
          <div
            key={index}
            className="group relative flex min-h-24 items-center gap-4 overflow-hidden rounded-xl border border-border bg-background/90 p-4 transition-colors duration-200 hover:border-primary/50 hover:bg-secondary md:min-h-40 md:flex-col md:items-start md:justify-between md:p-5"
          >
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/5 text-primary transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none md:h-14 md:w-14">
              <span className="absolute inset-1 rounded-full border border-border" />
              <Icon className="relative h-5 w-5 md:h-6 md:w-6" />
            </div>
            <span className="relative min-w-0 flex-1 text-base font-medium leading-snug text-foreground md:absolute md:bottom-5 md:left-5 md:right-12 md:flex-none md:text-sm">
              {steps[index]}
            </span>
            <span className="absolute right-4 top-4 font-mono text-xs text-subtle">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SosPeopleIllustration() {
  const { t } = useLang();

  return (
    <div
      role="img"
      aria-label={t.sosExpert.peopleAlt}
      className="relative my-10 aspect-[1.85/1] overflow-hidden rounded-2xl border border-border bg-background md:aspect-[2.4/1]"
    >
      <div className="pointer-events-none absolute -left-12 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 -bottom-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <svg
        viewBox="0 0 720 360"
        aria-hidden="true"
        className="relative h-full w-full"
        fill="none"
      >
        <g fill="var(--surface-1)" stroke="var(--hairline-strong)" strokeWidth="1.5">
          <rect x="28" y="24" width="206" height="312" rx="24" />
          <rect x="257" y="24" width="206" height="312" rx="24" />
          <rect x="486" y="24" width="206" height="312" rx="24" />
        </g>
        <g fill="var(--surface-2)">
          <circle cx="131" cy="144" r="82" />
          <circle cx="360" cy="144" r="82" />
          <circle cx="589" cy="144" r="82" />
        </g>
        <g stroke="var(--hairline)" strokeWidth="1">
          <path d="M48 54h44m114 0h8M277 54h44m114 0h8M506 54h44m114 0h8" />
          <circle cx="207" cy="54" r="3" fill="var(--primary)" />
          <circle cx="436" cy="54" r="3" fill="var(--primary)" />
          <circle cx="665" cy="54" r="3" fill="var(--primary)" />
        </g>
        <g stroke="var(--primary)" strokeLinecap="round" strokeWidth="2">
          <path d="M49 304h18m4 0h4M278 304h18m4 0h4M507 304h18m4 0h4" />
        </g>
      </svg>
      <img
        src="/images/sos-expert-businesswoman-left.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[18.2%] top-[7.5%] h-[76%] w-[22.2%] -translate-x-1/2 object-contain md:left-[23.5%] md:top-[8%] md:h-[82%] md:w-[18.5%]"
      />
      <img
        src="/images/sos-expert-business-man-trousers.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[7.5%] h-[76%] w-[22.2%] -translate-x-1/2 object-contain md:top-[8%] md:h-[82%] md:w-[18.5%]"
      />
      <img
        src="/images/sos-expert-businesswoman-right.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[81.8%] top-[7.5%] h-[76%] w-[22.2%] -translate-x-1/2 object-contain md:left-[76.5%] md:top-[8%] md:h-[82%] md:w-[18.5%]"
      />
    </div>
  );
}

export function SosStatusIllustration({ index }: { index: number }) {
  const Icon = STATUS_ICONS[index] ?? CircleHelp;

  return (
    <div
      aria-hidden="true"
      className="mb-5 flex h-20 items-center justify-between overflow-hidden rounded-lg border border-border bg-background px-5"
    >
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-primary/5 text-primary">
        <span className="absolute inset-1.5 rounded-full border border-border" />
        <Icon className="relative h-5 w-5" />
      </div>
      <div className="flex items-center gap-2">
        {[0, 1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-1.5 rounded-full ${step === index ? "w-5 bg-primary/70" : "w-3 bg-border"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function SosFinishIllustration({ index }: { index: number }) {
  const Icon = FINISH_ICONS[index] ?? BadgeCheck;
  const surface =
    index === 0
      ? "bg-secondary/70"
      : index === 1
        ? "bg-[linear-gradient(135deg,var(--surface-2),var(--surface-1))]"
        : "bg-[radial-gradient(circle_at_50%_30%,var(--surface-2),var(--surface-1))]";

  return (
    <div
      aria-hidden="true"
      className={`relative mb-5 flex h-28 items-center justify-center overflow-hidden rounded-lg border border-border ${surface}`}
    >
      <div className="absolute h-20 w-20 rounded-full border border-border" />
      <div className="absolute h-14 w-14 rounded-full border border-primary/30" />
      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-primary/40 bg-card text-primary shadow-[0_0_30px_var(--primary)]">
        <Icon className="h-5 w-5" />
      </div>
      <span className="absolute left-4 top-4 h-1 w-8 rounded-full bg-primary/40" />
      <span className="absolute bottom-4 right-4 h-1 w-12 rounded-full bg-border" />
    </div>
  );
}

export function SosGradeMatrix({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="mt-8 rounded-xl border border-border bg-background p-4 md:p-6"
    >
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-9">
        {Array.from({ length: 9 }, (_, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-card px-2 py-3 text-center transition-colors duration-200 hover:border-primary/50"
          >
            <span className="font-mono text-sm font-medium text-foreground">G{index + 1}</span>
            <span aria-hidden="true" className="mt-2 flex justify-center gap-1">
              {[0, 1, 2].map((step) => (
                <span key={step} className="h-1.5 w-1.5 rounded-full bg-primary/60" />
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SosTaxonomyIllustration({ index }: { index: number }) {
  const Icon = TAXONOMY_ICONS[index] ?? BrainCircuit;

  return (
    <span
      aria-hidden="true"
      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/5 text-primary"
    >
      <Icon className="h-4 w-4" />
    </span>
  );
}

export function SosPortalIllustration({ index }: { index: number }) {
  const Icon = PORTAL_ICONS[index] ?? Globe2;

  return (
    <div
      aria-hidden="true"
      className="relative mb-5 flex h-24 items-center justify-between overflow-hidden rounded-lg border border-border bg-background px-5"
    >
      <div className="pointer-events-none absolute -right-6 -top-12 h-32 w-32 rounded-full border border-primary/15" />
      <div className="pointer-events-none absolute -right-1 -top-6 h-20 w-20 rounded-full border border-border" />
      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/5 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div className="relative space-y-2">
        <span className="block h-1 w-20 rounded-full bg-primary/40" />
        <span className="block h-1 w-14 rounded-full bg-border" />
        <span className="block h-1 w-16 rounded-full bg-border" />
      </div>
    </div>
  );
}

export function SosEngineIllustration({ index }: { index: number }) {
  const Icon = ENGINE_ICONS[index] ?? Network;

  return (
    <div
      aria-hidden="true"
      className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/5 text-primary md:h-16 md:w-16"
    >
      <span className="absolute inset-1.5 rounded-lg border border-border" />
      <Icon className="relative h-5 w-5" />
      <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />
    </div>
  );
}
