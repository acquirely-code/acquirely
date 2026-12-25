"use client";

import { useEffect, useRef } from "react";
import { ecomBody as openSans, ecomDisplay as montserrat } from "@/lib/fonts";
import markup from "./markup";
import useLandingScripts from "../ecommerce/useLandingScripts";
import { LEAD_VALUE_INR, UTM_KEYS, type AuditOutcome } from "@/lib/audit-form/rules";
import { trackAuditLead, trackMetaQualifiedLead } from "@/lib/audit-form/tracking";
import { EXPORTER_FIELD_ORDER, EXPORTER_FORM_ID, EXPORTER_TRAP } from "@/lib/exporter-form/rules";
import "../ecommerce/ecommerce.css";
import "../publishers/publishers.css";
import "./exporters.css";
import "../ecommerce/ecommerce-dark.css";

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 });

// UTM values from the URL, or from the cookies the site's lead-tracking script sets on landing.
function readUtm() {
  const params = new URLSearchParams(window.location.search);
  const cookies = Object.fromEntries(document.cookie.split("; ").filter(Boolean).map((c) => {
    const i = c.indexOf("=");
    try {
      return [c.slice(0, i), decodeURIComponent(c.slice(i + 1))];
    } catch {
      return [c.slice(0, i), ""];
    }
  }));
  return Object.fromEntries(UTM_KEYS.map((key) => [key, params.get(key) || cookies[key] || ""]));
}

const SERVER_ERRORS: Record<string, string> = {
  rate_limited: "Too many attempts from this network. Please try again in a little while.",
  invalid_fields: "Some details look incomplete. Please check the form and try again.",
};
const FALLBACK_ERROR = "We couldn't save your details just now. Please try again in a few minutes, or email team@acquirely.in.";

const RESULT_TEXT: Record<AuditOutcome, [string, string]> = {
  qualified: ["Thanks, we’ve got your details", "Our team will review them and get back to you within 24 hours to schedule your Export Growth Audit."],
  nurture: ["Thanks, we’ve got your details", "Our team will review them and get back to you shortly."],
  rejected: ["Thank you for sharing your details", "Our team will review them and get in touch if there's a suitable opportunity."],
};

