
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { motion, AnimatePresence } from 'framer-motion';

import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';

import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitch, {
  LanguageSwitchLight,
} from '@/components/ui/LanguageSwitch';

import { academyData } from '@/data/academyData';

import stylish_english_academy_logo from '../../assets/stylish_english_hub.jpeg';

export default function Navbar() {
  const { t } = useLanguage();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#programs', label: t.nav.programs },
    {
      href: '#learning-structure',
      label: t.nav.learningStructure,
    },
    { href: '#leadership', label: t.nav.leadership },
    { href: '#teachers', label: t.nav.teachers },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  // ================= SCROLL EFFECT =================

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const scrollPosition = window.scrollY + 150;

      let currentSection = '#home';

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

          if (scrollPosition >= sectionTop) {
            currentSection = link.href;
          }
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // ================= NAVIGATION =================

  const scrollToSection = (href: string) => {
    setActiveSection(href);
    setIsMobileMenuOpen(false);

    const element = document.querySelector(href);

    if (element) {
      const offset = 85;

      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollToSection(href);
  };

  // ================= NAVBAR =================

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'border-b border-white/[0.08] bg-[#09091B]/85 shadow-2xl shadow-black/20 backdrop-blur-2xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          className="container mx-auto px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <div className="flex h-[76px] items-center justify-between gap-4 lg:h-[84px]">
            {/* ================= LOGO ================= */}

            <Link
              href="/"
              className="group flex shrink-0 items-center gap-3"
              aria-label="Stylish English Knowledge Hub home"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <motion.div
                whileHover={{ rotate: 5, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 p-1 shadow-lg shadow-cyan-500/10 sm:h-14 sm:w-14"
              >
                <Image
                  src={stylish_english_academy_logo}
                  alt="Stylish English Knowledge Hub"
                  fill
                  sizes="56px"
                  className="rounded-xl object-cover p-1"
                  priority
                />

                <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#09091B] bg-cyan-400">
                  <GraduationCap className="h-3 w-3 text-[#09091B]" />
                </div>
              </motion.div>

              <div className="hidden sm:block">
                <p className="text-sm font-extrabold leading-tight tracking-wide text-white transition-colors group-hover:text-cyan-300 lg:text-base">
                  {academyData.name}
                </p>

                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.25em] text-gray-400">
                  Learn · Speak · Achieve
                </p>
              </div>
            </Link>

            {/* ================= DESKTOP NAVIGATION ================= */}

            <div className="hidden items-center gap-1 lg:flex xl:gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) =>
                      handleNavigation(e, link.href)
                    }
                    className={`group relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[12px] font-medium transition-all duration-300 xl:px-3 xl:text-[13px] ${
                      isActive
                        ? 'text-cyan-300'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {link.label}

                    {/* Active indicator */}

                    <span
                      className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ${
                        isActive
                          ? 'w-5/6 opacity-100'
                          : 'w-0 opacity-0 group-hover:w-5/6 group-hover:opacity-100'
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            {/* ================= RIGHT SECTION ================= */}

            <div className="flex shrink-0 items-center gap-3 sm:gap-4">
              {/* Language */}

              <div className="hidden md:block">
                {isScrolled ? (
                  <LanguageSwitchLight />
                ) : (
                  <LanguageSwitch />
                )}
              </div>

              {/* Enquire button */}

              <a
                href="#enquiry"
                onClick={(e) =>
                  handleNavigation(e, '#enquiry')
                }
                className="group hidden items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-bold text-[#08091A] shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-400/30 sm:inline-flex lg:px-5 lg:text-sm"
              >
                {t.nav.enquireNow}

                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Mobile menu button */}

              <button
                type="button"
                onClick={() =>
                  setIsMobileMenuOpen(!isMobileMenuOpen)
                }
                aria-label={
                  isMobileMenuOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
                }
                aria-expanded={isMobileMenuOpen}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.1] lg:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={22} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={22} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* ================= MOBILE MENU ================= */}

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Background overlay */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Mobile drawer */}

            <motion.div
              initial={{
                opacity: 0,
                y: -15,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -15,
                scale: 0.98,
              }}
              transition={{
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-x-3 top-[84px] z-50 max-h-[calc(100dvh-100px)] overflow-y-auto rounded-2xl border border-white/10 bg-[#101024]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-2xl lg:hidden sm:inset-x-6"
            >
              {/* Drawer header */}

              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] px-2 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                    Navigation
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Explore our academy
                  </p>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10">
                  <GraduationCap className="h-5 w-5 text-cyan-300" />
                </div>
              </div>

              {/* Navigation links */}

              <div className="flex flex-col gap-1">
                {navLinks.map((link, index) => {
                  const isActive =
                    activeSection === link.href;

                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{
                        opacity: 0,
                        x: -12,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: index * 0.04,
                        duration: 0.25,
                      }}
                      onClick={(e) =>
                        handleNavigation(e, link.href)
                      }
                      className={`group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? 'border border-cyan-400/10 bg-cyan-400/[0.08] text-cyan-300'
                          : 'border border-transparent text-gray-300 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>

                      <ChevronDown
                        className={`h-4 w-4 -rotate-90 transition-all duration-300 ${
                          isActive
                            ? 'translate-x-0 text-cyan-300'
                            : '-translate-x-1 text-gray-600 group-hover:translate-x-0 group-hover:text-white'
                        }`}
                      />
                    </motion.a>
                  );
                })}
              </div>

              {/* Language */}

              <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                <span className="text-sm font-medium text-gray-300">
                  Language
                </span>

                <LanguageSwitchLight />
              </div>

              {/* Enquire CTA */}

              <a
                href="#enquiry"
                onClick={(e) =>
                  handleNavigation(e, '#enquiry')
                }
                className="group mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3.5 text-sm font-bold text-[#08091A] shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:shadow-cyan-400/30"
              >
                {t.nav.enquireNow}

                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              {/* Staff login */}

              <Link
                href="/staff-login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 flex items-center justify-center rounded-xl px-4 py-3 text-xs font-medium text-gray-500 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                {t.nav.staffLogin}
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
