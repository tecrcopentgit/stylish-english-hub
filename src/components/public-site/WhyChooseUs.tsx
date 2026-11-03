'use client';

import { motion } from 'framer-motion';
import {
  Award,
  Lightbulb,
  Heart,
  Target,
  MessageSquare,
  Headphones,
  BookOpen,
  Sun,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';

const iconMap: Record<string, React.ElementType> = {
  Award,
  Lightbulb,
  Heart,
  Target,
  MessageSquare,
  Headphones,
  BookOpen,
  Sun,
  TrendingUp,
  Sparkles,
};

export default function WhyChooseUs() {
  const { language, t } = useLanguage();

  return (
    <section
      id="why-choose-us"
      className="relative isolate overflow-hidden bg-slate-950 py-24 sm:py-28 lg:py-32"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[140px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.10),transparent_55%)]" />
      </div>

      <div className="container relative mx-auto px-5 sm:px-8">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto mb-16 max-w-3xl text-center lg:mb-20"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-4 py-2">
            <Sparkles className="h-4 w-4 text-violet-300" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
              Why students choose us
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.whyChooseUs.heading}
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 via-violet-400 to-slate-300" />
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {academyData.features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Award;

            return (
              <motion.div
                key={`${feature.icon}-${index}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="relative flex h-full min-h-[190px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 text-center shadow-lg shadow-black/10 backdrop-blur-lg transition-all duration-300 hover:border-violet-400/50 hover:bg-slate-800/90 hover:shadow-xl hover:shadow-violet-950/30">
                  {/* Subtle hover gradient */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/[0.10] via-transparent to-purple-400/[0.08] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Top accent */}
                  <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Icon */}
                  <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/20 to-purple-500/10 transition-all duration-300 group-hover:scale-110 group-hover:border-violet-300/40 group-hover:from-violet-500/30 group-hover:to-purple-500/20">
                    <Icon className="h-6 w-6 text-violet-200 transition-colors duration-300 group-hover:text-white" />
                  </div>

                  {/* Feature title */}
                  <h3 className="relative text-sm font-semibold leading-6 text-slate-200 transition-colors duration-300 group-hover:text-white sm:text-base">
                    {feature[language]}
                  </h3>

                  {/* Bottom accent */}
                  <div className="relative mt-5 h-1 w-8 rounded-full bg-violet-400/30 transition-all duration-300 group-hover:w-14 group-hover:bg-violet-300/70" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}