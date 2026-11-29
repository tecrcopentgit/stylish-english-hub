"use client";
import { motion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { nav, site, ui } from "@/lib/content";
import { useLang } from "@/lib/lang";
import header_logo from '@/assets/stylish_english_hub.jpeg';
import Image from "next/image";

export default function Header({ logo }: { logo?: string }) {
  const { lang, setLang, tr } = useLang();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  const links = nav.map((n) => (
    <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="rounded-full px-3 py-2 font-semibold hover:bg-ink/10">
      {tr(n.label)}
    </a>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-paper/90 backdrop-blur" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="container flex h-[4.5rem] items-center justify-between gap-2">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-extrabold leading-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <Image src={header_logo} alt="" width={40} height={40} className="h-10 w-10 rounded-xl " />
          <span>Stylish English<br /><span className="text-sm font-semibold">Academy</span></span>
        </a>
        <nav className="hidden items-center text-[.95rem] xl:flex" aria-label="Main">{links}</nav>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full bg-white p-1 text-sm font-semibold" role="group" aria-label="Language">
            {(["en", "ta"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`min-h-9 min-w-9 rounded-full ${lang === l ? "bg-ink text-white" : ""}`}>
                {l === "en" ? "EN" : "த"}
              </button>
            ))}
          </div>
          <a href="#enquiry" className="btn btn-red hidden! md:inline-flex!">{tr(ui.enquire)}</a>
          <button className="min-h-11 rounded-full border-2 border-ink px-4 font-semibold xl:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {tr(open ? ui.close : ui.menu)}
          </button>
        </div>
      </div>
      {open && (
        <motion.nav id="mobile-nav" aria-label="Main" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="container flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto pb-4 xl:hidden">
          {links}
          <a href="#enquiry" onClick={() => setOpen(false)} className="btn btn-red mt-2">{tr(ui.enquire)}</a>
          {site.staffLogin && <a href={site.staffLogin} className="mt-3 text-center underline">{tr(ui.staff)}</a>}
        </motion.nav>
      )}
      {/* scroll progress, drawn as a pencil line */}
      <motion.div className="h-1 origin-left bg-pencil" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
