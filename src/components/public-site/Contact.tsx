
'use client';

import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  CameraIcon,
  ArrowUpRight,
  Sparkles,
  Navigation,
} from 'lucide-react';

import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';

export default function Contact() {
  const { language, t } = useLanguage();

  const contactMethods = [
    {
      icon: Phone,
      label: t.contact.callNow,
      value: academyData.contact.phone,
      href: academyData.contact.phoneLink,
      color: 'from-blue-500 to-cyan-500',
      glow: 'group-hover:shadow-blue-500/20',
      external: false,
    },
    {
      icon: MessageCircle,
      label: t.contact.chatWhatsApp,
      value: academyData.contact.whatsapp,
      href: academyData.contact.whatsappLink,
      color: 'from-green-500 to-emerald-400',
      glow: 'group-hover:shadow-green-500/20',
      external: true,
    },
    {
      icon: Mail,
      label: t.contact.sendEmail,
      value: academyData.contact.email,
      href: academyData.contact.emailLink,
      color: 'from-rose-500 to-pink-500',
      glow: 'group-hover:shadow-rose-500/20',
      external: false,
    },
  ];

  const contactLinks = [
    ...contactMethods,
    {
      icon: CameraIcon,
      label: t.contact.followInstagram,
      value: academyData.contact.instagram,
      href: academyData.contact.instagramLink,
      color: 'from-purple-500 via-pink-500 to-orange-400',
      glow: 'group-hover:shadow-pink-500/20',
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0b1020] py-24 sm:py-28"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.10),transparent_45%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300">
            <Sparkles className="h-4 w-4" />
            <span>
              {language === 'ta'
                ? 'உங்களுடன் இணைய விரும்புகிறோம்'
                : 'We would love to hear from you'}
            </span>
          </div>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.contact.heading}
            <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
              {language === 'ta' ? 'தொடர்பு கொள்ளுங்கள்' : 'Let’s Connect'}
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            {t.contact.description}
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 to-purple-400" />
        </motion.div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:gap-10">

          {/* LEFT: Contact methods */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <div className="mb-7">
              <h3 className="text-xl font-bold text-white">
                {language === 'ta' ? 'தொடர்பு வழிகள்' : 'Get in Touch'}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {language === 'ta'
                  ? 'உங்களுக்கு ஏற்ற வழியில் எங்களைத் தொடர்பு கொள்ளுங்கள்.'
                  : 'Choose your preferred way to connect with our academy.'}
              </p>
            </div>

            {contactLinks.map((method, index) => {
              const Icon = method.icon;

              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.external ? '_blank' : undefined}
                  rel={method.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.07] hover:shadow-xl ${method.glow}`}
                >
                  <div
                    className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${method.color} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-white transition-colors group-hover:text-violet-300">
                      {method.label}
                    </p>
                    <p className="mt-1 break-all text-sm text-slate-400">
                      {method.value}
                    </p>
                  </div>

                  <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-400" />
                </motion.a>
              );
            })}

            {/* Contact encouragement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative mt-8 overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/15 to-indigo-500/5 p-6"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/10 blur-2xl" />

              <div className="relative">
                <Sparkles className="mb-3 h-6 w-6 text-violet-400" />

                <h4 className="text-lg font-bold text-white">
                  {language === 'ta'
                    ? 'உங்கள் கற்றல் பயணம் இங்கே தொடங்குகிறது!'
                    : 'Your Learning Journey Starts Here!'}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {language === 'ta'
                    ? 'எங்கள் அகாடமியைப் பற்றி மேலும் அறிய இன்றே தொடர்பு கொள்ளுங்கள்.'
                    : 'Reach out to us and discover how we can help you build confidence and communication skills.'}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Address and timings */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >

            {/* Address card */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-500 hover:border-violet-400/30 hover:bg-white/[0.06] sm:p-8">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl transition-all duration-500 group-hover:bg-violet-500/20" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 shadow-lg shadow-violet-500/20">
                    <MapPin className="h-7 w-7 text-white" />
                  </div>

                  <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-300">
                    {language === 'ta' ? 'எங்கள் முகவரி' : 'Our Location'}
                  </span>
                </div>

                <h3 className="mb-5 text-xl font-bold text-white">
                  {t.contact.address}
                </h3>

                <div className="space-y-3 text-sm leading-7 text-slate-400 sm:text-base">
                  <p className="font-semibold text-white">
                    {academyData.name}
                  </p>

                  <p>{academyData.address.venue}</p>

                  <p className="text-sm text-slate-500">
                    ({academyData.address.fullSchoolName})
                  </p>

                  <div className="flex items-start gap-2 border-t border-white/10 pt-4">
                    <Navigation className="mt-1 h-4 w-4 flex-shrink-0 text-violet-400" />
                    <p>{academyData.address.location[language]}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Timings card */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-500 hover:border-violet-400/30 hover:bg-white/[0.06] sm:p-8">
              <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-orange-500/20">
                    <Clock className="h-7 w-7 text-white" />
                  </div>

                  <span className="rounded-full border border-amber-400/20 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300">
                    {language === 'ta' ? 'வகுப்பு நேரம்' : 'Class Schedule'}
                  </span>
                </div>

                <h3 className="mb-3 text-xl font-bold text-white">
                  {t.contact.classTimings}
                </h3>

                <p className="mb-6 text-sm font-semibold text-violet-300">
                  {academyData.schedule.workingDays[language]}
                </p>

                <div className="space-y-3">
                  {academyData.schedule.shifts.map((shift, index) => (
                    <motion.div
                      key={shift.id}
                      initial={{ opacity: 0, x: 15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.04] p-4 transition-all duration-300 hover:border-violet-400/20 hover:bg-violet-500/[0.06]"
                    >
                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-violet-500/15">
                        <Clock className="h-4 w-4 text-violet-400" />
                      </div>

                      <span className="text-sm font-medium text-slate-200">
                        {shift.label[language]}
                      </span>

                      <div className="ml-auto h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

          </motion.div>
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-slate-500">
            {language === 'ta'
              ? 'உங்கள் எதிர்காலத்தை நம்பிக்கையுடன் உருவாக்குவோம்.'
              : 'Let’s build your future with confidence.'}
          </p>
        </motion.div>

      </div>
    </section>
  );
}
