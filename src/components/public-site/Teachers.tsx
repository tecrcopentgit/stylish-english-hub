'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  BookOpen,
  Sparkles,
  Award,
  Briefcase,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';
import Image from 'next/image';

export default function Teachers() {
  const { language, t } = useLanguage();
  const langKey = language as 'en' | 'ta';

  return (
    <section
      id="teachers"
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
            <GraduationCap className="h-4 w-4 text-violet-300" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
              Meet our educators
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.teachers.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Dedicated educators inspiring knowledge, communication, and confidence.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 via-violet-400 to-slate-300" />
        </motion.div>

        {/* Teacher cards */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch justify-center gap-8 md:grid-cols-2">
          {academyData.teachers.map((teacher, index) => {
            const teacherName =
              typeof teacher.name === 'string'
                ? teacher.name
                : teacher.name[langKey];

            return (
              <motion.div
                key={teacher.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -7 }}
                className="group relative"
              >
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/80 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-500 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-950/30">

                  {/* Top accent */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/70 to-transparent" />

                  {/* Card glow */}
                  <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/[0.08] blur-[90px] transition-opacity duration-500 group-hover:bg-violet-500/[0.16]" />

                  {/* Teacher image */}
                  <div className="relative flex flex-col items-center overflow-hidden px-6 pb-7 pt-9">
                    <div className="absolute inset-0 bg-gradient-to-b from-violet-500/[0.08] via-purple-500/[0.03] to-transparent" />

                    <div className="relative">
                      <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-violet-400/60 via-purple-500/30 to-slate-400/20 opacity-70 blur-md transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="relative h-40 w-40 overflow-hidden rounded-full border-[3px] border-violet-300/40 bg-slate-800 shadow-2xl shadow-violet-950/30 sm:h-48 sm:w-48">
                        <Image
                          src={teacher.image}
                          alt={teacherName || 'Academy Teacher'}
                          fill
                          sizes="(max-width: 640px) 160px, 192px"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>

                      {/* Decorative badge */}
                      <div className="absolute bottom-2 right-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-900 bg-gradient-to-br from-violet-500 to-purple-700 shadow-lg">
                        <Award className="h-5 w-5 text-white" />
                      </div>
                    </div>

                    <div className="relative mt-6 text-center">
                      <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-violet-200 sm:text-2xl">
                        {teacherName}
                      </h3>

                      <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-purple-500 to-violet-300 transition-all duration-300 group-hover:w-20" />
                    </div>
                  </div>

                  {/* Teacher information */}
                  <div className="relative flex flex-1 flex-col px-6 pb-7 sm:px-8">

                    {/* Qualification */}
                    {'qualification' in teacher && teacher.qualification && (
                      <div className="mb-4 flex items-start gap-3 rounded-xl border border-slate-700/60 bg-slate-800/50 p-4">
                        <GraduationCap className="mt-0.5 h-5 w-5 flex-shrink-0 text-violet-300" />

                        <div>
                          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-violet-300">
                            {t.teachers.qualification}
                          </p>
                          <p className="text-sm leading-6 text-slate-300">
                            {teacher.qualification}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Experience */}
                    {'experience' in teacher && teacher.experience && (
                      <div className="mb-5 flex items-center gap-2">
                        <Award className="h-4 w-4 flex-shrink-0 text-amber-300" />
                        <p className="text-sm font-semibold text-amber-200">
                          {teacher.experience[langKey]}
                        </p>
                      </div>
                    )}

                    {/* Specialisations */}
                    <div className="mb-5">
                      <div className="mb-3 flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-violet-300" />
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-200">
                          {t.teachers.specialisations}
                        </p>
                      </div>

                      <p className="text-sm leading-7 text-slate-400">
                        {teacher.specialisations[langKey]}
                      </p>
                    </div>

                    {/* Profile */}
                    <div className="mt-auto flex items-start gap-3 rounded-xl border border-violet-300/10 bg-violet-500/[0.06] p-4">
                      <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-violet-500/15">
                        <Sparkles className="h-4 w-4 text-violet-300" />
                      </div>

                      <p className="line-clamp-4 text-xs leading-6 text-slate-400">
                        {teacher.profile[langKey]}
                      </p>
                    </div>

                    {/* Bottom detail */}
                    <div className="mt-5 flex items-center justify-center gap-2 border-t border-slate-700/60 pt-5">
                      <Briefcase className="h-3.5 w-3.5 text-violet-400" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                        Excellence in teaching
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}