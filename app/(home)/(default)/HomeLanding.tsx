"use client";

import { useEffect, useRef, useState } from "react";
import { ecomBody as openSans, ecomDisplay as montserrat } from "@/lib/fonts";
import AuditFormModal from "@/components/audit-form/AuditFormModal";
import { trackCtaAddToCart } from "@/lib/audit-form/tracking";
import markup from "./markup";
import useLandingScripts from "../../ecommerce/useLandingScripts";
import "../../ecommerce/ecommerce.css";
import "./home.css";
import "../../ecommerce/ecommerce-dark.css";

// Qualified Funnel Review Call leads book here (name, email, phone and website prefilled). Keep the
// "/<page>/#/<page>" form so the prefill works.
const FRC_BOOKING_BASE = "https://booknow.acquirely.in/D2CFRC/#/D2CFRC";
const REJECTED_MESSAGE =
  "Thank you for your interest in Acquirely!\nBased on the details you shared, we may not be the right fit for your business at this stage. We’d love to stay in touch, so feel free to reach out again as your brand grows.";

export default function HomeLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [formOpen, setFormOpen] = useState(false);
  useLandingScripts(rootRef);

  // Any [data-audit-open] CTA in the markup (including the header's "Book a Call") opens the Funnel Review Call form.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      const cta = (e.target as Element | null)?.closest("[data-audit-open]");
      if (!cta) return;
      e.preventDefault(); // CTAs are links (href="#apply"); keep the page from jumping.
      trackCtaAddToCart(cta);
      setFormOpen(true);
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, []);

  // Case-study filter tabs: All / D2C / Lead gen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>(".hm-tabs button"));
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".case"));
    const onClick = (e: Event) => {
      const f = (e.currentTarget as HTMLButtonElement).dataset.filter;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === f)));
      cards.forEach((c) => (c.hidden = f !== "all" && c.dataset.engine !== f));
    };
    buttons.forEach((b) => b.addEventListener("click", onClick));
    return () => buttons.forEach((b) => b.removeEventListener("click", onClick));
  }, []);

  // Creative carousel: the curve (flat scale on phones) follows the scroll; mouse drag and arrow buttons.
  useEffect(() => {
    const root = rootRef.current;
    const stage = root?.querySelector<HTMLElement>(".cr-stage");
    if (!root || !stage) return;
    const tiles = Array.from(stage.querySelectorAll<HTMLElement>(".cr-tile"));
    const prev = root.querySelector<HTMLButtonElement>(".cr-prev");
    const next = root.querySelector<HTMLButtonElement>(".cr-next");
    const step = () => (tiles[0] && tiles[1] ? tiles[1].offsetLeft - tiles[0].offsetLeft : stage.clientWidth);
    const centreOf = (t: HTMLElement) => t.offsetLeft + t.offsetWidth / 2 - stage.clientWidth / 2;

    let frame = 0;
    const update = () => {
      frame = 0;
      const s = step();
      tiles.forEach((t) => {
        const o = (centreOf(t) - stage.scrollLeft) / s;
        t.style.setProperty("--o", o.toFixed(3));
        t.style.setProperty("--a", Math.abs(o).toFixed(3));
      });
      if (prev) prev.disabled = stage.scrollLeft <= 2;
      if (next) next.disabled = stage.scrollLeft >= stage.scrollWidth - stage.clientWidth - 2;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Start with the middle tile centred.
    const centre = () => {
      const mid = tiles[Math.floor(tiles.length / 2)];
      if (!mid) return;
      stage.scrollLeft = centreOf(mid);
      update();
    };
    centre();

    const go = (dir: number) => stage.scrollBy({ left: dir * step(), behavior: "smooth" });
    const onPrev = () => go(-1);
    const onNext = () => go(1);
    prev?.addEventListener("click", onPrev);
    next?.addEventListener("click", onNext);

    // Mouse drag to scroll. A drag of more than a few pixels swallows the click, so it doesn't open or play a tile.
    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    let moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startScroll = stage.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        stage.classList.add("is-dragging");
      }
      if (moved) stage.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) return;
      // Settle on the tile nearest the centre.
      const target = tiles.reduce((best, t) =>
        Math.abs(centreOf(t) - stage.scrollLeft) < Math.abs(centreOf(best) - stage.scrollLeft) ? t : best
      );
      stage.classList.remove("is-dragging");
      stage.scrollTo({ left: centreOf(target), behavior: "smooth" });
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    };

    stage.addEventListener("scroll", schedule, { passive: true });
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    stage.addEventListener("click", onClickCapture, true);
    stage.addEventListener("keydown", onKey);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      prev?.removeEventListener("click", onPrev);
      next?.removeEventListener("click", onNext);
      stage.removeEventListener("scroll", schedule);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      stage.removeEventListener("click", onClickCapture, true);
      stage.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Navigation dropdowns close on outside click, Escape, or picking a link.
  useEffect(() => {
    const dropdowns = Array.from(rootRef.current?.querySelectorAll<HTMLDetailsElement>(".hm-dd") ?? []);
    if (!dropdowns.length) return;
    const onDoc = (e: MouseEvent) => {
      const target = e.target as Element;
      const activeDropdown = dropdowns.find((dropdown) => dropdown.contains(target));
      dropdowns.forEach((dropdown) => {
        if (dropdown !== activeDropdown || target.closest(".hm-dd-menu a")) dropdown.open = false;
      });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dropdowns.forEach((dropdown) => {
          if (dropdown.open) {
            dropdown.open = false;
            dropdown.querySelector("summary")?.focus();
          }
        });
      }
    };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <div
        ref={rootRef}
        className={`ecom hm ${montserrat.variable} ${openSans.variable}`}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      <AuditFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        fontClass={`${montserrat.variable} ${openSans.variable}`}
        title="Funnel Review Call"
        ruleset="funnel-review"
        bookingBase={FRC_BOOKING_BASE}
        rejectedMessage={REJECTED_MESSAGE}
        nurtureMessage={REJECTED_MESSAGE}
      />
    </>
  );
}
