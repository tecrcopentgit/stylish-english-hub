"use client";
/* eslint-disable @next/next/no-img-element */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gallery, galleryFilters, ui } from "@/lib/content";
import { useLang } from "@/lib/lang";
import { Icon } from "./Art";

const tints = ["#fbe3b6", "#cfe9ed", "#f9d2cf", "#dcebc9"];

export default function Gallery({ photos = {} }: { photos?: Record<string, string> }) {
  const { tr } = useLang();
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = gallery.filter((g) => filter === "all" || g.cat === filter);

  useEffect(() => {
    if (active !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [active]);

  const frame = (index: number) => {
    const g = gallery[index];
    const src = photos[g.photo] || g.image;
    return src ? (
      <img
        src={src}
        alt={tr(g.title)}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover"
      />
    ) : (
      <span
        className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2"
        style={{ background: tints[index % 4] }}
      >
        <Icon name={g.icon} className="w-16" />
        <span className="text-sm">{tr(ui.photoSoon)}</span>
      </span>
    );
  };

  const step = (d: number) =>
    setActive((a) => (a === null ? a : (a + d + gallery.length) % gallery.length));

  return (
    <section id="gallery" className="py-24">
      <div className="container">
        <h2>{tr(ui.galleryTitle)}</h2>
        <p>{tr(ui.galleryText)}</p>
        <div className="my-6 flex flex-wrap gap-2">
          {galleryFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
              className={`min-h-11 rounded-full px-4 font-semibold ${
                filter === f.key ? "bg-ink text-white" : "bg-white"
              }`}
            >
              {tr(f.label)}
            </button>
          ))}
        </div>
        <motion.div layout className="row g-4">
          <AnimatePresence mode="popLayout">
            {items.map((g) => {
              const i = gallery.indexOf(g);
              const tilt = i % 2 ? 2.5 : -2.5;
              return (
                <motion.div
                  layout
                  key={g.photo}
                  className="col-12 col-sm-6 col-lg-3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  {/* a pinned print that swings from its pin */}
                  <motion.button
                    onClick={() => setActive(i)}
                    className="relative block w-full bg-white p-3 pb-2 text-center shadow-xl"
                    style={{ transformOrigin: "50% 0", rotate: tilt }}
                    whileHover={{
                      rotate: [tilt, -tilt * 1.6, tilt, -tilt * 0.5, 0],
                      transition: { duration: 1.4 },
                    }}
                  >
                    <span
                      className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-pencil shadow-md"
                      aria-hidden="true"
                    />
                    {frame(i)}
                    <span className="mt-2 block font-display font-semibold">{tr(g.title)}</span>
                  </motion.button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(92vw,44rem)] rounded-xl bg-white p-4 text-ink backdrop:bg-ink/80"
        aria-label={active === null ? undefined : tr(gallery[active].title)}
      >
        {active !== null && (
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {frame(active)}
            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                onClick={() => step(-1)}
                className="h-11 w-11 shrink-0 rounded-full border-2 border-ink"
                aria-label="Previous photo"
              >
                ‹
              </button>
              <p className="m-0 text-center font-display text-lg font-semibold">
                {tr(gallery[active].title)}
              </p>
              <button
                onClick={() => step(1)}
                className="h-11 w-11 shrink-0 rounded-full border-2 border-ink"
                aria-label="Next photo"
              >
                ›
              </button>
            </div>
            <button
              onClick={() => dialog.current?.close()}
              className="mx-auto mt-2 block min-h-11 px-4 underline"
            >
              {tr(ui.close)}
            </button>
          </motion.div>
        )}
      </dialog>
    </section>
  );
}
