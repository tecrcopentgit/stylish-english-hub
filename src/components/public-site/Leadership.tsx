'use client';

import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  GraduationCap,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';
import Image from 'next/image';

export default function Leadership() {
  const { language, t } = useLanguage();
  const langKey = language as 'en' | 'ta';

  return (
    <section
      id="leadership"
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
              Our leadership
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.leadership.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Meet the experienced professionals guiding our learning community.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 via-violet-400 to-slate-300" />
        </motion.div>

        {/* Leadership profiles */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8">
          {academyData.leadership.map((leader, index) => {
            const hasSpecialisations = 'specialisations' in leader;

            const tags = hasSpecialisations
              ? leader.specialisations?.[langKey]
              : 'roles' in leader
                ? leader.roles?.[langKey]
                : [];

            return (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/80 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-500 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-950/30">

                  {/* Top accent */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/70 to-transparent" />

                  {/* Background glow */}
                  <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/[0.08] blur-[100px] transition-opacity duration-500 group-hover:bg-violet-500/[0.15]" />

                  <div className="relative flex flex-col items-center gap-8 p-6 sm:p-8 md:flex-row md:items-start lg:gap-10 lg:p-10">

                    {/* Profile image */}
                    <div className="relative flex-shrink-0">
                      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-violet-500/40 via-purple-500/20 to-slate-500/20 opacity-70 blur-sm transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="relative h-48 w-48 overflow-hidden rounded-2xl border-2 border-violet-300/30 bg-slate-800 shadow-2xl sm:h-56 sm:w-56">
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          sizes="(max-width: 640px) 192px, 224px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

                        {/* Experience badge */}
                        {leader.experiece_in_number && (
                          <div className="absolute bottom-3 right-3">
                            <div className="flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-slate-950/85 px-3 py-1.5 shadow-lg backdrop-blur-md">
                              <Award className="h-3.5 w-3.5 text-amber-300" />
                              <span className="text-xs font-bold text-amber-200">
                                {leader.experiece_in_number}+ Yrs
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Profile content */}
                    <div className="min-w-0 flex-1 text-center md:text-left">

                      {/* Name */}
                      <div className="mb-5">
                        <div className="mb-2 flex items-center justify-center gap-2 md:justify-start">
                          <ShieldCheck className="h-4 w-4 text-violet-300" />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-300">
                            Academic leadership
                          </span>
                        </div>

                        <h3 className="mb-2 text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-violet-200 sm:text-3xl">
                          {leader.name}
                        </h3>

                        <p className="text-base font-semibold text-violet-300">
                          {leader.title[langKey]}
                        </p>

                        <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                          {leader.designation[langKey]}
                        </p>
                      </div>

                      {/* Qualifications */}
                      <div className="mb-5 space-y-3 rounded-2xl border border-slate-700/60 bg-slate-800/50 p-4">
                        <div className="flex flex-col gap-1 text-sm sm:flex-row sm:gap-2">
                          <span className="flex-shrink-0 font-semibold text-slate-200">
                            {t.leadership.qualifications}:
                          </span>
                          <span className="leading-relaxed text-slate-400">
                            {leader.qualifications}
                          </span>
                        </div>

                        {'experience' in leader && leader.experience && (
                          <div className="flex flex-col gap-1 text-sm sm:flex-row sm:gap-2">
                            <span className="flex-shrink-0 font-semibold text-slate-200">
                              {t.leadership.experience}:
                            </span>
                            <span className="font-medium leading-relaxed text-violet-300">
                              {leader.experience[langKey]}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Bio */}
                      <p className="mb-6 text-sm leading-7 text-slate-400">
                        {leader.profile[langKey]}
                      </p>

                      {/* Specialisations / Roles */}
                      {tags && tags.length > 0 && (
                        <div className="border-t border-slate-700/70 pt-5">
                          <div className="mb-4 flex items-center justify-center gap-2 md:justify-start">
                            <Briefcase className="h-4 w-4 text-violet-300" />
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                              {hasSpecialisations
                                ? t.leadership.specialisations
                                : t.leadership.keyRoles}
                            </p>
                          </div>

                          <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                            {tags.map((item: string, idx: number) => (
                              <span
                                key={idx}
                                className="rounded-full border border-violet-300/15 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200 transition-all duration-300 hover:border-violet-300/40 hover:bg-violet-500/20"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Decorative bottom element */}
                      <div className="mt-6 flex items-center justify-center gap-2 md:justify-start">
                        <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                          Excellence in education
                        </span>
                      </div>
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