"use client";


import logo from "../assets/stylish_english_hub.jpeg";


/* eslint-disable @next/next/no-img-element */
import { MotionConfig, motion } from "motion/react";
import { leaders, programs, reasons, site, teachers, ui, waLink } from "@/lib/content";
import { LangProvider, useLang } from "@/lib/lang";
import { Icon } from "./Art";
import Enquiry from "./Enquiry";
import Gallery from "./Gallery";
import Header from "./Header";
import Hero from "./Hero";
import Structure from "./Structure";
import Tilt from "./Tilt";

import Image from "next/image";
import Social from "./Social";

type Photos = Record<string, string>;
const accents = ["#f2b34c", "#8fc6d0", "#f29a94", "#a9cb7c"];

function Avatar({ src, name, i, className }: { src?: string; name: string; i: number; className: string }) {
  const initials = name.replace(/^(Ms|Mrs)\.\s*/, "").split(/[\s.]+/).filter((w) => w.length > 1).slice(0, 2).map((w) => w[0]).join("");
  return src ? (
    <img src={src} alt={name} loading="lazy" className={`${className} object-cover object-top`} />
  ) : (
    <div className={`${className} flex items-center justify-center font-display text-4xl font-extrabold`} style={{ background: accents[i % 4] }} aria-hidden="true">{initials}</div>
  );
}

