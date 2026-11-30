"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import {
  buildWhatsAppOrderMessage,
  cn,
  isValidEmail,
  isValidPhoneNumber,
  type OrderFormPayload,
} from "@/lib/utils";

const REQUEST_TYPES = [
  "Bouquet particulier",
  "Décoration d'événement",
  "Commande professionnelle",
  "Autre",
] as const;

const OCCASIONS = [
  "Anniversaire",
  "Mariage",
  "Amour & Romance",
  "Hommage",
  "Remerciement",
  "Sans occasion particulière",
] as const;

type FieldErrors = Partial<Record<keyof OrderFormPayload, string>>;

function mapOccasionParam(raw: string | null): string {
  if (!raw) return "Sans occasion particulière";
  const normalized = raw.toLowerCase();
  if (normalized.includes("amour")) return "Amour & Romance";
  if (normalized.includes("anniversaire")) return "Anniversaire";
  if (normalized.includes("remerciement")) return "Remerciement";
  if (normalized.includes("mariage")) return "Mariage";
  if (normalized.includes("hommage")) return "Hommage";
  if (normalized.includes("félicitation")) return "Anniversaire";
  return "Sans occasion particulière";
}

export function OrderFormClient() {
  const searchParams = useSearchParams();

  const [form, setForm] = useState<OrderFormPayload>({
    fullName: "",
    phone: "",
    email: "",
    requestType: "Bouquet particulier",
    occasion: "Sans occasion particulière",
    deliveryDate: "",
    budget: "",
    description: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [emailStatus, setEmailStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [emailReference, setEmailReference] = useState<string>("");
  const [emailErrorMessage, setEmailErrorMessage] = useState<string>("");
  const [whatsappNotice, setWhatsappNotice] = useState<string>("");

  useEffect(() => {
    const creation = searchParams.get("creation");
    const typeParam = searchParams.get("type");
    const occasionParam = searchParams.get("occasion");

    if (!creation && !typeParam && !occasionParam) return;

    setForm((prev) => ({
      ...prev,
      requestType:
        typeParam && REQUEST_TYPES.includes(typeParam as (typeof REQUEST_TYPES)[number])
          ? typeParam
          : prev.requestType,
      occasion: occasionParam ? mapOccasionParam(occasionParam) : prev.occasion,
      description:
        creation && !prev.description
          ? `Création souhaitée : ${creation}. Merci de m'indiquer les disponibilités pour une livraison à Lomé.`
          : prev.description,
    }));
  }, [searchParams]);

  function updateField<K extends keyof OrderFormPayload>(
    key: K,
    value: OrderFormPayload[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function validateForm(): boolean {
    const nextErrors: FieldErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Veuillez saisir votre nom et prénom.";
    }

    if (!form.phone.trim()) {
      nextErrors.phone = "Veuillez indiquer un numéro de téléphone ou WhatsApp.";
    } else if (!isValidPhoneNumber(form.phone)) {
      nextErrors.phone =
        "Format invalide. Exemple : +228 97 01 73 72 ou 97017372.";
    }

    if (!isValidEmail(form.email)) {
      nextErrors.email = "Veuillez vérifier le format de votre adresse e-mail.";
    }

    if (!form.requestType) {
      nextErrors.requestType = "Veuillez sélectionner un type de demande.";
    }

    if (!form.deliveryDate) {
      nextErrors.deliveryDate =
        "Veuillez préciser la date souhaitée de livraison ou de réalisation.";
    }

    if (!form.description.trim() || form.description.trim().length < 8) {
      nextErrors.description =
        "Veuillez décrire brièvement votre projet floral (fleurs, teintes ou adresse).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function getWhatsAppUrl(): string {
    const message = buildWhatsAppOrderMessage(form);
    return `https://wa.me/${SITE_CONFIG.orderTestAccount.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  }

  function handleWhatsAppSubmit() {
    setWhatsappNotice("");
    if (!validateForm()) return;

    const url = getWhatsAppUrl();
    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappNotice(
      "Votre message structuré vient d'être préparé pour WhatsApp. Si la fenêtre ne s'est pas ouverte automatiquement, cliquez sur le lien ci-dessous pour finaliser l'envoi vers notre atelier."
    );
  }

  async function handleEmailSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEmailErrorMessage("");
    setWhatsappNotice("");

    if (!validateForm()) return;

    setEmailStatus("loading");
    const refCode = `RD-${Date.now().toString().slice(-6)}`;

    try {
      const response = await fetch(
        SITE_CONFIG.orderTestAccount.formSubmitEndpoint,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `Nouvelle demande Roseraie Das (${refCode}) - ${form.requestType}`,
            _template: "table",
            reference: refCode,
            nom_prenom: form.fullName.trim(),
            telephone_whatsapp: form.phone.trim(),
            email: form.email.trim() || "Non renseigné",
            type_demande: form.requestType,
            occasion: form.occasion,
            date_souhaitee: form.deliveryDate,
            budget_fcfa: form.budget.trim() || "À définir ensemble",
            description: form.description.trim(),
          }),
        }
      );

      const data = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      if (!response.ok || (data && data.success === "false")) {
        throw new Error(
          data?.message || "L'envoi par e-mail n'a pas pu être confirmé."
        );
      }

      setEmailReference(refCode);
      setEmailStatus("success");
    } catch {
      setEmailStatus("error");
      setEmailErrorMessage(
        "La transmission par courrier électronique a rencontré une interruption temporaire. Vous pouvez transmettre cette même demande instantanément par WhatsApp."
      );
    }
  }

  const inputBaseClass =
    "w-full border border-atelier-strong bg-ivory-warm/70 px-4 py-3 text-sm text-ink placeholder:text-ink-light/70 transition-colors focus:border-burgundy focus:bg-ivory focus:outline-none";

  return (
    <form
      onSubmit={handleEmailSubmit}
      noValidate
      aria-label="Formulaire de commande et de devis Roseraie Das"
      className="space-y-10 border border-atelier bg-ivory p-6 sm:p-10 lg:p-12"
    >
      {/* Bloc 1 : Identité client */}
      <fieldset className="space-y-6">
        <legend className="border-b border-atelier pb-3 font-serif text-2xl text-burgundy">
          1. Vos coordonnées
        </legend>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink"
            >
              Nom &amp; Prénom <span className="text-burgundy">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="Ex. Akossiwa Mensah"
              aria-invalid={Boolean(errors.fullName)}
              className={cn(
                inputBaseClass,
                errors.fullName && "border-burgundy"
              )}
            />
            {errors.fullName && (
              <p role="alert" className="text-xs font-medium text-burgundy">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="phone"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink"
            >
              Téléphone / WhatsApp <span className="text-burgundy">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+228 97 01 73 72"
              aria-invalid={Boolean(errors.phone)}
              className={cn(inputBaseClass, errors.phone && "border-burgundy")}
            />
            {errors.phone && (
              <p role="alert" className="text-xs font-medium text-burgundy">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink"
          >
            Adresse e-mail{" "}
            <span className="font-normal text-ink-muted">(optionnelle)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="nom@exemple.com"
            aria-invalid={Boolean(errors.email)}
            className={cn(inputBaseClass, errors.email && "border-burgundy")}
          />
          {errors.email && (
            <p role="alert" className="text-xs font-medium text-burgundy">
              {errors.email}
            </p>
          )}
        </div>
      </fieldset>

      {/* Bloc 2 : Spécifications du projet */}
      <fieldset className="space-y-6">
        <legend className="border-b border-atelier pb-3 font-serif text-2xl text-burgundy">
          2. Précisions sur votre projet floral
        </legend>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="requestType"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink"
            >
              Type de demande <span className="text-burgundy">*</span>
            </label>
            <select
              id="requestType"
              name="requestType"
              required
              value={form.requestType}
              onChange={(e) => updateField("requestType", e.target.value)}
              className={inputBaseClass}
            >
              {REQUEST_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="occasion"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink"
            >
              Occasion
            </label>
            <select
              id="occasion"
              name="occasion"
              value={form.occasion}
              onChange={(e) => updateField("occasion", e.target.value)}
              className={inputBaseClass}
            >
              {OCCASIONS.map((occ) => (
                <option key={occ} value={occ}>
                  {occ}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="deliveryDate"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink"
            >
              Date souhaitée de livraison / réalisation{" "}
              <span className="text-burgundy">*</span>
            </label>
            <input
              id="deliveryDate"
              name="deliveryDate"
              type="date"
              required
              value={form.deliveryDate}
              onChange={(e) => updateField("deliveryDate", e.target.value)}
              aria-invalid={Boolean(errors.deliveryDate)}
              className={cn(
                inputBaseClass,
                errors.deliveryDate && "border-burgundy"
              )}
            />
            {errors.deliveryDate && (
              <p role="alert" className="text-xs font-medium text-burgundy">
                {errors.deliveryDate}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="budget"
              className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink"
            >
              Budget indicatif estimé (FCFA)
            </label>
            <input
              id="budget"
              name="budget"
              type="text"
              inputMode="numeric"
              value={form.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              placeholder="Ex. 45 000"
              className={inputBaseClass}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="description"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-ink"
          >
            Description détaillée du projet{" "}
            <span className="text-burgundy">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={5}
            required
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Fleurs préférées, harmonie de couleurs, mot d'accompagnement ou adresse exacte de livraison à Lomé..."
            aria-invalid={Boolean(errors.description)}
            className={cn(
              inputBaseClass,
              errors.description && "border-burgundy"
            )}
          />
          {errors.description && (
            <p role="alert" className="text-xs font-medium text-burgundy">
              {errors.description}
            </p>
          )}
        </div>
      </fieldset>

      {/* États de retour WhatsApp et E-mail */}
      {whatsappNotice && (
        <div
          role="status"
          data-testid="whatsapp-success-notice"
          className="border border-burgundy/30 bg-ivory-warm p-5 text-sm text-ink space-y-2"
        >
          <p className="font-serif text-xl text-burgundy">
            Demande prête sur WhatsApp
          </p>
          <p className="font-editorial text-xs leading-relaxed text-ink-muted">
            {whatsappNotice}
          </p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-burgundy underline underline-offset-4"
          >
            Ouvrir la conversation WhatsApp ({SITE_CONFIG.orderTestAccount.whatsappDisplay})
          </a>
        </div>
      )}

      {emailStatus === "success" && (
        <div
          role="status"
          data-testid="email-success-notice"
          className="border border-burgundy/30 bg-ivory-warm p-5 text-sm text-ink space-y-1.5"
        >
          <p className="font-serif text-xl text-burgundy">
            Demande enregistrée avec succès
          </p>
          <p className="font-editorial text-sm leading-relaxed text-ink-muted">
            Votre dossier floral porte la référence{" "}
            <strong className="text-burgundy">{emailReference}</strong>. Notre
            atelier à Lomé vous contactera très rapidement au{" "}
            <strong className="text-ink">{form.phone}</strong>.
          </p>
        </div>
      )}

      {emailStatus === "error" && (
        <div
          role="alert"
          data-testid="email-error-notice"
          className="border border-burgundy bg-rose-mist/40 p-5 text-sm text-ink space-y-3"
        >
          <p className="font-serif text-xl text-burgundy">
            Envoi par e-mail momentanément indisponible
          </p>
          <p className="font-editorial text-xs leading-relaxed text-ink-muted">
            {emailErrorMessage}
          </p>
          <button
            type="button"
            onClick={handleWhatsAppSubmit}
            className="border border-burgundy bg-burgundy px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy-dark"
          >
            Basculer vers WhatsApp
          </button>
        </div>
      )}

      {/* Actions doubles avec jeu de données identique */}
      <div className="flex flex-col gap-4 border-t border-atelier pt-8 sm:flex-row">
        <button
          type="button"
          onClick={handleWhatsAppSubmit}
          data-testid="submit-whatsapp"
          className="flex-1 border border-burgundy bg-burgundy px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-burgundy-dark"
        >
          Envoyer par WhatsApp
        </button>

        <button
          type="submit"
          disabled={emailStatus === "loading"}
          data-testid="submit-email"
          className={cn(
            "flex-1 border border-burgundy px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors",
            emailStatus === "loading"
              ? "animate-ivory-pulse bg-ivory-warm text-burgundy cursor-wait"
              : "bg-transparent text-burgundy hover:bg-burgundy hover:text-ivory"
          )}
        >
          {emailStatus === "loading"
            ? "Transmission en cours..."
            : "Envoyer par e-mail"}
        </button>
      </div>
    </form>
  );
}
