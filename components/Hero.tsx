"use client";
/* eslint-disable @next/next/no-img-element */
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { ui } from "@/lib/content";
import { useLang } from "@/lib/lang";
import { Books, Globe } from "./Art";
import Sticker from "./Sticker";

const Img = ({ n, w, h }: { n: string; w: number; h: number }) => (
  <img src={`/stickers/${n}.png`} width={w} height={h} alt="" draggable={false} className="h-auto w-full select-none drop-shadow-[0_14px_12px_rgb(29_43_83/.18)]" />
);

export default function Hero() {
  const { tr, lang } = useLang();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const { scrollY } = useScroll();
  const rise = useTransform(scrollY, [0, 900], [0, -260]);
  const words = tr(ui.heroTitle).split(" ");
  const p = { x, y };

  return (
    <section
      id="home"
      className="relative flex min-h-[max(100svh,46rem)] items-center justify-center overflow-hidden pb-56 pt-44 md:pb-24 md:pt-24"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        x.set(e.clientX / window.innerWidth - 0.5);
        y.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <Sticker {...p} depth={30} from={[-260, -160]} delay={0.1} className="left-1 top-20 w-24 md:left-4 md:w-44 xl:w-60"><Img n="backpack" w={277} h={286} /></Sticker>
      <Sticker {...p} depth={26} from={[260, -160]} delay={0.2} className="right-1 top-20 w-24 md:right-4 md:w-40 xl:w-56"><Globe className="w-full" /></Sticker>
      <Sticker {...p} depth={44} from={[-260, 0]} delay={0.35} idle="rock" className="left-0 top-[40%] hidden w-24 lg:block xl:w-40"><Img n="palette" w={181} h={249} /></Sticker>
      <Sticker {...p} depth={40} from={[260, 0]} delay={0.45} className="right-0 top-[44%] hidden w-20 lg:block xl:w-32"><Img n="calculator" w={138} h={273} /></Sticker>
      <Sticker {...p} depth={22} from={[-180, 300]} delay={0.5} idle="rock" className="bottom-3 left-1 w-36 md:left-6 md:w-48 xl:w-72"><Img n="kids" w={333} h={424} /></Sticker>
      <Sticker {...p} depth={24} from={[180, 300]} delay={0.6} className="bottom-20 right-1 w-28 md:bottom-2 md:right-6 md:w-40 xl:w-60"><Books className="w-full" /></Sticker>
      <motion.div style={{ y: rise }} className="pointer-events-none absolute bottom-[30%] right-[12%] hidden w-20 lg:block xl:w-28" aria-hidden="true">
        <div className="drift"><Img n="balloon" w={138} h={164} /></div>
      </motion.div>
      {[
        ["left-[22%] top-[22%] hidden w-16 md:block", 0.7],
        ["right-[20%] top-[27%] hidden w-16 md:block", 0.85],
        ["left-[17%] bottom-[34%] hidden w-11 lg:block", 1],
        ["right-[24%] bottom-[16%] hidden w-11 lg:block", 1.15],
      ].map(([cls, delay]) => (
        <Sticker key={cls} {...p} depth={60} from={[0, -300]} delay={delay as number} idle="twinkle" className={cls as string}><Img n="star" w={80} h={82} /></Sticker>
      ))}

      <div className="container pointer-events-none relative z-10 text-center">
        <p className="mb-3 font-display text-xl font-semibold md:text-2xl">Stylish English Academy</p>
        <h1 key={lang} className={`mx-auto max-w-3xl ${lang === "ta" ? "text-[clamp(2.4rem,7vw,5rem)]" : "text-[clamp(3.4rem,10vw,7.5rem)]"} leading-[1.05]!`}>
          {words.map((w, i) => (
            <motion.span
              key={w}
              className="block"
              initial={{ y: -60, opacity: 0, rotate: i % 2 ? 5 : -5 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 11, delay: 0.5 + i * 0.22 }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <svg viewBox="0 0 400 24" className="mx-auto mt-2 w-56 md:w-96" aria-hidden="true">
          <motion.path d="M6 16C80 6 150 20 220 12S340 6 394 11" fill="none" stroke="#c61f1a" strokeWidth="7" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.35, duration: 0.9, ease: "easeInOut" }} />
        </svg>
        <p className="mx-auto mt-4 max-w-md text-lg md:max-w-xl">{tr(ui.heroText)}</p>
        <div className="pointer-events-auto mt-7 flex flex-wrap justify-center gap-4">
          <a href="#programs" className="btn btn-red">{tr(ui.explore)}</a>
          <a href="#contact" className="btn btn-white">{tr(ui.contactUs)}</a>
        </div>
      </div>
    </section>
  );
}