export default function ExportersLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  useLandingScripts(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cleanups: (() => void)[] = [];
    const on = (el: EventTarget | null | undefined, type: string, fn: EventListener) => {
      if (!el) return;
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };
    const $ = <T extends HTMLElement>(id: string) => root.querySelector<T>(`#${id}`);

    // Buyer value calculator
    const inputs = ["exp-order-value", "exp-order-count", "exp-buyer-count", "exp-year-count"].map((id) => $<HTMLInputElement>(id));
    const outputs = ["exp-annual", "exp-combined", "exp-lifetime"].map((id) => $<HTMLOutputElement>(id));
    const calcError = $("exp-calc-error");
    const updateCalc = () => {
      if (inputs.some((i) => !i)) return;
      const fields = inputs as HTMLInputElement[];
      const valid = fields.every((i) => Number.isFinite(i.valueAsNumber) && i.validity.valid);
      if (calcError) calcError.hidden = valid;
      const [orderValue = NaN, orderCount = NaN, buyerCount = NaN, yearCount = NaN] = fields.map((i) => i.valueAsNumber);
      const annual = orderValue * orderCount;
      const estimates = [annual, annual * buyerCount, annual * yearCount];
      outputs.forEach((o, i) => {
        if (o) o.value = valid ? rupees.format(estimates[i] ?? NaN) : "—";
      });
    };
    inputs.forEach((i) => on(i, "input", updateCalc));
    updateCalc();

    // Two-step audit form. Step 2 posts to /api/lead/exporters, which saves the lead to the Exporter Leads sheet.
    const form = $<HTMLFormElement>("exp-form");
    const business = $<HTMLFieldSetElement>("exp-business");
    const contact = $<HTMLFieldSetElement>("exp-contact");
    const progress = $("exp-progress");
    const result = $("exp-result");
    const errorBox = $("exp-error");
    const note = $("exp-note");
    const submit = $<HTMLButtonElement>("exp-submit");
    if (form && business && contact && progress && result) {
      const showError = (message: string) => {
        if (!errorBox) return;
        errorBox.textContent = message;
        errorBox.hidden = !message;
      };
      const showStep = (step: 1 | 2 | 3, focus = true) => {
        business.hidden = business.disabled = step !== 1;
        contact.hidden = contact.disabled = step !== 2;
        result.hidden = step !== 3;
        progress.hidden = step === 3;
        if (note) note.hidden = step === 3;
        showError("");
        if (step === 3) {
          result.focus();
          return;
        }
        progress.textContent = step === 1 ? "Step 1 of 2 · Your business" : "Step 2 of 2 · Your contact details";
        if (focus) (step === 1 ? business : contact).querySelector<HTMLElement>("input")?.focus({ preventScroll: true });
      };
      const validateStep = (fieldset: HTMLFieldSetElement) =>
        Array.from(fieldset.elements).every((el) => {
          const field = el as HTMLInputElement;
          if (!("reportValidity" in field)) return true;
          if (field.required && typeof field.value === "string") field.value = field.value.trim();
          return field.reportValidity();
        });

      on($("exp-continue"), "click", () => {
        if (validateStep(business)) showStep(2);
      });
      on($("exp-back"), "click", () => showStep(1));
      let sending = false;
      on(form, "submit", async (e) => {
        e.preventDefault();
        if (!business.hidden) {
          if (validateStep(business)) showStep(2);
          return;
        }
        if (contact.hidden || sending || !validateStep(contact)) return;

        // Step 1's fieldset is disabled while step 2 shows, and disabled fields drop out of FormData: re-enable it
        // just for the read.
        business.disabled = false;
        const formData = new FormData(form);
        business.disabled = true;
        const fields = Object.fromEntries(EXPORTER_FIELD_ORDER.map((name) => [name, String(formData.get(name) ?? "")]));
        const honeypot = String(formData.get(EXPORTER_TRAP) ?? "");
        sending = true;
        showError("");
        if (submit) {
          submit.disabled = true;
          submit.textContent = "Sending…";
        }
        try {
          const response = await fetch("/api/lead/exporters", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...fields, [EXPORTER_TRAP]: honeypot, landingPageUrl: window.location.href, utm: readUtm() }),
          });
          const answer = (await response.json().catch(() => null)) as { ok?: boolean; error?: string; leadId?: string; outcome?: AuditOutcome } | null;
          if (!response.ok || !answer?.ok) {
            showError(SERVER_ERRORS[answer?.error || ""] || FALLBACK_ERROR);
            return;
          }
          const outcome: AuditOutcome = answer.outcome && answer.outcome in RESULT_TEXT ? answer.outcome : "nurture";
          // Only for a saved lead (the honeypot answer carries no leadId).
          if (answer.leadId) {
            trackAuditLead(answer.leadId, outcome, LEAD_VALUE_INR[outcome], LEAD_VALUE_INR.qualified, EXPORTER_FORM_ID);
            if (outcome === "qualified") trackMetaQualifiedLead(answer.leadId, LEAD_VALUE_INR.qualified);
          }
          const [title, text] = RESULT_TEXT[outcome];
          const titleEl = $("exp-result-title");
          const textEl = $("exp-result-text");
          if (titleEl) titleEl.textContent = title;
          if (textEl) textEl.textContent = text;
          form.reset();
          showStep(3);
        } catch {
          showError(FALLBACK_ERROR);
        } finally {
          sending = false;
          if (submit) {
            submit.disabled = false;
            submit.textContent = "Get My Growth Plan";
          }
        }
      });

      // After a sent form, any link to it starts a fresh one.
      root.querySelectorAll<HTMLAnchorElement>('a[href="#book"]').forEach((link) =>
        on(link, "click", () => {
          if (!result.hidden) showStep(1, false);
        })
      );

      // Hero button: the same form in a popup. It is moved into the dialog and back, so answers carry over.
      const modal = $<HTMLDialogElement>("exp-modal");
      const modalBody = $("exp-modal-body");
      const slot = $("exp-form-slot");
      if (modal && modalBody && slot) {
        on($("exp-hero-cta"), "click", (e) => {
          e.preventDefault();
          modalBody.append(form);
          modal.showModal();
          (business.hidden ? contact : business).querySelector<HTMLElement>("input")?.focus({ preventScroll: true });
        });
        on(modal, "close", () => slot.append(form));
        on($("exp-modal-close"), "click", () => modal.close());
        // A press on the backdrop lands on the dialog itself.
        on(modal, "pointerdown", (e) => {
          if (e.target === modal) modal.close();
        });
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div
      ref={rootRef}
      className={`ecom pub exp ${montserrat.variable} ${openSans.variable}`}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
