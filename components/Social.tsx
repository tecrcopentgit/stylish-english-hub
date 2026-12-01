"use client";
/* eslint-disable @next/next/no-img-element */
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { social, socialText as text, type Clip, type Feed } from "@/lib/social-config";
import { useLang } from "@/lib/lang";
import PhoneDeck from "./PhoneDeck";

type Kind = "youtube" | "instagram";

/** Cards fanned out on a tilted 3D stage. Swipe, use the arrows, or tap a side card. */
function Deck({ clips, kind }: { clips: Clip[]; kind: Kind }) {
  const { tr } = useLang();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<string | null>(null);
  const [onScreen, setOnScreen] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const swiped = useRef(false);
  const n = clips.length;
  const yt = kind === "youtube";

  const go = (i: number) => { setPlaying(null); setActive(((i % n) + n) % n); };

  // stop playback once the deck is scrolled away
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.15 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => { if (!onScreen) setPlaying(null); }, [onScreen]);

  return (
    <div
      id="social_media"
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label={yt ? "YouTube" : "Instagram"}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(active + 1); if (e.key === "ArrowLeft") go(active - 1); }}
    >
      <motion.div
        className={`relative mx-auto touch-pan-y select-none ${yt ? "aspect-video w-[78%] max-w-[34rem]" : "aspect-[9/16] w-[66%] max-w-[19rem]"}`}
        style={{ perspective: 1100 }}
        onPointerDown={() => { swiped.current = false; }}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) < 45 || Math.abs(info.offset.x) < Math.abs(info.offset.y)) return;
          swiped.current = true;
          go(active + (info.offset.x < 0 ? 1 : -1));
        }}
      >
        {clips.map((c, i) => {
          // shortest way round, so the deck loops
          let o = (i - active + n) % n;
          if (o > n / 2) o -= n;
          const far = Math.abs(o);
          const front = o === 0;
          return (
            <motion.div
              key={c.id}
              className="absolute inset-0 overflow-hidden rounded-2xl border-4 border-white bg-ink shadow-2xl"
              initial={{ opacity: 0, y: 80, rotateX: 35 }}
              animate={{ x: far > 1 ? "0%" : `${o * 30}%`, y: far * 10, rotateX: 0, rotateY: far > 1 ? 0 : o * -32, rotateZ: far > 1 ? 0 : o * 3, scale: 1 - far * 0.16, opacity: far > 1 ? 0 : 1 }}
              transition={{ type: "spring", stiffness: 170, damping: 22 }}
              style={{ zIndex: 10 - far * 2 - (o > 0 ? 1 : 0) }}
            >
              {front && playing === c.id ? (
                c.video ? (
                  <video src={c.video} poster={c.thumb} controls autoPlay playsInline className="h-full w-full bg-black object-contain" />
                ) : (
                  <iframe
                    src={c.embed}
                    title={c.title}
                    className="h-full w-full border-0 bg-white"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                )
              ) : (
                <button
                  className="group relative block h-full w-full text-white"
                  tabIndex={front ? 0 : -1}
                  aria-label={`${tr(front && (c.video || c.embed) ? text.play : text.show)}: ${c.title}`}
                  onClick={() => {
                    if (swiped.current) return;
                    if (!front) return go(i);
                    if (c.video || c.embed) setPlaying(c.id);
                    else window.open(c.url, "_blank", "noopener,noreferrer");
                  }}
                >
                  {c.thumb ? (
                    <img src={c.thumb} alt="" draggable={false} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : c.video ? (
                    // the first moment of the video serves as its cover
                    <video src={`${c.video}#t=0.1`} preload="metadata" muted playsInline tabIndex={-1} aria-hidden="true" className="pointer-events-none h-full w-full object-cover" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#4f5bd5] via-[#d62976] to-[#fa7e1e] p-4 font-display text-xl font-semibold">{c.title}</span>
                  )}
                  {front && (c.video || c.embed) && (
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-pencil shadow-xl transition-transform group-hover:scale-115">
                      <svg viewBox="0 0 24 24" className="ml-1 w-7" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>
                    </span>
                  )}
                </button>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button onClick={() => go(active - 1)} disabled={n < 2} aria-label={tr(text.previous)} className="h-11 w-11 rounded-full border-2 border-ink bg-white text-xl disabled:opacity-40">‹</button>
        <div className="flex">
          {clips.map((c, i) => (
            <button key={c.id} onClick={() => go(i)} aria-label={`${tr(text.show)} ${i + 1}`} aria-current={i === active} className="flex h-8 min-w-6 items-center justify-center">
              <span className={`block h-2.5 rounded-full transition-all ${i === active ? "w-6 bg-pencil" : "w-2.5 bg-ink/30"}`} />
            </button>
          ))}
        </div>
        <button onClick={() => go(active + 1)} disabled={n < 2} aria-label={tr(text.next)} className="h-11 w-11 rounded-full border-2 border-ink bg-white text-xl disabled:opacity-40">›</button>
      </div>
      <p aria-live="polite" className="mx-auto mb-0 mt-2 line-clamp-2 max-w-md text-center font-semibold">
        <a href={clips[active]?.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{clips[active]?.title}</a>
      </p>
    </div>
  );
}

export default function Social() {
  const { tr } = useLang();
  const [feed, setFeed] = useState<Feed | null>(null);

  useEffect(() => {
    fetch("/api/social")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setFeed)
      .catch(() => setFeed({ youtube: [], instagram: [] }));
  }, []);

  const column = (kind: Kind) => {
    const yt = kind === "youtube";
    const clips = feed?.[kind];
    return (
      <div className={yt ? "col-12 col-lg-7" : "col-12 col-lg-5"}>
        <h3 className="mb-6 text-center">{yt ? "YouTube" : "Instagram"}</h3>
        {!clips ? (
          <div className="mx-auto flex aspect-video max-w-md animate-pulse items-center justify-center rounded-2xl bg-paper">{tr(text.loading)}</div>
        ) : !yt && clips.length && clips.every((c) => c.video) ? (
          <PhoneDeck clips={clips} />
        ) : clips.length ? (
          <Deck clips={clips} kind={kind} />
        ) : (
          <div className="mx-auto flex aspect-video max-w-md items-center justify-center rounded-2xl bg-paper p-6 text-center">{tr(yt ? text.emptyYt : text.emptyIg)}</div>
        )}
        <p className="mt-4 text-center">
          <a href={social[kind].url} target="_blank" rel="noopener noreferrer" className={`btn ${yt ? "btn-red" : "btn-white"}`}>
            {tr(yt ? text.openYt : text.openIg)}
          </a>
          <span className="mt-3 block text-sm">{social[kind].handle}</span>
        </p>
      </div>
    );
  };

  return (
    <section id="videos" className="overflow-hidden bg-sheet py-24">
      <div className="container">
        <h2>{tr(text.title)}</h2>
        <p className="mb-10">{tr(text.intro)}</p>
        <div className="row gy-5">
          {column("youtube")}
          {column("instagram")}
        </div>
      </div>
    </section>
  );
}
