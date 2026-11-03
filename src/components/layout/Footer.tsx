
'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  GraduationCap,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Camera,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Heart,
} from 'lucide-react';
import { motion } from 'framer-motion';

import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';

import logo from '../../assets/stylish_english_hub.jpeg';
import genz_uv_f_l from '../../assets/logo/genuv-footer-logo.png';

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

export default function Footer() {
  const { language, t } = useLanguage();

  const quickLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#programs', label: t.nav.programs },
    { href: '#teachers', label: t.nav.teachers },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  const programs = academyData.programs.slice(0, 6).map((p) => ({
    label: p.title[language],
  }));

  return (
    <footer className="relative isolate overflow-hidden bg-[#080d1b] text-white">

      {/* ================= BACKGROUND EFFECTS ================= */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-purple-600/15 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/[0.07] blur-[120px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.035)_1px,transparent_0)] bg-[size:34px_34px] opacity-40" />
      </div>

      {/* ================= TOP CTA ================= */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative overflow-hidden rounded-3xl border border-purple-400/20 bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-violet-500/10 p-7 text-center sm:p-10"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-purple-500/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-indigo-500/15 blur-[90px]" />

          <div className="relative">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-purple-300">
              <GraduationCap size={30} />
            </div>

            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Stylish English Academy
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              {language === 'en'
                ? 'Build your confidence, improve your communication, and take your English skills to the next level.'
                : 'உங்கள் தன்னம்பிக்கையை வளர்த்து, தொடர்புத் திறனை மேம்படுத்தி, ஆங்கில அறிவை அடுத்த நிலைக்கு எடுத்துச் செல்லுங்கள்.'}
            </p>

            <a
              href={academyData.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:-translate-y-1 hover:shadow-purple-500/30"
            >
              <MessageCircle size={17} />
              {language === 'en' ? 'Connect With Us' : 'எங்களை தொடர்பு கொள்ளுங்கள்'}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* ================= MAIN FOOTER CONTENT ================= */}
        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* ================= ACADEMY INFO ================= */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-purple-400/30 bg-white/10 p-1 shadow-lg shadow-purple-900/20">
                <Image
                  src={logo}
                  alt="Stylish English Academy logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <h3 className="text-base font-extrabold leading-tight text-white sm:text-lg">
                  {academyData.name}
                </h3>
                <p className="mt-1 text-xs leading-5 text-purple-300">
                  {academyData.tagline[language]}
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-slate-400">
              {language === 'en'
                ? 'Empowering students through academic excellence, English fluency, communication skills, and confidence-building activities.'
                : 'பாட முன்னேற்றம், ஆங்கிலப் பேச்சுத் திறன், தொடர்புத் திறன் மற்றும் தன்னம்பிக்கை வளர்க்கும் செயல்பாடுகள் மூலம் மாணவர்களை மேம்படுத்துகிறோம்.'}
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-slate-500">
              <Sparkles size={14} className="text-purple-400" />
              Learn. Communicate. Grow.
            </div>
          </motion.div>

          {/* ================= QUICK LINKS ================= */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            <div className="mb-6 flex items-center gap-2">
              <div className="h-7 w-1 rounded-full bg-gradient-to-b from-purple-400 to-indigo-500" />
              <h4 className="text-base font-bold text-white">
                {t.footer.quickLinks}
              </h4>
            </div>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex w-fit items-center gap-2 text-sm text-slate-400 transition duration-300 hover:translate-x-1 hover:text-purple-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-purple-500/50 transition group-hover:bg-purple-300" />
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}

              <li className="pt-2">
                <Link
                  href="/staff-login"
                  className="group flex w-fit items-center gap-2 rounded-lg border border-purple-400/15 bg-purple-500/[0.07] px-3 py-2 text-sm text-purple-300 transition hover:border-purple-400/30 hover:bg-purple-500/15 hover:text-white"
                >
                  <GraduationCap size={15} />
                  {t.nav.staffLogin}
                  <ArrowUpRight size={12} />
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* ================= PROGRAMS ================= */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.2 }}
          >
            <div className="mb-6 flex items-center gap-2">
              <div className="h-7 w-1 rounded-full bg-gradient-to-b from-purple-400 to-indigo-500" />
              <h4 className="text-base font-bold text-white">
                {t.footer.ourPrograms}
              </h4>
            </div>

            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-slate-400 transition duration-300 hover:translate-x-1 hover:text-purple-300"
                >
                  <BookOpen
                    size={14}
                    className="mt-0.5 shrink-0 text-purple-400/70"
                  />
                  <span>{program.label}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ================= CONTACT INFO ================= */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <div className="mb-6 flex items-center gap-2">
              <div className="h-7 w-1 rounded-full bg-gradient-to-b from-purple-400 to-indigo-500" />
              <h4 className="text-base font-bold text-white">
                {t.footer.contactInfo}
              </h4>
            </div>

            <ul className="space-y-4">

              {/* Address */}
              <li className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-400/15 bg-purple-500/10 text-purple-300">
                  <MapPin size={17} />
                </div>
                <div className="min-w-0 pt-1">
                  <p className="text-sm leading-6 text-slate-300">
                    {academyData.address.venue}
                    <br />
                    {academyData.address.location[language]}
                  </p>
                </div>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/15 bg-indigo-500/10 text-indigo-300">
                  <Phone size={16} />
                </div>
                <a
                  href={academyData.contact.phoneLink}
                  className="break-all text-sm text-slate-400 transition hover:text-white"
                >
                  {academyData.contact.phone}
                </a>
              </li>

              {/* WhatsApp */}
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-green-400/15 bg-green-500/10 text-green-400">
                  <MessageCircle size={16} />
                </div>
                <a
                  href={academyData.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-sm text-slate-400 transition hover:text-green-300"
                >
                  {academyData.contact.whatsapp}
                </a>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                  <Mail size={16} />
                </div>
                <a
                  href={academyData.contact.emailLink}
                  className="break-all text-sm text-slate-400 transition hover:text-blue-300"
                >
                  {academyData.contact.email}
                </a>
              </li>

              {/* Instagram */}
              <li className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-pink-400/15 bg-pink-500/10 text-pink-300">
                  <Camera size={16} />
                </div>
                <a
                  href={academyData.contact.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-sm text-slate-400 transition hover:text-pink-300"
                >
                  {academyData.contact.instagram}
                </a>
              </li>

            </ul>

            {/* Working Hours */}
            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4">
              <div className="mb-3 flex items-center gap-2 text-purple-300">
                <Clock size={17} />
                <h5 className="text-sm font-semibold">
                  {language === 'en' ? 'Working Hours' : 'வேலை நேரம்'}
                </h5>
              </div>

              <p className="mb-2 text-sm font-medium text-white">
                {academyData.schedule.workingDays[language]}
              </p>

              <div className="space-y-1">
                {academyData.schedule.shifts.map((shift) => (
                  <p
                    key={shift.id}
                    className="text-xs leading-5 text-slate-400"
                  >
                    {shift.time}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= DEVELOPER CREDIT ================= */}
        <div className="border-t border-white/[0.08] py-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

            <div className="flex flex-col items-center gap-2 md:items-start">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                Developed With Creativity By
              </p>

              <a
                href="https://genzuv.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GENZUV website"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 transition duration-300 hover:border-green-400/30 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-green-900/10"
              >
                <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-green-400/70 bg-black p-0.5 transition duration-500 group-hover:rotate-6 group-hover:scale-105">
                  <Image
                    src={genz_uv_f_l}
                    alt="GENZUV logo"
                    fill
                    sizes="44px"
                    className="rounded-full object-cover"
                  />
                </div>

                <div className="flex items-center text-2xl font-extrabold tracking-tight text-white">
                  <span>GEN</span>
                  <span className="text-green-400 transition duration-300 group-hover:rotate-12">
                    Z
                  </span>
                  <span>UV</span>
                </div>

                <ArrowUpRight
                  size={16}
                  className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-green-400"
                />
              </a>
            </div>

            <div className="flex flex-col items-center gap-2 text-center md:items-end md:text-right">
              <p className="text-sm text-slate-400">
                {t.footer.copyright}
              </p>

              <p className="text-sm font-semibold text-transparent bg-gradient-to-r from-purple-300 to-indigo-300 bg-clip-text">
                {t.footer.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM LINE ================= */}
        <div className="flex flex-col items-center justify-center gap-2 border-t border-white/[0.06] py-5 text-center">
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            Made for learners
            <Heart size={12} className="fill-purple-400 text-purple-400" />
            Built for confidence
          </p>

          <p className="text-[10px] tracking-wider text-slate-600">
            STYLISH ENGLISH ACADEMY
          </p>
        </div>

      </div>
    </footer>
  );
}
