import {
  BatteryCharging,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Database,
  FileCheck2,
  Fingerprint,
  Gauge,
  GraduationCap,
  Handshake,
  Lightbulb,
  Microscope,
  Network,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  Timer,
  UserRound,
  UsersRound,
  BookOpenCheck,
  FlaskConical,
} from "lucide-react";

type IllustrationIcon = typeof BrainCircuit;

function IconFlow({
  icons,
  highlightIndex,
}: {
  icons: IllustrationIcon[];
  highlightIndex: number;
}) {
  const columns = icons.length === 4 ? "grid-cols-4" : "grid-cols-3";

  return (
    <div
      aria-hidden="true"
      className="relative my-8 overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,var(--surface-2),transparent_70%)] opacity-70" />
      <div className="pointer-events-none absolute inset-x-[12%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-primary/45 to-transparent" />
      <div className={`relative grid ${columns} items-center gap-2 sm:gap-4`}>
        {icons.map((Icon, index) => (
          <div
            key={index}
            className="flex min-h-20 items-center justify-center sm:min-h-24"
          >
            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-xl border sm:h-16 sm:w-16 ${
                index === highlightIndex
                  ? "border-primary/50 bg-primary/10 text-primary shadow-[0_0_30px_var(--primary)]"
                  : "border-border bg-card text-muted-foreground"
              }`}
            >
              <span className="absolute inset-1.5 rounded-lg border border-border/70" />
              <Icon className="relative h-5 w-5 sm:h-6 sm:w-6" />
              <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary/80" />
            </div>
          </div>
        ))}
      </div>
      <div className="relative mx-auto mt-3 flex max-w-48 items-center justify-center gap-1.5">
        {icons.map((_, index) => (
          <span
            key={index}
            className={`h-1 rounded-full ${index === highlightIndex ? "w-7 bg-primary/65" : "w-3 bg-border"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function EthicalDecisionIllustration() {
  return (
    <IconFlow
      icons={[BrainCircuit, UserRound, ShieldCheck]}
      highlightIndex={1}
    />
  );
}

export function SovereigntyIllustration() {
  return (
    <IconFlow
      icons={[Database, Fingerprint, Cpu]}
      highlightIndex={1}
    />
  );
}

export function FactoryConnectionsIllustration() {
  return (
    <IconFlow
      icons={[Microscope, UsersRound, GraduationCap, ShoppingBag]}
      highlightIndex={0}
    />
  );
}

export function ResearchContributionIllustration() {
  return (
    <IconFlow
      icons={[UsersRound, FileCheck2, Network]}
      highlightIndex={1}
    />
  );
}

export function MarketplaceBridgeIllustration() {
  return (
    <IconFlow
      icons={[Microscope, PackageCheck, Handshake]}
      highlightIndex={1}
    />
  );
}

export function LearningPrinciplesIllustration() {
  return (
    <IconFlow
      icons={[BookOpenCheck, BrainCircuit, CheckCircle2]}
      highlightIndex={1}
    />
  );
}

export function EdgeBenchmarkIllustration() {
  return (
    <IconFlow
      icons={[Cpu, Gauge, Timer, BatteryCharging]}
      highlightIndex={0}
    />
  );
}

export function ASTAdoptionIllustration() {
  return (
    <IconFlow
      icons={[Lightbulb, Search, GraduationCap, Handshake]}
      highlightIndex={2}
    />
  );
}

export function ASTComplementarityIllustration() {
  return (
    <IconFlow
      icons={[BookOpenCheck, UserRound, UsersRound]}
      highlightIndex={1}
    />
  );
}

export function SmartUpJourneyIllustration() {
  return (
    <IconFlow
      icons={[Lightbulb, FlaskConical, UsersRound, ShoppingBag]}
      highlightIndex={0}
    />
  );
}
