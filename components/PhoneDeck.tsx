"use client";
import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { social, socialText as text, type Clip } from "@/lib/social-config";
import { useLang } from "@/lib/lang";
import Image from "next/image";

import acc_logo from "@/assets/stylish_english_hub.jpeg";

const START = { x: 4, y: -14 };
const spring = { type: "spring", stiffness: 120, damping: 16 } as const;

/** A phone with real depth that can be turned with a finger or mouse. */
function Phone3D({ turnable, reset, children }: { turnable: boolean; reset: number; children: ReactNode }) {
  const rx = useMotionValue(START.x);
  const ry = useMotionValue(START.y - 50);
  const drag = useRef<{ x: number; y: number; rx: number; ry: number; moved: boolean } | null>(null);
  const moved = useRef(false);

  useEffect(() => {
    // settle by the shortest way, even after several full turns
    const nearest = START.y + Math.round((ry.get() - START.y) / 360) * 360;
    const a = animate(ry, nearest, spring);
    const b = animate(rx, START.x, spring);
    return () => { a.stop(); b.stop(); };
  }, [turnable, reset, rx, ry]);

  const down = (e: PointerEvent) => {
    moved.current = false;
    if (!turnable || e.button !== 0) return;
    rx.stop(); ry.stop();
    drag.current = { x: e.clientX, y: e.clientY, rx: rx.get(), ry: ry.get(), moved: false };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 7) return;
      d.moved = moved.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    ry.set(d.ry + dx * 0.7);
    // vertical finger movement is left for page scrolling
    if (e.pointerType === "mouse") rx.set(Math.max(-30, Math.min(30, d.rx - dy * 0.3)));
  };
  const up = () => { drag.current = null; };

  return (
    <div style={{ perspective: 1400 }}>
      <motion.div
        className={`relative aspect-[9/19] w-full select-none ${turnable ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""}`}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={() => { if (!drag.current?.moved) up(); }}
        onDragStart={(e) => e.preventDefault()}
        // a turn must not count as a tap
        onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); } }}
      >
        {/* thickness: thin slices stacked from back to front */}
        {Array.from({ length: 13 }, (_, i) => (
          <div key={i} aria-hidden="true" className="absolute inset-0 rounded-[2.4rem]" style={{ transform: `translateZ(${i - 6}px)`, background: i === 0 || i === 12 ? "#8d9096" : "#3a3c40" }} />
        ))}
        {/* side buttons */}
        <div aria-hidden="true" className="absolute -right-[3px] top-[24%] h-[12%] w-[4px] rounded-r bg-[#6b6e73]" />
        <div aria-hidden="true" className="absolute -left-[3px] top-[20%] h-[7%] w-[4px] rounded-l bg-[#6b6e73]" />
        {children}
        {/* back of the phone */}
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center rounded-[2.4rem] border-2 border-[#8d9096] bg-gradient-to-br from-[#54575c] to-[#1c1d20]" style={{ transform: "rotateY(180deg) translateZ(7px)", backfaceVisibility: "hidden" }}>
          <div className="absolute left-4 top-4 flex flex-col gap-2 rounded-2xl bg-black/30 p-2">
            <span className="block h-9 w-9 rounded-full border-4 border-[#777] bg-[#0b0d18]" />
            <span className="block h-9 w-9 rounded-full border-4 border-[#777] bg-[#0b0d18]" />
          </div>
          <p className="m-0 px-4 text-center font-display text-xl font-extrabold text-white/80">Stylish English Academy</p>
        </div>
      </motion.div>
    </div>
  );
}

