"use client";
/* eslint-disable @next/next/no-img-element */
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { ui, weekdayBlocks, weekendItems } from "@/lib/content";
import { useLang } from "@/lib/lang";

/** The 90-minute class drawn as a ruler. Block widths are proportional to their minutes. */
export default function Structure() {
  const { tr } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const left = useTransform(p, (v) => `${v * 100}%`);
  const clip = useTransform(p, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);

  return (
    <section id="structure" className="bg-ink py-24 text-white">
      <div className="container">
        <h2>{tr(ui.structureTitle)}</h2>
        <p className="max-w-xl text-white/80">{tr(ui.structureText)}</p>
        <h3 className="mb-4 mt-12">{tr(ui.weekdays)}</h3>

        <div ref={ref}>
          <div className="relative hidden pt-14 md:block" aria-hidden="true">
            <motion.div className="absolute top-0 -ml-3 w-6" style={{ left }}>
              <svg viewBox="0 0 24 56"><path d="M4 0h16v38l-8 18-8-18z" fill="#f2b34c" /><path d="M4 0h16v8H4z" fill="#f29a94" /><path d="M8 47l4 9 4-9z" fill="#fff" /></svg>
            </motion.div>
            <div className="relative h-16 overflow-hidden rounded-lg bg-white/15">
              <motion.div className="flex h-full" style={{ clipPath: clip }}>
                {weekdayBlocks.map((b) => <div key={b.minutes} style={{ flex: b.minutes, background: b.color }} />)}
              </motion.div>
              <div className="ticks absolute inset-x-0 bottom-0 h-4" />
            </div>
          </div>
          <ol className="flex list-none flex-col gap-3 p-0 md:flex-row md:gap-0">
            {weekdayBlocks.map((b) => (
              <li key={b.minutes} style={{ flex: `${b.minutes} 1 0`, borderColor: b.color }} className="rounded-sm border-l-8 py-1 pl-4 md:mt-3 md:border-l-4">
                <span className="font-display text-4xl font-extrabold" style={{ color: b.color }}>{b.minutes} <span className="text-lg">{tr(ui.min)}</span></span>
                <span className="block font-semibold">{tr(b.title)}</span>
              </li>
            ))}
          </ol>
        </div>

        <h3 className="mb-4 mt-14">{tr(ui.weekend)}</h3>
        <ul className="flex list-none flex-wrap gap-3 p-0">
          {weekendItems.map((item, i) => (
            <motion.li key={item.en} drag dragSnapToOrigin whileHover={{ rotate: 0, scale: 1.06 }} style={{ rotate: i % 2 ? 2 : -2 }} className="cursor-grab touch-pan-y rounded-md bg-sheet px-4 py-3 font-semibold text-ink shadow-lg">
              {tr(item)}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
