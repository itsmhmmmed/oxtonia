import { describe, expect, it } from "vitest";
import { dictionaries } from "@/lib/i18n";
import { validateContact } from "@/lib/contact-form";

function leaves(obj: unknown, path = ""): [string, string][] {
  if (typeof obj === "string") return [[path, obj]];
  if (Array.isArray(obj)) return obj.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (obj && typeof obj === "object")
    return Object.entries(obj).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [];
}

describe("FR / EN copy", () => {
  it("has the same texts in both languages, none empty", () => {
    const fr = leaves(dictionaries.fr);
    const en = leaves(dictionaries.en);
    expect(en.map(([p]) => p)).toEqual(fr.map(([p]) => p));
    expect([...fr, ...en].filter(([, v]) => !v.trim())).toEqual([]);
  });

  it("never uses the banned words", () => {
    const all = [...leaves(dictionaries.fr), ...leaves(dictionaries.en)].map(([, v]) =>
      v.toLowerCase(),
    );
    for (const word of ["révolutionnaire", "garanti", "déjà disponible"]) {
      expect(all.filter((v) => new RegExp(`\\b${word}\\b`, "u").test(v))).toEqual([]);
    }
  });
});

describe("early-access form", () => {
  const ok = { name: "Ada", email: "ada@lab.org", profile: "researcher", message: "" };

  it("accepts name, valid email and profile with an empty message", () => {
    expect(validateContact(ok)).toEqual({});
  });

  it("requires a name, a valid email and one of the four profiles", () => {
    expect(validateContact({ ...ok, name: " " })).toEqual({ name: true });
    expect(validateContact({ ...ok, email: "ada@lab" })).toEqual({ email: true });
    expect(validateContact({ ...ok, profile: "manager" })).toEqual({ profile: true });
  });
});
