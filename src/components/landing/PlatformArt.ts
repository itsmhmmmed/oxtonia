import type { PlatformNavKey } from "@/lib/i18n";

export const PLATFORM_ART: Record<
  PlatformNavKey,
  { src: string; lightSrc: string; offset: string }
> = {
  aiModelFactory: {
    src: "/images/ai-model-factory.svg",
    lightSrc: "/images/ai-model-factory-light.svg",
    offset: "",
  },
  sosExpert: {
    src: "/images/sos-expert.svg",
    lightSrc: "/images/sos-expert-light.svg",
    offset: "-translate-x-[13%]",
  },
  marketplace: {
    src: "/images/marketplace.svg",
    lightSrc: "/images/marketplace-light.svg",
    offset: "-translate-x-[16%]",
  },
  research: {
    src: "/images/research.svg",
    lightSrc: "/images/research-light.svg",
    offset: "-translate-x-[15%]",
  },
  education: {
    src: "/images/education.svg",
    lightSrc: "/images/education-light.svg",
    offset: "-translate-x-[17%]",
  },
  edge: {
    src: "/images/edge-tiny.svg",
    lightSrc: "/images/edge-tiny-light.svg",
    offset: "-translate-x-[16%]",
  },
  smartUp: {
    src: "/images/smart-up.svg",
    lightSrc: "/images/smart-up-light.svg",
    offset: "-translate-x-[9%]",
  },
  ast: {
    src: "/images/ast.svg",
    lightSrc: "/images/ast-light.svg",
    offset: "-translate-x-[15%]",
  },
};
