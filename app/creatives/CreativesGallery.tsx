"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ecomBody, ecomDisplay } from "@/lib/fonts";
import { PORTFOLIO_CREATIVES, byId, wistiaEmbed, type Creative } from "@/lib/creatives";

const creatives = PORTFOLIO_CREATIVES.map(byId);

const BOOK = "https://booknow.acquirely.in/D2CFRC";
const STRUCTURE_POST = "/blog/best-meta-ad-structure-after-andromeda-update#a2-the-creative-framework-that-prevents-fatigue";

// The hero mosaic: eight columns of tiles around the heading (the middle four are single tall tiles, so the
// heading sits in the space under them). Each entry is [starting creative id, tile aspect ratio].
// The four tall tiles in the middle are videos, playing muted on loop, and stay put. Every 10 seconds all the image
// tiles around them change, in a quick cascade across the wall.
const WALL: [string, string][][] = [
  [["ada-winter-offer", "3/4"], ["helper4u-japa-nanny", "3/4"]],
  [["agastya-ai-stat", "1/1"], ["gharaana-sofa", "1/1"], ["helper4u-ganesh", "1/1"]],
  [["sevora-ai-video", "3/5"]],
  [["ada-ai-video-nov", "3/5"]],
  [["gharaana-post-diwali", "3/5"]],
  [["sofara-ai-video", "3/5"]],
  [["agastya-countdown", "1/1"], ["ada-built-for-people", "1/1"], ["agastya-ai-teachers", "1/1"]],
  [["ada-cyber-monday", "3/4"], ["gharaana-soft-moments", "3/4"]],
];
const SLOTS = WALL.flatMap((col, ci) => col.map(([id, aspect]) => ({ col: ci, id, tall: aspect === "3/5" })));
const ROTATING = SLOTS.map((s, i) => i).filter((i) => !SLOTS[i]!.tall);
const CHANGE_EVERY_MS = 10_000;

type Filter = "all" | "d2c" | "leadgen" | "video";
const FILTERS: { id: Filter; label: string; test: (c: Creative) => boolean }[] = [
  { id: "all", label: "All", test: () => true },
  { id: "d2c", label: "D2C & ecommerce", test: (c) => c.engine === "d2c" },
  { id: "leadgen", label: "Lead gen", test: (c) => c.engine === "leadgen" },
  { id: "video", label: "Video", test: (c) => c.kind === "video" },
];

// Gallery order: spread each brand's ads out. At every step take the brand with the most ads left that isn't the
// brand just placed, so two ads from one brand only sit side by side if nothing else is left.
function mixByBrand(list: Creative[]) {
  const groups = new Map<string, Creative[]>();
  list.forEach((c) => groups.set(c.brand, [...(groups.get(c.brand) ?? []), c]));
  const queues = [...groups.values()];
  const out: Creative[] = [];
  while (out.length < list.length) {
    const last = out[out.length - 1]?.brand;
    const pick =
      queues.filter((q) => q.length && q[0]!.brand !== last).sort((a, b) => b.length - a.length)[0] ??
      queues.find((q) => q.length)!;
    out.push(pick.shift()!);
  }
  return out;
}
const MIXED = mixByBrand(creatives);

const thumb = (c: Creative) => (c.kind === "video" ? c.poster! : c.src!);

const PlayIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
    <path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z" />
  </svg>
);

// One hero tile. When its creative changes, the new one fades in over the old (kept as the background).
function WallTile({ c, aspect, delay, onOpen }: { c: Creative; aspect: string; delay: number; onOpen: (c: Creative) => void }) {
  const [prev, setPrev] = useState<Creative | null>(null);
  const last = useRef(c);
  const video = useRef<HTMLVideoElement>(null);
  // Muted previews autoplay (set from JS too, since React doesn't render the muted attribute); paused for reduced motion.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.pause();
    else v.play().catch(() => {});
  }, [c]);
  useEffect(() => {
    if (last.current.id !== c.id) {
      setPrev(last.current);
      last.current = c;
    }
  }, [c]);
  return (
    <button
      type="button"
      className="crp-tile"
      style={{ aspectRatio: aspect, backgroundImage: prev ? `url('${thumb(prev)}')` : undefined }}
      onClick={() => onOpen(c)}
      aria-label={`${c.kind === "video" ? "Play" : "Open"}: ${c.alt}`}
    >
      {c.kind === "video" && c.preview ? (
        <video ref={video} src={c.preview} poster={c.poster} muted loop playsInline autoPlay preload="auto" aria-hidden="true" />
      ) : (
        <img key={c.id} src={thumb(c)} alt="" width={600} height={600} decoding="async" className={prev ? "crp-swap" : undefined} style={prev ? { animationDelay: `${delay}ms` } : undefined} />
      )}
      {c.kind === "video" && <span className="crp-tile-play"><PlayIcon size={16} /></span>}
    </button>
  );
}

