'use client';

import { motion } from 'framer-motion';
import {
  Clock,
  MessageCircle,
  BookOpen,
  GraduationCap,
  Users,
  Mic,
  PenTool,
  Star,
  Sparkles,
  CalendarDays,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function LearningStructure() {
  const { t } = useLanguage();

  const weekdayIcons = [MessageCircle, BookOpen, GraduationCap];
  const weekendIcons = [Users, BookOpen, Mic, PenTool, Star, Users];

  return (
    <section
      id="learning-structure"
      className="relative isolate overflow-hidden bg-slate-950 py-24 sm:py-28 lg:py-32"
    >
      {/* Background effects */}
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
            <CalendarDays className="h-4 w-4 text-violet-300" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
              Learning journey
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.learningStructure.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            {t.learningStructure.description}
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 via-violet-400 to-slate-300" />
        </motion.div>

        {/* Schedule cards */}
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Monday to Thursday */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="group relative"
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/75 p-6 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-8">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent" />

              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl transition-all duration-700 group-hover:bg-violet-500/20" />

              <div className="relative mb-7 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-500/25 to-purple-500/10">
                  <Clock className="h-6 w-6 text-violet-200" />
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                    Weekday sessions
                  </p>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {t.learningStructure.weekdays.label}
                  </h3>
                </div>
              </div>

              <div className="relative space-y-4">
                {t.learningStructure.weekdays.sessions.map((session, index) => {
                  const Icon = weekdayIcons[index % weekdayIcons.length];

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.08,
                      }}
                      className="group/session flex items-start gap-4 rounded-2xl border border-slate-700/50 bg-slate-800/50 p-4 transition-all duration-300 hover:border-violet-400/40 hover:bg-slate-800"
                    >
                      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-violet-300/15 bg-violet-500/10 transition-colors duration-300 group-hover/session:bg-violet-500/20">
                        <Icon className="h-5 w-5 text-violet-300" />
                      </div>

                      <div className="min-w-0">
                        <p className="mb-1 text-sm font-semibold text-violet-300">
                          {session.time}
                        </p>
                        <p className="font-medium leading-6 text-slate-200">
                          {session.activity}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Friday and Saturday */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="group relative"
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-purple-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/40 p-6 shadow-xl shadow-purple-950/20 backdrop-blur-xl sm:p-8">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-300/60 to-transparent" />

              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl transition-all duration-700 group-hover:bg-purple-500/20" />

              <div className="relative mb-7 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-300/20 bg-gradient-to-br from-purple-500/25 to-violet-500/10">
                  <Star className="h-6 w-6 text-purple-200" />
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-purple-300">
                    Weekend activities
                  </p>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {t.learningStructure.weekends.label}
                  </h3>
                </div>
              </div>

              <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.learningStructure.weekends.activities.map(
                  (activity, index) => {
                    const Icon =
                      weekendIcons[index % weekendIcons.length];

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.35,
                          delay: index * 0.05,
                        }}
                        whileHover={{ y: -3 }}
                        className="flex min-h-[76px] items-center gap-3 rounded-xl border border-slate-700/50 bg-slate-800/50 p-4 transition-all duration-300 hover:border-purple-400/40 hover:bg-slate-800"
                      >
                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-purple-500/10">
                          <Icon className="h-4 w-4 text-purple-300" />
                        </div>

                        <span className="text-sm font-medium leading-5 text-slate-200">
                          {activity}
                        </span>
                      </motion.div>
                    );
                  }
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}