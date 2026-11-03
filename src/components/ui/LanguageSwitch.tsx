
'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';

export default function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="relative flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.07] p-1 shadow-lg shadow-purple-950/20 backdrop-blur-xl"
      role="group"
      aria-label="Select language"
    >
      {/* Animated active indicator */}
      <motion.div
        className="absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 shadow-md shadow-purple-900/30"
        initial={false}
        animate={{
          x: language === 'en' ? 0 : '100%',
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 28,
        }}
      />

      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`relative z-10 min-h-[36px] min-w-[43px] rounded-full px-3 py-1.5 text-sm font-bold transition-colors duration-200 ${
          language === 'en'
            ? 'text-white'
            : 'text-slate-300 hover:text-white'
        }`}
        aria-label="Switch to English"
        aria-pressed={language === 'en'}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLanguage('ta')}
        className={`relative z-10 min-h-[36px] min-w-[43px] rounded-full px-3 py-1.5 text-sm font-bold transition-colors duration-200 ${
          language === 'ta'
            ? 'text-white'
            : 'text-slate-300 hover:text-white'
        }`}
        aria-label="தமிழுக்கு மாற்றவும்"
        aria-pressed={language === 'ta'}
      >
        த
      </button>
    </div>
  );
}

export function LanguageSwitchLight() {
  const { language, setLanguage } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="relative flex items-center gap-1 rounded-full border border-purple-100 bg-purple-50/80 p-1 shadow-sm shadow-purple-100/50"
      role="group"
      aria-label="Select language"
    >
      {/* Animated active indicator */}
      <motion.div
        className="absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-purple-700 to-indigo-600 shadow-md shadow-purple-200"
        initial={false}
        animate={{
          x: language === 'en' ? 0 : '100%',
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 28,
        }}
      />

      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`relative z-10 min-h-[36px] min-w-[43px] rounded-full px-3 py-1.5 text-sm font-bold transition-colors duration-200 ${
          language === 'en'
            ? 'text-white'
            : 'text-slate-600 hover:text-purple-700'
        }`}
        aria-label="Switch to English"
        aria-pressed={language === 'en'}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLanguage('ta')}
        className={`relative z-10 min-h-[36px] min-w-[43px] rounded-full px-3 py-1.5 text-sm font-bold transition-colors duration-200 ${
          language === 'ta'
            ? 'text-white'
            : 'text-slate-600 hover:text-purple-700'
        }`}
        aria-label="தமிழுக்கு மாற்றவும்"
        aria-pressed={language === 'ta'}
      >
        த
      </button>
    </motion.div>
  );
}
