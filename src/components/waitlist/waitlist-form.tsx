"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, LoaderCircle, RotateCcw } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  type WaitlistFormInput,
  type WaitlistLead,
  waitlistSchema,
} from "@/lib/validation/waitlist-schema";

const fieldClass =
  "mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0F172A] shadow-sm transition placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100";

const labels = {
  studentFullName: "Nom complet de l’élève",
  studentPhone: "Numéro de téléphone de l’élève",
  parentPhone: "Numéro de téléphone du parent",
  city: "Ville",
  school: "Établissement scolaire",
  bacTrack: "Filière Bac",
  subjectChoice: "Matières qui t’intéressent",
  preferredPlan: "Formule préférée",
  currentLevel: "Niveau actuel",
  message: "Message ou difficultés rencontrées",
};

export function WaitlistForm() {
  const [isComplete, setIsComplete] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<WaitlistFormInput, unknown, WaitlistLead>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      studentFullName: "",
      studentPhone: "",
      parentPhone: "",
      city: "",
      school: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: WaitlistLead) {
    setSubmissionError("");

    try {
      const response = await fetch("/api/waitlist", {
        body: JSON.stringify(values),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setIsComplete(true);
      reset();
    } catch {
      setSubmissionError(
        "Une erreur est survenue. Vérifie tes informations et réessaie dans quelques instants.",
      );
    }
  }

  if (isComplete) {
    return (
      <div
        aria-live="polite"
        className="rounded-[22px] border border-emerald-200 bg-emerald-50 p-6 sm:p-8"
      >
        <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
          <CheckCircle2 aria-hidden="true" size={25} />
        </span>
        <h2 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-[#0B1F45]">
          Merci, ton inscription a bien été reçue.
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Nous avons bien reçu tes informations. Notre équipe te contactera sur
          WhatsApp pour te communiquer les prochaines étapes.
        </p>
        <button
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-2 text-sm font-bold text-emerald-700 transition hover:bg-emerald-100 focus-visible:outline-2"
          onClick={() => setIsComplete(false)}
          type="button"
        >
          <RotateCcw aria-hidden="true" size={16} />
          Envoyer une autre inscription
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-8" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div>
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-blue-50 text-xs font-extrabold text-[#2563EB]">
            01
          </span>
          <h2 className="font-display text-lg font-extrabold text-[#0B1F45]">
            Informations de l’élève
          </h2>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field error={errors.studentFullName?.message} label={labels.studentFullName}>
            <input
              autoComplete="name"
              className={fieldClass}
              placeholder="Prénom et nom"
              {...register("studentFullName")}
            />
          </Field>
          <Field error={errors.studentPhone?.message} label={labels.studentPhone}>
            <input
              autoComplete="tel"
              className={fieldClass}
              inputMode="tel"
              placeholder="06 XX XX XX XX"
              type="tel"
              {...register("studentPhone")}
            />
          </Field>
          <Field error={errors.parentPhone?.message} label={labels.parentPhone}>
            <input
              autoComplete="tel"
              className={fieldClass}
              inputMode="tel"
              placeholder="06 XX XX XX XX"
              type="tel"
              {...register("parentPhone")}
            />
          </Field>
          <Field error={errors.city?.message} label={labels.city}>
            <input
              autoComplete="address-level2"
              className={fieldClass}
              placeholder="Ex. Casablanca"
              {...register("city")}
            />
          </Field>
          <Field
            className="sm:col-span-2"
            error={errors.school?.message}
            label={labels.school}
          >
            <input
              className={fieldClass}
              placeholder="Nom de ton établissement"
              {...register("school")}
            />
          </Field>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-8">
        <div className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-blue-50 text-xs font-extrabold text-[#2563EB]">
            02
          </span>
          <h2 className="font-display text-lg font-extrabold text-[#0B1F45]">
            Tes préférences
          </h2>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field error={errors.bacTrack?.message} label={labels.bacTrack}>
            <select className={fieldClass} defaultValue="" {...register("bacTrack")}>
              <option disabled value="">
                Choisir une filière
              </option>
              <option value="sciences_physiques_chimie">
                Sciences Physiques-Chimie
              </option>
              <option value="svt">SVT</option>
            </select>
          </Field>
          <Field error={errors.subjectChoice?.message} label={labels.subjectChoice}>
            <select
              className={fieldClass}
              defaultValue=""
              {...register("subjectChoice")}
            >
              <option disabled value="">
                Choisir les matières
              </option>
              <option value="maths">Maths</option>
              <option value="physique_chimie">Physique-Chimie</option>
              <option value="pack_maths_physique_chimie">
                Pack Maths + Physique-Chimie
              </option>
            </select>
          </Field>
          <Field error={errors.preferredPlan?.message} label={labels.preferredPlan}>
            <select
              className={fieldClass}
              defaultValue=""
              {...register("preferredPlan")}
            >
              <option disabled value="">
                Choisir une formule
              </option>
              <option value="monthly">Mensuelle</option>
              <option value="three_months">3 mois</option>
              <option value="full_school_year">Année scolaire complète</option>
              <option value="not_decided">Pas encore décidé</option>
            </select>
          </Field>
          <Field error={errors.currentLevel?.message} label={labels.currentLevel}>
            <select
              className={fieldClass}
              defaultValue=""
              {...register("currentLevel")}
            >
              <option disabled value="">
                Choisir ton niveau
              </option>
              <option value="faible">Faible</option>
              <option value="moyen">Moyen</option>
              <option value="bon">Bon</option>
              <option value="tres_bon">Très bon</option>
            </select>
          </Field>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-8">
        <Field error={errors.message?.message} label={labels.message}>
          <textarea
            className={`${fieldClass} min-h-28 resize-y`}
            placeholder="Facultatif - explique-nous les points sur lesquels tu souhaites progresser."
            {...register("message")}
          />
        </Field>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input autoComplete="off" tabIndex={-1} {...register("website")} />
        </label>
      </div>

      {submissionError ? (
        <p
          aria-live="assertive"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold leading-6 text-red-700"
        >
          {submissionError}
        </p>
      ) : null}

      <div>
        <button
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_24px_rgba(37,99,235,0.24)] transition hover:bg-[#1D4ED8] focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle aria-hidden="true" className="animate-spin" size={17} />
              Envoi en cours...
            </>
          ) : (
            <>
              Rejoindre la liste d’attente
              <ArrowRight aria-hidden="true" size={17} />
            </>
          )}
        </button>
        <p className="mt-3 text-center text-xs leading-5 text-slate-500">
          Aucune donnée de paiement n’est demandée. Nous te contacterons sur
          WhatsApp pour la suite.
        </p>
      </div>
    </form>
  );
}

function Field({
  children,
  className = "",
  error,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  error?: string;
  label: string;
}) {
  return (
    <label className={`block text-sm font-bold text-[#0B1F45] ${className}`}>
      {label}
      {children}
      {error ? (
        <span className="mt-1.5 block text-xs font-semibold text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}
