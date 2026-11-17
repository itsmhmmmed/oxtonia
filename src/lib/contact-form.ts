export const PROFILES = ["student", "researcher", "engineer", "organization"] as const;
export type Profile = (typeof PROFILES)[number];

export type ContactValues = { name: string; email: string; profile: string; message: string };
export type ContactErrors = Partial<Record<"name" | "email" | "profile", true>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Name, valid email and one of the four profiles are required; the message is optional. */
export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!v.name.trim()) errors.name = true;
  if (!EMAIL_RE.test(v.email.trim())) errors.email = true;
  if (!PROFILES.includes(v.profile as Profile)) errors.profile = true;
  return errors;
}
