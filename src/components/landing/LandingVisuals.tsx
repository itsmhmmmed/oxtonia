import {
  BadgeCheck,
  Blocks,
  BookOpenCheck,
  BrainCircuit,
  Building2,
  ChartNoAxesCombined,
  Code2,
  Cpu,
  FileText,
  FlaskConical,
  Gauge,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Lightbulb,
  Microscope,
  MousePointer2,
  Network,
  PackageCheck,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  UsersRound,
  Wrench,
} from "lucide-react";
import type { PlatformNavKey } from "@/lib/i18n";

const STORY_ICONS = [Building2, FlaskConical, Rocket];
const MODE_ICONS = [MousePointer2, Blocks, Code2];
type PlatformIcon = typeof BrainCircuit;

const PLATFORM_DIAGRAMS: Record<PlatformNavKey, PlatformIcon[]> = {
  aiModelFactory: [BrainCircuit, Microscope, Code2, ChartNoAxesCombined],
  sosExpert: [UsersRound, ShieldCheck, BadgeCheck, Handshake],
  marketplace: [FlaskConical, PackageCheck, ShoppingBag, Building2],
  research: [Search, Network, Microscope, FileText],
  education: [BookOpenCheck, GraduationCap, Code2, BadgeCheck],
  edge: [Network, Cpu, Gauge, ChartNoAxesCombined],
  smartUp: [Lightbulb, FileText, UsersRound, Rocket],
  ast: [UsersRound, Search, Wrench, HeartHandshake],
};