function Card({ c, playing, onPlay, onZoom }: { c: Creative; playing: boolean; onPlay: () => void; onZoom: () => void }) {
  const ratio = c.kind === "video" ? "9 / 16" : String(c.ratio ?? 1);
  return (
    <figure className="crp-card">
      <div className="crp-media" style={{ aspectRatio: ratio }}>
        {c.kind === "video" ? (
          playing ? (
            <iframe src={wistiaEmbed(c.wistia!)} title={c.alt} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          ) : (
            <button type="button" className="crp-poster" onClick={onPlay} aria-label={`Play: ${c.alt}`}>
              <img src={c.poster} alt={c.alt} width={720} height={1280} loading="lazy" decoding="async" />
              <span className="crp-play"><PlayIcon /></span>
            </button>
          )
        ) : (
          <button type="button" className="crp-zoom" onClick={onZoom} aria-label={`Enlarge: ${c.alt}`}>
            <img src={c.src} alt={c.alt} width={900} height={Math.round(900 / (c.ratio ?? 1))} loading="lazy" decoding="async" />
          </button>
        )}
      </div>
      <figcaption>
        <b>{c.format}</b>
        <span>
          {c.brand} · {c.industry}
        </span>
      </figcaption>
    </figure>
  );
}

export default function CreativesGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [playing, setPlaying] = useState<string | null>(null);
  const [open, setOpen] = useState<Creative | null>(null); // the creative shown in the viewer
  const [wall, setWall] = useState<string[]>(() => SLOTS.map((s) => s.id));
  const [paused, setPaused] = useState(false);

  const shown = useMemo(() => MIXED.filter(FILTERS.find((f) => f.id === filter)!.test), [filter]);
  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f.id, creatives.filter(f.test).length])), []);
  const tabs = FILTERS.filter((f) => counts[f.id]); // a filter with nothing in it isn't shown

  // Hero rotation: every 10 seconds every image tile changes to a different image (the centre videos stay). The new
  // set has no repeats, and no tile keeps the image it had; the tiles then cascade across the wall (see WallTile).
  useEffect(() => {
    if (paused || open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const images = creatives.filter((c) => c.kind === "image").map((c) => c.id);
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setWall((current) => {
        for (let attempt = 0; attempt < 60; attempt++) {
          const shuffled = [...images].sort(() => Math.random() - 0.5);
          if (shuffled.length < ROTATING.length) return current;
          if (ROTATING.every((slot, k) => shuffled[k] !== current[slot])) {
            const next = [...current];
            ROTATING.forEach((slot, k) => (next[slot] = shuffled[k]!));
            return next;
          }
        }
        return current;
      });
    }, CHANGE_EVERY_MS);
    return () => window.clearInterval(timer);
  }, [paused, open]);

  // Viewer: Escape closes it, and the page behind doesn't scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  let slot = 0;
  return (
    <main className={`ecom hm crp ${ecomDisplay.variable} ${ecomBody.variable}`}>
      {/* ============ HERO: mosaic wall around the heading ============ */}
      <section className="crp-hero">
        <div className="crp-wall" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {WALL.map((col, ci) => (
            <div key={ci} className={`crp-col crp-col-${ci + 1}`}>
              {col.map(([, aspect]) => {
                const i = slot++;
                return <WallTile key={i} c={byId(wall[i]!)} aspect={aspect} delay={i * 90} onOpen={setOpen} />;
              })}
            </div>
          ))}
          <div className="crp-head">
            <span className="crp-pill">Creative portfolio</span>
            <h1>
              Ads built to stop the scroll
              <span>for brands across industries</span>
            </h1>
          </div>
        </div>
        <div className="wrap crp-intro">
          <p>
            Every week we ship a fresh Pack of creatives for each brand we run: statics, UGC, motion and AI video. Each one
            tests a new idea instead of reworking the last one, so Meta always has something new to find buyers with.
          </p>
          <div className="crp-ctas">
            <a className="btn blue" href={BOOK} target="_blank" rel="noopener">
              Get creatives like these
            </a>
            <a className="crp-link" href={STRUCTURE_POST}>
              How we build and test them →
            </a>
          </div>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="crp-gallery" aria-labelledby="crp-gallery-h">
        <div className="wrap">
          <div className="crp-bar">
            <h2 id="crp-gallery-h">All creatives</h2>
            <div className="hm-tabs crp-tabs" role="group" aria-label="Filter creatives">
              {tabs.map((f) => (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label} <small>{counts[f.id]}</small>
                </button>
              ))}
            </div>
          </div>
          <div className="crp-grid">
            {shown.map((c) => (
              <Card key={c.id} c={c} playing={playing === c.id} onPlay={() => setPlaying(c.id)} onZoom={() => setOpen(c)} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="wrap crp-cta">
        <div>
          <h2>Want ads like these for your brand?</h2>
          <p>Book a free Growth Diagnosis Call. We&apos;ll review your current creatives and show you what your next Pack should test.</p>
        </div>
        <a className="btn" href={BOOK} target="_blank" rel="noopener">
          Book a Growth Diagnosis Call
        </a>
      </section>

      {/* ============ VIEWER: full-size image, or the video playing ============ */}
      {open && (
        <div className="crp-lb" role="dialog" aria-modal="true" aria-label={open.alt} onClick={() => setOpen(null)}>
          {open.kind === "video" ? (
            <div className="crp-lb-video" onClick={(e) => e.stopPropagation()}>
              <iframe src={wistiaEmbed(open.wistia!)} title={open.alt} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            </div>
          ) : (
            <img src={open.src} alt={open.alt} />
          )}
          <p className="crp-lb-cap">
            <b>{open.format}</b> · {open.brand}
          </p>
          <button type="button" className="crp-lb-x" aria-label="Close" onClick={() => setOpen(null)}>
            ×
          </button>
        </div>
      )}
    </main>
  );
}
