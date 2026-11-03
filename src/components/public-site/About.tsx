'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  MessageCircle,
  Users,
  BookOpen,
  Mic,
  Star,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const features = [
  { key: 'academic', icon: GraduationCap },
  { key: 'spokenEnglish', icon: MessageCircle },
  { key: 'communication', icon: Users },
  { key: 'reading', icon: BookOpen },
  { key: 'publicSpeaking', icon: Mic },
  { key: 'confidence', icon: Star },
];

export default function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-slate-950 py-24 sm:py-28 lg:py-32"
    >
      {/* Purple / violet academic atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[140px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_55%)]" />
      </div>

      <div className="container relative mx-auto px-5 sm:px-8">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto mb-16 max-w-4xl text-center lg:mb-20"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-4 py-2">
            <GraduationCap className="h-4 w-4 text-violet-300" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
              {t.about.philosophyLabel}
            </span>
          </div>

          <h2 className="mb-7 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.about.heading}
          </h2>

          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-base leading-8 text-slate-300 sm:text-lg">
              {t.about.description}
            </p>

            <p className="text-base leading-8 text-slate-400 sm:text-lg">
              {t.about.descriptionLine2}
            </p>
          </div>
        </motion.div>

        {/* Learning philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mx-auto mb-20 max-w-3xl lg:mb-24"
        >
          <div className="group relative overflow-hidden rounded-3xl border border-violet-300/15 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/50 p-8 text-center shadow-2xl shadow-violet-950/20 backdrop-blur-xl sm:p-10">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/70 to-transparent" />

            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/15 blur-3xl transition-all duration-700 group-hover:bg-violet-500/25" />

            <div className="relative">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">
                {t.about.philosophyLabel}
              </p>

              <p className="text-2xl font-bold leading-relaxed text-white sm:text-3xl">
                {t.about.philosophy}
              </p>

              <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-purple-500 via-violet-400 to-slate-300" />
            </div>
          </div>
        </motion.div>

        {/* Feature heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <div className="mb-3 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-300" />
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-200">
              Learning areas
            </p>
          </div>

          <p className="text-sm text-slate-400">
            Building knowledge, communication, and confidence
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const featureKey = feature.key as keyof typeof t.about.features;

            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -7 }}
                className="group relative"
              >
                <div className="relative flex h-full min-h-[170px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 text-center shadow-lg shadow-black/10 backdrop-blur-lg transition-all duration-300 hover:border-violet-400/50 hover:bg-slate-800/90 hover:shadow-xl hover:shadow-violet-950/30 sm:min-h-[185px]">
                  {/* Soft hover gradient */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/[0.10] via-transparent to-purple-400/[0.08] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/20 to-purple-500/10 transition-all duration-300 group-hover:border-violet-300/40 group-hover:from-violet-500/30 group-hover:to-purple-500/20">
                    <Icon className="h-5 w-5 text-violet-200 transition-transform duration-300 group-hover:scale-110 group-hover:text-white" />
                  </div>

                  <h3 className="relative text-sm font-medium leading-6 text-slate-200 transition-colors duration-300 group-hover:text-white sm:text-base">
                    {t.about.features[featureKey]}
                  </h3>

                  <ArrowUpRight className="absolute right-3 top-3 h-4 w-4 text-slate-500 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300 group-hover:opacity-100" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}