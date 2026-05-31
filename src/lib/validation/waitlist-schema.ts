import { z } from "zod";

export function normalizeMoroccanPhone(value: string) {
  const compact = value.trim().replace(/[\s().-]/g, "");

  if (compact.startsWith("00212")) {
    return `+212${compact.slice(5)}`;
  }

  if (compact.startsWith("+212")) {
    return compact;
  }

  if (compact.startsWith("0")) {
    return `+212${compact.slice(1)}`;
  }

  return compact;
}

const phoneSchema = z
  .string()
  .trim()
  .transform(normalizeMoroccanPhone)
  .refine((value) => /^\+212[67]\d{8}$/.test(value), {
    message: "Saisis un numéro de téléphone marocain valide.",
  });

export const waitlistSchema = z.object({
  studentFullName: z
    .string()
    .trim()
    .min(2, "Saisis le nom complet de l’élève.")
    .max(100, "Le nom ne doit pas dépasser 100 caractères."),
  studentPhone: phoneSchema,
  parentPhone: phoneSchema,
  city: z
    .string()
    .trim()
    .min(2, "Saisis ta ville.")
    .max(80, "La ville ne doit pas dépasser 80 caractères."),
  school: z
    .string()
    .trim()
    .min(2, "Saisis ton établissement scolaire.")
    .max(120, "Le nom ne doit pas dépasser 120 caractères."),
  bacTrack: z.enum(["sciences_physiques_chimie", "svt"], {
    message: "Choisis ta filière Bac.",
  }),
  subjectChoice: z.enum(
    ["maths", "physique_chimie", "pack_maths_physique_chimie"],
    {
      message: "Choisis les matières qui t’intéressent.",
    },
  ),
  preferredPlan: z.enum(
    ["monthly", "three_months", "full_school_year", "not_decided"],
    {
      message: "Choisis une formule ou indique que tu n’as pas encore décidé.",
    },
  ),
  currentLevel: z.enum(["faible", "moyen", "bon", "tres_bon"], {
    message: "Choisis ton niveau actuel.",
  }),
  message: z
    .string()
    .trim()
    .max(800, "Ton message ne doit pas dépasser 800 caractères.")
    .optional()
    .default(""),
  website: z.string().max(0).optional().default(""),
});

export type WaitlistFormInput = z.input<typeof waitlistSchema>;
export type WaitlistLead = z.output<typeof waitlistSchema>;
