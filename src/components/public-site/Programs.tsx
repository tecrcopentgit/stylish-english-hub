'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  MessageCircle,
  Users,
  BookOpen,
  Book,
  Mic,
  PenTool,
  Star,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';

const iconMap: Record<string, React.ElementType> = {
  GraduationCap,
  MessageCircle,
  Users,
  BookOpen,
  Book,
  Mic,
  PenTool,
  Star,
};

const gradients = [
  'from-violet-500/20 to-purple-500/5',
  'from-purple-500/20 to-fuchsia-500/5',
  'from-indigo-500/20 to-violet-500/5',
  'from-slate-400/20 to-violet-500/5',
];

export default function Programs() {
  const { language, t } = useLanguage();

  return (
    <section
      id="programs"
      className="relative isolate overflow-hidden bg-slate-950 py-24 sm:py-28 lg:py-32"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[140px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_55%)]" />
      </div>

      <div className="container relative mx-auto px-5 sm:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto mb-16 max-w-3xl text-center lg:mb-20"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-4 py-2">
            <GraduationCap className="h-4 w-4 text-violet-300" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
              Our educational programs
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.programs.heading}
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 via-violet-400 to-slate-300" />
        </motion.div>

        {/* Program cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {academyData.programs.map((program, index) => {
            const Icon = iconMap[program.icon] || BookOpen;

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.09,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -9 }}
                className="group relative"
              >
                <div className="relative flex h-full min-h-[290px] flex-col overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/75 p-7 shadow-xl shadow-black/10 backdrop-blur-xl transition-all duration-500 hover:border-violet-400/50 hover:shadow-2xl hover:shadow-violet-950/30">

                  {/* Top accent */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Card glow */}
                  <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${gradients[index % gradients.length]} opacity-50 blur-3xl transition-all duration-500 group-hover:opacity-100`} />

                  {/* Icon */}
                  <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/25 to-purple-500/10 shadow-lg shadow-violet-950/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:border-violet-300/40">
                    <Icon className="h-8 w-8 text-violet-200 transition-colors duration-300 group-hover:text-white" />
                  </div>

                  {/* Program content */}
                  <div className="relative flex flex-1 flex-col">
                    <h3 className="mb-4 text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-violet-200">
                      {program.title[language]}
                    </h3>

                    <p className="text-sm leading-7 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                      {program.description[language]}
                    </p>
                  </div>

                  {/* Bottom detail */}
                  <div className="relative mt-7 flex items-center justify-between border-t border-slate-700/60 pt-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 transition-colors group-hover:text-violet-300">
                      Program {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-800 transition-all duration-300 group-hover:border-violet-400/40 group-hover:bg-violet-500/20">
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-200" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom decorative message */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex items-center justify-center gap-3 text-center"
        >
          <Sparkles className="h-4 w-4 flex-shrink-0 text-violet-400" />
          <p className="text-sm font-medium text-slate-400">
            Learn. Communicate. Grow with confidence.
          </p>
          <Sparkles className="h-4 w-4 flex-shrink-0 text-violet-400" />
        </motion.div>
      </div>
    </section>
  );
}