"use client";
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
                    <div className="flex h-28 items-center justify-center" style={{ background: accents[i % 4] }}>
                      <Icon name={p.icon} className="w-16" />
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

        <section id="teachers" className="py-24">
          <div className="container">
            <h2 className="mb-10">{tr(ui.teachersTitle)}</h2>
            <div className="row g-4">
              {teachers.map((m, i) => (
                <div key={m.name} className="col-12 col-sm-6 col-lg-3">
                  <Tilt className="sheet h-full overflow-hidden">
                    <Avatar src={photos[m.photo]} name={m.name} i={i + 1} className="h-56 w-full" />
                    <div className="p-4">
                      <h3>{m.name}</h3>
                      {m.qualification && <p className="m-0 text-sm">{tr(ui.qualification)}: {m.qualification}</p>}
                      {m.experience && <p className="m-0 text-sm">{tr(ui.experience)}: {tr(m.experience)}</p>}
                      <p className="my-3">{tr(m.bio)}</p>
                      <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                        {m.subjects.map((s) => <li key={s} className="rounded-full bg-paper px-3 py-0.5 text-sm" lang="en">{s}</li>)}
                      </ul>
                    </div>
                  </Tilt>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="bg-sheet"><Gallery photos={photos} /></div>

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

      <footer className="bg-ink pb-24 pt-14 text-center text-white">
        <div className="container">
          <img src="/stickers/star.png" alt="" width={48} height={49} className="twinkle mx-auto h-auto w-12" />
          <p className="mt-3 font-display text-3xl font-extrabold">{tr(ui.motto)}</p>
          {site.staffLogin && <p><a href={site.staffLogin} className="underline">{tr(ui.staff)}</a></p>}
          <p className="m-0 text-sm text-white/75">© 2026 Stylish English Academy. All rights reserved.<br />Website by <a href={site.developer} className="underline" target="_blank" rel="noopener noreferrer">GENZUV</a></p>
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
