
'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  MessageCircle,
  Phone,
  Trophy,
} from 'lucide-react';

import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';

import Image from 'next/image';
import whatsapp_logo from '../../assets/logo/whatsapp.png';

export default function Hero() {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);

    if (!element) return;

    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: elementPosition - 85,
      behavior: 'smooth',
    });
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#08091A] text-white py-16"
    >
      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#17102F] via-[#090A1B] to-[#060711]" />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 40, -20, 0],
                  y: [0, -20, 30, 0],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-purple-600/20 blur-[130px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -30, 20, 0],
                  y: [0, 30, -20, 0],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-40 right-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]"
        />

        <div
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
            backgroundSize: '55px 55px',
            maskImage:
              'linear-gradient(to bottom, black, transparent 90%)',
          }}
        />

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08091A] to-transparent" />
      </div>

      {/* ================= HERO CONTENT ================= */}

      <div className="container mx-auto flex min-h-[100svh] items-center px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-12 lg:pb-16 lg:pt-32">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 xl:gap-14">

          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.12,
                },
              },
            }}
            className="relative z-10 mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left"
          >
            {/* Small decorative label - no navbar or logo */}

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mb-6 flex justify-center lg:justify-start"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2">
                <Sparkles className="h-4 w-4 text-cyan-300" />

                <span className="text-xs font-semibold tracking-wide text-cyan-200">
                  Your Journey to English Excellence
                </span>
              </div>
            </motion.div>

            {/* Heading */}

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="text-[2.65rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-[3.6rem] xl:text-[4.3rem]"
            >
              <span className="block text-white">
               LEARN SPEAK ACHIEVE
              </span>

              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                with
              </span>

              <span className="mt-2 block text-white">
                STYLISH ENGLISH ACADEMY
              </span>
            </motion.h1>

            {/* Description */}

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg"
            >
              {t.hero.description}
            </motion.p>

            {/* CTA buttons */}

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <button
                onClick={() => scrollToSection('#programs')}
                className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 text-sm font-bold text-[#08091A] shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-400/40 sm:w-auto"
              >
                <span className="relative z-10">
                  {t.hero.explorePrograms}
                </span>

                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

                <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
              </button>

              <button
                onClick={() => scrollToSection('#contact')}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08] sm:w-auto"
              >
                {t.hero.contactUs}

                <ArrowRight className="h-4 w-4 text-gray-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
              </button>
            </motion.div>

            {/* Trust message */}

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm text-gray-400 lg:justify-start"
            >
              <div className="flex -space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111124] bg-purple-500">
                  <GraduationCap className="h-4 w-4 text-white" />
                </div>

                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111124] bg-cyan-500">
                  <BookOpen className="h-4 w-4 text-white" />
                </div>

                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111124] bg-blue-500">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
              </div>

              <span>{t.hero.trustMessage}</span>
            </motion.div>
          </motion.div>

          {/* ================= RIGHT VISUAL ================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 35,
              scale: shouldReduceMotion ? 1 : 0.94,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: 'easeOut',
            }}
            className="relative mx-auto w-full max-w-[460px] lg:ml-auto"
          >
            {/* Background glow */}

            <div className="absolute inset-12 rounded-full bg-purple-500/20 blur-[90px]" />

            {/* Main card */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [0, -8, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-5"
            >
              {/* Card header */}

              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/20">
                    <GraduationCap className="h-5 w-5 text-[#08091A]" />
                  </div>

                  <div>
                    <h2 className="text-sm font-bold text-white">
                      Your Learning Journey
                    </h2>

                    <p className="mt-1 text-[11px] text-gray-500">
                      Build skills. Build confidence.
                    </p>
                  </div>
                </div>

                <Sparkles className="h-5 w-5 text-cyan-300" />
              </div>

              {/* Learning illustration */}

              <div className="relative my-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#191935] via-[#12152B] to-[#0C1020] px-5 py-6 sm:px-6 sm:py-7">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

                <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-purple-500/15 blur-3xl" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                      English Excellence
                    </span>

                    <Sparkles className="h-4 w-4 text-purple-300" />
                  </div>

                  <div className="my-6 text-center">
                    <motion.div
                      animate={
                        shouldReduceMotion
                          ? {}
                          : {
                              scale: [1, 1.04, 1],
                              rotate: [0, 2, 0],
                            }
                      }
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-[1.8rem] border border-white/10 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 shadow-2xl shadow-purple-500/10"
                    >
                      <BookOpen className="h-12 w-12 text-cyan-300" />
                    </motion.div>

                    <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      Speak. Learn.
                      <span className="mt-1 block bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                        Achieve.
                      </span>
                    </h3>

                    <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-gray-400 sm:text-sm">
                      Transform your communication skills and unlock new opportunities.
                    </p>
                  </div>

                  {/* Learning qualities */}

                  <div className="grid grid-cols-3 gap-2">
                    {['Fluency', 'Grammar', 'Confidence'].map(
                      (item) => (
                        <div
                          key={item}
                          className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-2 py-3 text-center"
                        >
                          <CheckCircle2 className="mx-auto mb-2 h-4 w-4 text-cyan-400" />

                          <span className="text-[10px] font-medium text-gray-300 sm:text-xs">
                            {item}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Card footer */}

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10">
                    <Trophy className="h-5 w-5 text-amber-400" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-white sm:text-sm">
                      Your next chapter
                    </p>

                    <p className="mt-1 text-[11px] text-gray-500">
                      Starts with one step.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => scrollToSection('#programs')}
                  aria-label="Explore learning programs"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-cyan-300 transition-all duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>

            {/* Floating learning card */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [0, 8, 0],
                    }
              }
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -left-5 top-16 hidden rounded-2xl border border-white/10 bg-[#15152B]/90 p-3 shadow-2xl backdrop-blur-xl sm:block md:-left-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-400/10">
                  <Sparkles className="h-4 w-4 text-purple-300" />
                </div>

                <div>
                  <p className="text-[11px] font-bold text-white">
                    Keep Learning
                  </p>

                  <p className="mt-1 text-[10px] text-gray-400">
                    Grow every day
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating communication card */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [0, -8, 0],
                    }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -right-3 bottom-20 hidden rounded-2xl border border-white/10 bg-[#15152B]/90 p-3 shadow-2xl backdrop-blur-xl sm:block md:-right-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10">
                  <MessageCircle className="h-4 w-4 text-cyan-300" />
                </div>

                <div>
                  <p className="text-[11px] font-bold text-white">
                    Speak Confidently
                  </p>

                  <p className="mt-1 text-[10px] text-gray-400">
                    Your voice matters
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ================= SCROLL INDICATOR ================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gray-500">
          Scroll to explore
        </span>

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  y: [0, 6, 0],
                }
          }
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="flex h-7 w-5 justify-center rounded-full border border-white/20 pt-1.5"
        >
          <div className="h-1.5 w-1 rounded-full bg-cyan-400" />
        </motion.div>
      </motion.div>

      {/* ================= QUICK CONTACT ================= */}

      <motion.div
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 1 }}
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
      >
        <a
          href={academyData.contact.phoneLink}
          aria-label="Call us"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white shadow-xl backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#08091A]"
        >
          <Phone className="h-4 w-4" />
        </a>

        <a
          href={academyData.contact.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-green-500 shadow-xl shadow-green-500/20 transition-all duration-300 hover:scale-110 hover:bg-green-400"
        >
          <Image
            src={whatsapp_logo}
            alt="WhatsApp"
            width={25}
            height={25}
            className="rounded-full"
          />
        </a>
      </motion.div>
    </section>
  );
}
