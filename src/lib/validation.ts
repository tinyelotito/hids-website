/**
 * Form validation rules (zod). The same schemas will be used on the server in
 * Phase 5. Error messages are translation keys from messages/*.json
 * ("forms.errors"), so each visitor sees them in their own language.
 */
import { z } from "zod";

const required = (max = 200) =>
  z.string().trim().min(1, "required").max(max, `tooLong:${max}`);

const email = z
  .string()
  .trim()
  .min(1, "required")
  .pipe(z.email("email"))
  .pipe(z.string().max(200, "tooLong:200"));

const consent = z.literal(true, { error: "consent" });

export const yearOptions = [
  "prep",
  "y1",
  "y2",
  "y3",
  "y4",
  "masters",
  "phd",
  "exchange",
  "other",
] as const;
export const orgTypeOptions = [
  "embassy",
  "ngo",
  "employer",
  "universityOffice",
  "studentCommunity",
  "other",
] as const;

export const joinSchema = z.object({
  name: required(120),
  email,
  faculty: required(160),
  year: z.enum(yearOptions, { error: "required" }),
  country: required(80),
  interests: z.array(z.string()).min(1, "interests"),
  consent,
});

export const partnerSchema = z.object({
  organisation: required(160),
  contactPerson: required(120),
  role: required(120),
  email,
  phone: z
    .string()
    .trim()
    .max(30, "tooLong:30")
    .refine((v) => v === "" || /^[+()\d\s-]{6,}$/.test(v), "phone"),
  orgType: z.enum(orgTypeOptions, { error: "required" }),
  proposal: z
    .string()
    .trim()
    .min(1, "required")
    .min(20, "tooShort:20")
    .max(3000, "tooLong:3000"),
  consent,
});

export const contactSchema = z.object({
  name: required(120),
  email,
  subject: required(160),
  message: z
    .string()
    .trim()
    .min(1, "required")
    .min(10, "tooShort:10")
    .max(3000, "tooLong:3000"),
  consent,
});

/** Turns a form's FormData into a plain object; multi-select fields become arrays. */
export function formToObject(form: HTMLFormElement, arrays: string[] = []) {
  const data = new FormData(form);
  const out: Record<string, unknown> = {};
  for (const key of new Set(data.keys())) {
    out[key] = arrays.includes(key) ? data.getAll(key) : data.get(key);
  }
  for (const key of arrays) if (!(key in out)) out[key] = [];
  if ("consent" in out || form.elements.namedItem("consent"))
    out.consent = data.get("consent") === "on";
  return out;
}