export function PlatformDiagram({ platform }: { platform: PlatformNavKey }) {
  const icons = PLATFORM_DIAGRAMS[platform];
  const [CoreIcon, ...ConnectedIcons] = icons;

  return (
    <div
      aria-hidden="true"
      data-platform-diagram={platform}
      className="relative my-10 overflow-hidden rounded-2xl border border-border bg-card p-5 md:p-8"
    >
      <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_35%_50%,var(--surface-2),transparent_62%)] opacity-80" />
      <svg
        viewBox="0 0 600 220"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M145 110C235 110 250 35 350 35M145 110h205M145 110c90 0 105 75 205 75"
          stroke="var(--primary)"
          strokeOpacity="0.35"
          strokeDasharray="4 7"
        />
      </svg>
      <div className="relative grid items-center gap-6 md:grid-cols-[0.85fr_1.15fr] md:gap-10">
        <div className="relative mx-auto flex aspect-square w-full max-w-52 items-center justify-center">
          <div className="absolute inset-2 rounded-full border border-border" />
          <div className="absolute inset-7 rounded-full border border-primary/30" />
          <div className="absolute inset-12 rounded-full border border-dashed border-border" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-primary/40 bg-background text-primary shadow-[0_0_56px_var(--primary)]">
            <CoreIcon className="h-10 w-10" />
          </div>
          <span className="absolute right-[18%] bottom-[21%] h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />
          <span className="absolute top-[21%] left-[18%] h-1.5 w-1.5 rounded-full bg-primary/70" />
        </div>
        <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1">
          {ConnectedIcons.map((Icon, index) => (
            <div
              key={`${platform}-${index + 1}`}
              className="group relative flex min-h-16 items-center gap-4 rounded-xl border border-border bg-background/90 p-3 transition-colors duration-200 hover:border-primary/50 hover:bg-secondary md:p-4"
            >
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/5 text-primary transition-colors duration-200 group-hover:border-primary/50">
                <span className="absolute inset-1 rounded-md border border-border" />
                <Icon className="relative h-5 w-5 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none" />
              </span>
              <span className="relative flex-1 space-y-2">
                <span className="block h-1 w-2/3 rounded-full bg-primary/35" />
                <span className="block h-1 w-1/2 rounded-full bg-border" />
              </span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProblemIllustration() {
  return (
    <svg viewBox="0 0 560 420" aria-hidden="true" className="h-auto w-full" fill="none">
      <rect
        x="12"
        y="12"
        width="536"
        height="396"
        rx="24"
        fill="var(--surface-1)"
        stroke="var(--hairline)"
      />
      <g stroke="var(--hairline-strong)" strokeWidth="1.5">
        <rect x="48" y="76" width="112" height="72" rx="14" fill="var(--surface-2)" />
        <rect x="48" y="174" width="112" height="72" rx="14" fill="var(--surface-2)" />
        <rect x="48" y="272" width="112" height="72" rx="14" fill="var(--surface-2)" />
        <path d="M74 112h56M74 210h38M74 308h48" stroke="var(--ink-subtle)" />
      </g>
      <g stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="5 8" opacity="0.72">
        <path d="M160 112c50 0 50 54 120 54" />
        <path d="M160 210h92" />
        <path d="M160 308c50 0 50-54 120-54" />
      </g>
      <circle cx="280" cy="210" r="70" fill="var(--surface-2)" stroke="var(--hairline-strong)" />
      <circle
        cx="280"
        cy="210"
        r="45"
        fill="var(--primary)"
        fillOpacity="0.12"
        stroke="var(--primary)"
      />
      <circle cx="280" cy="210" r="13" fill="var(--primary)" />
      <g stroke="var(--primary)" strokeWidth="1.5" opacity="0.68">
        <path d="M325 174l39-34M350 210h38M325 246l39 34" />
      </g>
      <g fill="var(--surface-2)" stroke="var(--hairline-strong)" strokeWidth="1.5">
        <circle cx="408" cy="102" r="26" />
        <circle cx="448" cy="210" r="26" />
        <circle cx="408" cy="318" r="26" />
      </g>
      <g fill="var(--primary)">
        <circle cx="408" cy="102" r="5" />
        <circle cx="448" cy="210" r="5" />
        <circle cx="408" cy="318" r="5" />
      </g>
      <path d="M408 102l40 108-40 108" stroke="var(--hairline-strong)" strokeWidth="1.5" />
    </svg>
  );
}

export function EngineIllustration() {
  return (
    <svg viewBox="0 0 600 180" aria-hidden="true" className="h-auto w-full" fill="none">
      <path
        d="M300 90H120M300 90h180M300 90L190 35M300 90l110-55M300 90l-110 55M300 90l110 55"
        stroke="var(--hairline-strong)"
        strokeWidth="1.5"
      />
      <circle
        cx="300"
        cy="90"
        r="55"
        fill="var(--primary)"
        fillOpacity="0.08"
        stroke="var(--primary)"
        strokeOpacity="0.6"
      />
      <circle cx="300" cy="90" r="26" fill="var(--surface-2)" stroke="var(--primary)" />
      <circle cx="300" cy="90" r="7" fill="var(--primary)" />
      <g fill="var(--surface-2)" stroke="var(--hairline-strong)" strokeWidth="1.5">
        <circle cx="120" cy="90" r="18" />
        <circle cx="480" cy="90" r="18" />
        <circle cx="190" cy="35" r="14" />
        <circle cx="410" cy="35" r="14" />
        <circle cx="190" cy="145" r="14" />
        <circle cx="410" cy="145" r="14" />
      </g>
      <g fill="var(--primary)">
        <circle cx="120" cy="90" r="4" />
        <circle cx="480" cy="90" r="4" />
        <circle cx="190" cy="35" r="3" />
        <circle cx="410" cy="35" r="3" />
        <circle cx="190" cy="145" r="3" />
        <circle cx="410" cy="145" r="3" />
      </g>
    </svg>
  );
}

export function StoryIllustration({ index }: { index: number }) {
  const Icon = STORY_ICONS[index] ?? Building2;

  return (
    <div
      aria-hidden="true"
      className="relative mb-6 overflow-hidden rounded-lg border border-border bg-background"
    >
      <svg viewBox="0 0 360 140" aria-hidden="true" className="h-28 w-full" fill="none">
        <path d="M28 70h88m128 0h88" stroke="var(--hairline-strong)" strokeWidth="1.5" />
        <path d="M86 34v72m188-72v72" stroke="var(--hairline)" />
        <circle cx="54" cy="70" r="5" fill="var(--primary)" />
        <circle cx="306" cy="70" r="5" fill="var(--primary)" />
        <circle cx="180" cy="70" r="42" fill="var(--surface-2)" stroke="var(--hairline-strong)" />
        <circle cx="180" cy="70" r="32" stroke="var(--primary)" strokeOpacity="0.45" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon className="h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none" />
      </div>
    </div>
  );
}

export function ModeIllustration({ active }: { active: number }) {
  const Icon = MODE_ICONS[active] ?? MousePointer2;
  const orientation = active === 0 ? "-rotate-6" : active === 2 ? "rotate-6" : "rotate-0";

  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-52 items-center justify-center overflow-hidden rounded-xl border border-border bg-card p-6"
    >
      <svg
        viewBox="0 0 320 220"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <circle cx="160" cy="110" r="82" stroke="var(--hairline-strong)" />
        <circle
          cx="160"
          cy="110"
          r="58"
          stroke="var(--primary)"
          strokeOpacity="0.4"
          strokeDasharray="4 8"
        />
        <path
          d="M160 28v34M160 158v34M78 110h34M208 110h34M102 52l24 24m68 68 24 24m0-116-24 24m-68 68-24 24"
          stroke="var(--hairline-strong)"
        />
        <circle cx="160" cy="28" r="5" fill="var(--primary)" />
        <circle cx="242" cy="110" r="5" fill="var(--primary)" />
        <circle cx="160" cy="192" r="5" fill="var(--primary)" />
        <circle cx="78" cy="110" r="5" fill="var(--primary)" />
      </svg>
      <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-primary/40 bg-secondary text-primary shadow-[0_0_48px_var(--primary)]">
        <Icon
          aria-hidden="true"
          className={`h-10 w-10 transition-transform duration-300 motion-reduce:transition-none ${orientation}`}
        />
      </div>
    </div>
  );
}
