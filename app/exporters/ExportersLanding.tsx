"use client";

import { useEffect, useRef } from "react";
import { ecomBody as openSans, ecomDisplay as montserrat } from "@/lib/fonts";
import markup from "./markup";
import useLandingScripts from "../ecommerce/useLandingScripts";
import "../ecommerce/ecommerce.css";
import "../publishers/publishers.css";
import "./exporters.css";
import "../ecommerce/ecommerce-dark.css";

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 });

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

    // Two-step audit form. Preview only: it validates and sends nothing.
    const form = $<HTMLFormElement>("exp-form");
    const business = $<HTMLFieldSetElement>("exp-business");
    const contact = $<HTMLFieldSetElement>("exp-contact");
    const progress = $("exp-progress");
    const result = $("exp-result");
    const packageSelect = $<HTMLSelectElement>("exp-package");
    if (form && business && contact && progress && result) {
      const showStep = (step: 1 | 2 | 3, focus = true) => {
        business.hidden = business.disabled = step !== 1;
        contact.hidden = contact.disabled = step !== 2;
        result.hidden = step !== 3;
        progress.hidden = step === 3;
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
      on($("exp-restart"), "click", () => showStep(1));
      on(form, "submit", (e) => {
        e.preventDefault();
        if (!business.hidden) {
          if (validateStep(business)) showStep(2);
          return;
        }
        if (!contact.hidden && validateStep(contact)) {
          form.reset();
          showStep(3);
        }
      });

      // "Discuss <package>" buttons preselect the package in the form.
      root.querySelectorAll<HTMLAnchorElement>("[data-package]").forEach((link) =>
        on(link, "click", () => {
          if (business.hidden) showStep(1, false);
          if (packageSelect) packageSelect.value = link.dataset.package || "";
        })
      );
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