function Content({ photos }: { photos: Photos }) {
  const { tr } = useLang();
  const contacts = [
    { label: tr(ui.call), value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { label: tr(ui.chat), value: site.whatsapp, href: waLink("Hello Stylish English Academy. I would like to know more about your programs and admission details.") },
    { label: tr(ui.emailUs), value: site.email, href: `mailto:${site.email}` },
    { label: tr(ui.insta), value: "@stylishenglishacademy", href: site.instagram },
    ...(site.youtube ? [{ label: "YouTube", value: tr(ui.youtube), href: site.youtube }] : []),
  ];

  return (
    <>
      <Header logo={photos.logo} />
      <main>
        <Hero />

        <section id="about" className="bg-sheet py-24">
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-6">
                <h2>{tr(ui.aboutTitle)}</h2>
                <p className="mt-4">{tr(ui.aboutText)}</p>
                <p className="font-display text-2xl font-semibold text-pencil">{tr(ui.philosophy)}</p>
              </div>
              <div className="col-lg-6">
                <div className="ruled rounded-xl py-6 pl-14 pr-5 shadow-xl">
                  <h3>{tr(ui.whyTitle)}</h3>
                  <ul className="m-0 list-none p-0">
                    {reasons.map((r, i) => (
                      <li key={r.en} className="flex items-start gap-3 leading-7">
                        <svg viewBox="0 0 24 24" className="mt-1 w-5 shrink-0" aria-hidden="true">
                          <motion.path d="M3 13l6 6L21 4" fill="none" stroke="#c61f1a" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.12, duration: 0.4 }} />
                        </svg>
                        {tr(r)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="programs" className="py-24">
          <div className="container">
            <h2 className="mb-10">{tr(ui.programsTitle)}</h2>
            <div className="row g-4">
              {programs.map((p, i) => (
                <div key={p.title.en} className="col-12 col-sm-6 col-lg-3">
                  <Tilt className="sheet h-full overflow-hidden">
                    <div
  className="flex h-50 items-center justify-center overflow-hidden"
  style={{ background: accents[i % 4] }}
>
  <Image
    src={p.icon}
    alt=""
    className=" rounded-xl object-cover shadow-sm"
  />
</div>

                    <div className="p-4">
                      <h3>{tr(p.title)}</h3>
                      <p className="m-0">{tr(p.text)}</p>
                    </div>
                  </Tilt>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Structure />

        <section id="leadership" className="bg-sheet py-24">
          <div className="container">
            <h2 className="mb-10">{tr(ui.leadershipTitle)}</h2>
            <div className="row g-4">
              {leaders.map((l, i) => (
                <div key={l.name} className="col-lg-6">
                  <Tilt className="h-full rounded-3xl bg-paper p-5 md:p-7">
                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                      <Image src={l.image[0]} alt={l.name} width={128} height={128} className="h-32 w-32 shrink-0 rounded-full border-4 border-white object-cover object-top shadow-lg" />
                      <div>
                        <h3 className="text-2xl!">{l.name}</h3>
                        <p className="m-0 font-semibold text-pencil">{tr(l.role)}</p>
                        <p className="m-0 text-sm">{tr(ui.qualification)}: {l.qualification}</p>
                        {l.experience && <p className="m-0 text-sm">{tr(ui.experience)}: {tr(l.experience)}</p>}
                      </div>
                    </div>
                    <p className="mt-4">{tr(l.bio)}</p>
                    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                      {l.skills.map((s) => <li key={s} className="rounded-full bg-white px-3 py-1 text-sm" lang="en">{s}</li>)}
                    </ul>
                  </Tilt>
                </div>
              ))}
            </div>
          </div>
        </section>

       

        <div className="bg-sheet"><Gallery photos={photos} /></div>
        <Social/>

        <section id="contact" className="py-24">
          <div className="container">
            <h2 className="mb-10 max-w-2xl">{tr(ui.contactTitle)}</h2>
            <div className="row g-5">
              <div className="col-lg-5">
                <ul className="m-0 list-none space-y-4 p-0">
                  {contacts.map((c) => (
                    <li key={c.href}>
                      <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="btn btn-white w-full flex-col items-start! gap-0! rounded-2xl!">
                        <span className="text-sm">{c.label}</span>
                        <span className="break-all text-lg">{c.value}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8">{tr(ui.location)}</h3>
                <address className="not-italic">Stylish English Academy<br />T.M.J. Nursery &amp; Primary School<br />(Therku Mohideen Jamath School)<br />Melapalayam, Tirunelveli, Tamil Nadu</address>
                <a className="underline" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=T.M.J.+Nursery+%26+Primary+School+Melapalayam+Tirunelveli">{tr(ui.directions)}</a>
                <h3 className="mt-8">{tr(ui.timings)}</h3>
                <p className="m-0">{tr(ui.shift1)}<br />{tr(ui.shift2)}</p>
              </div>
              <div className="col-lg-7"><Enquiry /></div>
            </div>
          </div>
        </section>
      </main>

     

<footer className="bg-ink pb-24 pt-14 text-white">
  <div className="container">
    {/* Banner Card matching your design */}
    <div className="mx-auto mb-12 flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl border-2 border-[#facc15] bg-[#0a1931] p-6 shadow-2xl md:flex-row md:rounded-full md:px-8 md:py-5">
      
      {/* Left: Circular Logo Emblem */}
      <div className="shrink-0">
        <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-[#facc15] bg-white shadow-lg md:h-28 md:w-28">
          <Image
            src={logo}
            alt="Stylish English Knowledge Hub Logo"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Center: Main Title, Tagline & Location */}
      <div className="flex-1 text-center">
        <div className="rounded-2xl bg-white px-5 py-3 text-[#0a1931] shadow-inner">
          <h3 className="m-0 font-display text-2xl font-extrabold tracking-tight text-[#0a1931] sm:text-3xl md:text-4xl">
            Stylish English
          </h3>
          <span className="mt-1 inline-block rounded-full bg-[#facc15] px-4 py-0.5 text-xs font-extrabold tracking-[0.2em] text-[#0a1931] sm:text-sm">
            KNOWLEDGE HUB
          </span>
          <p className="mt-1.5 mb-0 text-xs font-bold text-[#0a1931] sm:text-sm">
            Speak <span className="text-red-600">•</span> Learn{" "}
            <span className="text-amber-500">•</span> Improve{" "}
            <span className="text-blue-600">•</span> Lead
          </p>
        </div>

        <p className="mt-3 mb-0 flex items-center justify-center gap-1.5 text-xs font-medium text-white sm:text-sm">
          <span className="text-[#facc15]" aria-hidden="true">📍</span>
          <span>
            T.M.J. Nursery &amp; Primary School,{" "}
            <span className="font-bold text-[#facc15]">Melapalayam</span> | Tirunelveli
          </span>
        </p>
      </div>

      {/* Right: Enquiries Callout Pill */}
      <div className="w-full shrink-0 rounded-2xl border-2 border-[#facc15] bg-[#102547] px-6 py-4 text-center md:w-auto">
        <span className="inline-block rounded-full bg-[#facc15] px-4 py-0.5 text-xs font-extrabold text-[#0a1931]">
          For Enquiries:
        </span>
        <div className="mt-2 flex flex-col gap-1 font-display text-lg font-extrabold tracking-wide text-white">
          <a
            href="tel:+919566180862"
            className="transition hover:text-[#facc15]"
          >
            95661 80862
          </a>
          <div className="mx-auto h-px w-full bg-white/25" />
          <a
            href="tel:+919361574288"
            className="transition hover:text-[#facc15]"
          >
            93615 74288
          </a>
        </div>
      </div>
    </div>

    {/* Bottom Motto, Staff Link & Copyright */}
    <div className="text-center">
      <img
        src="/stickers/star.png"
        alt=""
        width={48}
        height={49}
        className="twinkle mx-auto h-auto w-12"
      />
      <p className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
        {tr(ui.motto)}
      </p>
      {site.staffLogin && (
        <p>
          <a href={site.staffLogin} className="underline">
            {tr(ui.staff)}
          </a>
        </p>
      )}
      <p className="m-0 text-sm text-white/75">
        © 2026 Stylish English Academy. All rights reserved.
        <br />
        Website by{" "}
        <a
          href={site.developer}
          className="underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          GENZUV
        </a>
      </p>
    </div>
  </div>
</footer>


      <motion.a
        href={waLink("Hello Stylish English Academy.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tr(ui.chat)}
        className="fixed bottom-4 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#1faa53] text-white shadow-xl"
        whileHover={{ scale: 1.12, rotate: -8 }}
        whileTap={{ scale: 0.92 }}
      >
        <Icon name="speech" className="w-8" />
      </motion.a>
    </>
  );
}

export default function Site({ photos }: { photos: Photos }) {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <Content photos={photos} />
      </LangProvider>
    </MotionConfig>
  );
}
