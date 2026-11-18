import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

/** Data Lab: a stream of data flowing in three lines. */
function DataStream(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 10c4 0 4-3 8-3s4 3 8 3 4-3 8-3" />
      <path d="M3 17c4 0 4-3 8-3s4 3 8 3 4-3 8-3" />
      <path d="M3 24c4 0 4-3 8-3s4 3 8 3 4-3 8-3" />
      <circle cx="11" cy="7" r="1.2" fill="currentColor" />
      <circle cx="19" cy="17" r="1.2" fill="currentColor" />
      <circle cx="27" cy="21" r="1.2" fill="currentColor" />
    </svg>
  );
}

/** Learning & Neuronal Lab: layered neural nodes. */
function NeuralLayers(props: SVGProps<SVGSVGElement>) {
  const a = [9, 23];
  const b = [6, 16, 26];
  const c = [16];
  return (
    <svg {...base} {...props}>
      {a.flatMap((y1) => b.map((y2) => <path key={`a${y1}${y2}`} d={`M5 ${y1}L16 ${y2}`} />))}
      {b.flatMap((y1) => c.map((y2) => <path key={`b${y1}${y2}`} d={`M16 ${y1}L27 ${y2}`} />))}
      {a.map((y) => (
        <circle key={`n${y}`} cx="5" cy={y} r="2" fill="var(--background)" />
      ))}
      {b.map((y) => (
        <circle key={`m${y}`} cx="16" cy={y} r="2" fill="var(--background)" />
      ))}
      <circle cx="27" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

/** Intelligent Reasoning Lab: a logic tree. */
function LogicTree(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M16 7v5M16 12H9v5M16 12h7v5M9 17H5.5v6M9 17h3.5v6M23 17v6" />
      <rect x="13" y="3" width="6" height="4" rx="1" />
      <circle cx="5.5" cy="25" r="2" />
      <circle cx="12.5" cy="25" r="2" />
      <circle cx="23" cy="25" r="2" fill="currentColor" />
    </svg>
  );
}

/** NLP & LLM Lab: a ribbon of language. */
function LanguageRibbon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 12c5-6 9 6 14 0s8-5 12-1" />
      <path d="M3 18c5-6 9 6 14 0s8-5 12-1" />
      <path d="M3 12v6M29 11v6" />
      <path d="M8 26h10M8 22.5h6" opacity="0.6" />
    </svg>
  );
}

/** Hybrid AI Lab: two shapes merging. */
function MergingShapes(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="16" r="7.5" />
      <rect x="13.5" y="8.5" width="15" height="15" rx="1.5" />
      <path d="M13.5 9.6a7.5 7.5 0 0 1 0 12.8" strokeWidth="2.2" />
    </svg>
  );
}

/** Deployment & Frugal AI Lab: a small chip with a leaf. */
function ChipLeaf(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="8" y="8" width="16" height="16" rx="2" />
      <path d="M12 4v4M16 4v4M20 4v4M12 24v4M16 24v4M20 24v4M4 12h4M4 16h4M4 20h4M24 12h4M24 16h4M24 20h4" />
      <path d="M12.5 19.5c0-4.5 3-7 7-7 0 4.5-3 7-7 7Z" />
      <path d="M12.5 19.5l3.5-3.5" />
    </svg>
  );
}

export const LAB_GLYPHS = [
  DataStream,
  NeuralLayers,
  LogicTree,
  LanguageRibbon,
  MergingShapes,
  ChipLeaf,
];