const icons = {
  heart: "M12 20s-8-4.7-8-10.5A4.5 4.5 0 0112 6a4.5 4.5 0 018 3.5C20 15.3 12 20 12 20z",
  comment: "M4 5h16v11H10l-6 4z",
  share: "M14 4l7 7-7 7v-4c-6 0-9 2-11 6 0-8 4-12 11-12z",
  sound: "M4 9v6h4l5 4V5L8 9zM16 9q3 3 0 6",
  muted: "M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6",
  out: "M10 5H5v14h14v-5M13 4h7v7M20 4l-9 9",
};
const Glyph = ({ d, filled }: { d: string; filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>
);

/** The screen, laid out like a short-video app. */
function Screen({ clip, front, playing, muted, onToggle, onMute, onEnded, onShow }: {
  clip: Clip; front: boolean; playing: boolean; muted: boolean;
  onToggle: () => void; onMute: (m: boolean) => void; onEnded: () => void; onShow: () => void;
}) {
  const { tr } = useLang();
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);
  const name = social.instagram.handle.replace("@", "");

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!playing) return v.pause();
    v.play().catch((e: DOMException) => {
      // some phones only allow sound after a direct tap
      if (e.name === "NotAllowedError") { v.muted = true; onMute(true); v.play().catch(() => {}); }
    });
  }, [playing, onMute]);

  const share = async () => {
    const url = new URL(clip.url, window.location.href).href;
    try {
      if (navigator.share) await navigator.share({ title: clip.title, url });
      else window.open(url, "_blank", "noopener,noreferrer");
    } catch {}
  };

  const action = "flex h-10 w-10 items-center justify-center rounded-full drop-shadow-[0_1px_3px_rgb(0_0_0/.8)]";

  return (
    <div className="absolute inset-0 rounded-[2.4rem] bg-black p-[7px]" style={{ transform: "translateZ(7px)", backfaceVisibility: "hidden" }}>
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-black text-white">
        <video
          ref={video}
          src={`${clip.video}#t=0.1`}
          muted={muted}
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          onEnded={onEnded}
          onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
          className="h-full w-full object-cover"
        />
        <button onClick={front ? onToggle : onShow} tabIndex={front ? 0 : -1} aria-label={`${tr(!front ? text.show : playing ? text.pause : text.play)}: ${clip.title}`} className="absolute inset-0">
          {front && !playing && !failed && (
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55">
              <svg viewBox="0 0 24 24" className="ml-1 w-8" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>
            </span>
          )}
        </button>
        {failed && (
          <p role="alert" className="pointer-events-none absolute inset-x-3 top-1/3 m-0 break-all text-center text-sm">
            This video can’t play. Check that the file is at public{clip.video} and is MP4 (H.264).
          </p>
        )}

        {/* camera notch and top bar */}
        <div aria-hidden="true" className="absolute left-1/2 top-0 h-6 w-[42%] -translate-x-1/2 rounded-b-2xl bg-black" />
        <p aria-hidden="true" className="pointer-events-none absolute left-4 top-7 m-0 font-display text-xl font-extrabold drop-shadow-[0_1px_3px_rgb(0_0_0/.8)]">Reels</p>

        <div className={`absolute bottom-16 right-1.5 flex flex-col gap-1 ${front ? "" : "hidden"}`}>
          <button className={action} onClick={() => setLiked(!liked)} aria-pressed={liked} aria-label={tr(text.like)}>
            <motion.span key={String(liked)} initial={{ scale: liked ? 0.3 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className={liked ? "text-[#ff3b5c]" : ""}>
              <Glyph d={icons.heart} filled={liked} />
            </motion.span>
          </button>
          <a className={action} href={clip.url} target="_blank" rel="noopener noreferrer" aria-label={tr(text.comment)}><Glyph d={icons.comment} /></a>
          <button className={action} onClick={share} aria-label={tr(text.share)}><Glyph d={icons.share} /></button>
          <button className={action} onClick={() => onMute(!muted)} aria-label={tr(muted ? text.soundOn : text.soundOff)}><Glyph d={muted ? icons.muted : icons.sound} /></button>
          <a className={action} href={clip.url} target="_blank" rel="noopener noreferrer" aria-label={tr(text.open)}><Glyph d={icons.out} /></a>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-4 pt-10">
          <div className="flex items-center gap-2 pr-10">
           {/* eslint-disable-next-line @next/next/no-img-element */}
            <Image src={acc_logo} alt="" className="h-8 w-8 shrink-0 rounded-full bg-white object-cover" />
            <span className="truncate text-sm font-semibold">{name}</span>
          </div>
          <p className="my-1 truncate pr-10 text-sm">{clip.title}</p>
          {front && (
            <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="pointer-events-auto inline-block rounded-lg border border-white/80 px-3 text-sm font-semibold">{tr(text.follow)}</a>
          )}
        </div>
        <div aria-hidden="true" className="absolute inset-x-4 bottom-1.5 h-[3px] rounded bg-white/30">
          <div className="h-full origin-left rounded bg-white" style={{ transform: `scaleX(${progress})` }} />
        </div>
        {!front && <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/40" />}
      </div>
    </div>
  );
}

export default function PhoneDeck({ clips }: { clips: Clip[] }) {
  const { tr } = useLang();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [reset, setReset] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const n = clips.length;

  const go = (i: number, play = false) => { setPlaying(play); setActive(((i % n) + n) % n); };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setPlaying(false); }, { threshold: 0.15 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  const round = "h-11 w-11 rounded-full border-2 border-ink bg-white text-xl disabled:opacity-40";

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label="Instagram"
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(active + 1); if (e.key === "ArrowLeft") go(active - 1); }}
    >
      <div className="relative mx-auto w-[66%] max-w-[16.5rem] py-4">
        {/* keeps the stage the height of one phone */}
        <div aria-hidden="true" className="aspect-[9/19] w-full" />
        {clips.map((c, i) => {
          let o = (i - active + n) % n;
          if (o > n / 2) o -= n;
          const far = Math.abs(o);
          const front = o === 0;
          return (
            <motion.div
              key={c.id}
              className="absolute inset-x-0 top-4"
              initial={{ opacity: 0, y: 90 }}
              animate={{ x: far > 1 ? "0%" : `${o * 44}%`, y: far * 12, rotate: far > 1 ? 0 : o * 7, scale: 1 - far * 0.22, opacity: far > 1 ? 0 : 1 }}
              transition={spring}
              style={{ zIndex: 10 - far * 2 - (o > 0 ? 1 : 0), pointerEvents: far > 1 ? "none" : "auto" }}
            >
              <Phone3D turnable={front} reset={reset}>
                <Screen
                  clip={c}
                  front={front}
                  playing={front && playing}
                  muted={muted}
                  onMute={setMuted}
                  onToggle={() => setPlaying((p) => !p)}
                  onEnded={() => go(i + 1, n > 1 && i < n - 1)}
                  onShow={() => go(i)}
                />
              </Phone3D>
            </motion.div>
          );
        })}
      </div>

      <p className="mb-2 mt-2 text-center text-sm">{tr(text.rotateHint)}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button onClick={() => go(active - 1)} disabled={n < 2} aria-label={tr(text.previous)} className={round}>‹</button>
        <div className="flex">
          {clips.map((c, i) => (
            <button key={c.id} onClick={() => go(i)} aria-label={`${tr(text.show)} ${i + 1}`} aria-current={i === active} className="flex h-8 min-w-6 items-center justify-center">
              <span className={`block h-2.5 rounded-full transition-all ${i === active ? "w-6 bg-pencil" : "w-2.5 bg-ink/30"}`} />
            </button>
          ))}
        </div>
        <button onClick={() => go(active + 1)} disabled={n < 2} aria-label={tr(text.next)} className={round}>›</button>
        <button onClick={() => setReset((r) => r + 1)} className="min-h-11 rounded-full border-2 border-ink bg-white px-4 font-semibold">{tr(text.straighten)}</button>
      </div>
    </div>
  );
}
