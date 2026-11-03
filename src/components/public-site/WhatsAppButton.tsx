
'use client';

import { motion } from 'framer-motion';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';

import whatsapp_image from '../../assets/logo/whatsapp.png';
import Image from 'next/image';

export default function WhatsAppButton() {
  const { t } = useLanguage();

  const message = encodeURIComponent(t.whatsapp.defaultMessage);
  const whatsappUrl = `https://wa.me/${academyData.contact.whatsappNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: 1,
        duration: 0.5,
        type: 'spring',
        stiffness: 180,
        damping: 15,
      }}
      whileHover={{ scale: 1.08, y: -4 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed bottom-6 right-6 z-50 sm:bottom-8 sm:right-8"
      aria-label="Chat on WhatsApp"
    >
      {/* Ambient glow */}
      <span className="absolute inset-0 rounded-full bg-green-500/30 blur-xl opacity-70 transition duration-500 group-hover:opacity-100 group-hover:scale-150" />

      {/* Floating button */}
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-green-300/30 bg-gradient-to-br from-green-400 to-emerald-600 p-1.5 shadow-[0_8px_30px_rgba(34,197,94,0.3)] transition duration-500 group-hover:shadow-[0_10px_40px_rgba(34,197,94,0.5)] sm:h-[68px] sm:w-[68px]">

        <div className="relative h-full w-full overflow-hidden rounded-full border border-white/30 bg-white/10 p-1">
          <Image
            src={whatsapp_image}
            alt="WhatsApp"
            fill
            sizes="68px"
            className="rounded-full object-cover"
          />
        </div>

        {/* Online indicator */}
        <span className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#0b1020] bg-green-300 shadow-[0_0_10px_rgba(134,239,172,0.8)]" />
      </div>

      {/* Tooltip */}
      <div className="pointer-events-none absolute bottom-1/2 right-[calc(100%+14px)] hidden translate-y-1/2 translate-x-2 whitespace-nowrap rounded-xl border border-white/10 bg-[#111a2e]/95 px-4 py-2.5 text-xs font-semibold text-white opacity-0 shadow-xl backdrop-blur-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        <span className="flex items-center gap-2">
          <MessageCircle size={14} className="text-green-400" />
          Chat with us
          <ArrowUpRight size={13} className="text-green-400" />
        </span>

        {/* Tooltip arrow */}
        <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-white/10 bg-[#111a2e]" />
      </div>
    </motion.a>
  );
}
