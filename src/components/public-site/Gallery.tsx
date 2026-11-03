
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Images,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';

import classroom from '../../assets/images/classroom.jpeg';
import english from '../../assets/images/spoken_english.jpg';
import reading from '../../assets/images/reading.jpeg';
import speaking from '../../assets/images/speaking.jpg';
import events from '../../assets/images/events.jpeg';
import presentation from '../../assets/images/presentation.jpeg';
import handwriting from '../../assets/images/handwriting.jpeg';
import gd from '../../assets/images/gd.jpeg';

import Image from 'next/image';

const placeholderImages = [
  {
    id: '1',
    src: classroom,
    category: 'classroom',
    caption: { en: 'Classroom Learning Session', ta: 'வகுப்பறைப் பயிற்சி' },
  },
  {
    id: '2',
    src: english,
    category: 'spoken-english',
    caption: { en: 'Spoken English Practice', ta: 'பேச்சு ஆங்கிலப் பயிற்சி' },
  },
  {
    id: '3',
    src: reading,
    category: 'reading',
    caption: { en: 'Reading Activity', ta: 'வாசிப்புச் செயல்பாடு' },
  },
  {
    id: '4',
    src: speaking,
    category: 'public-speaking',
    caption: { en: 'Public Speaking Session', ta: 'மேடைப் பேச்சுப் பயிற்சி' },
  },
  {
    id: '5',
    src: presentation,
    category: 'presentations',
    caption: { en: 'Student Presentation', ta: 'மாணவர் விளக்கவுரை' },
  },
  {
    id: '6',
    src: events,
    category: 'events',
    caption: { en: 'Academy Event', ta: 'அகாடமி நிகழ்வு' },
  },
  {
    id: '7',
    src: handwriting,
    category: 'hand-writing',
    caption: { en: 'Handwriting Practice', ta: 'கையெழுத்துப் பயிற்சி வகுப்பு' },
  },
  {
    id: '8',
    src: gd,
    category: 'group-discussion',
    caption: { en: 'Group Discussion', ta: 'குழு விவாதம்' },
  },
];

export default function Gallery() {
  const { language, t } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images =
    academyData.galleryImages.length > 0
      ? academyData.galleryImages
      : placeholderImages;

  const filteredImages =
    selectedCategory === 'all'
      ? images
      : images.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const goToPrevious = () => {
    if (lightboxIndex === null || filteredImages.length === 0) return;

    setLightboxIndex(
      lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1
    );
  };

  const goToNext = () => {
    if (lightboxIndex === null || filteredImages.length === 0) return;

    setLightboxIndex(
      lightboxIndex === filteredImages.length - 1 ? 0 : lightboxIndex + 1
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredImages.length]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#0b1020] py-24 sm:py-28"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.10),transparent_45%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300">
            <Sparkles className="h-4 w-4" />
            <span>Moments at our academy</span>
          </div>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.gallery.heading}
            <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
              Learning in Action
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            {t.gallery.description}
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 to-purple-400" />
        </motion.div>

       {/* Category filters */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
  className="mb-12 flex flex-wrap justify-center gap-2.5"
>
  {academyData.galleryCategories.map((category) => (
    <button
      key={category.id}
      onClick={() => setSelectedCategory(category.id)}
      className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
        selectedCategory === category.id
          ? 'border-violet-400 bg-violet-500 text-white shadow-lg shadow-violet-500/25'
          : 'border-white/10 bg-white/[0.04] text-slate-400 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-300'
      }`}
    >
      {category[language]}
    </button>
  ))}
</motion.div>

        {/* Gallery count */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Images className="h-4 w-4 text-violet-400" />
            <span>
              {filteredImages.length}{' '}
              {language === 'ta' ? 'படங்கள்' : 'memories'}
            </span>
          </div>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Explore & Discover
          </span>
        </div>

        {/* Gallery grid */}
        {filteredImages.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.button
                  key={image.id}
                  layout
                  initial={{ opacity: 0, y: 25, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.04,
                  }}
                  onClick={() => openLightbox(index)}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-left shadow-xl shadow-black/10 transition-all duration-500 hover:-translate-y-2 hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-950/30"
                  aria-label={`View ${image.caption[language]}`}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden sm:h-60">
                    <Image
                      src={image.src}
                      alt={image.caption[language]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080d1b] via-transparent to-black/10 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                    {/* Hover icon */}
                    <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ImageIcon className="h-5 w-5" />
                    </div>

                    {/* Caption */}
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <div className="mb-2 h-0.5 w-8 rounded-full bg-violet-400 transition-all duration-300 group-hover:w-14" />
                      <p className="text-base font-semibold text-white">
                        {image.caption[language]}
                      </p>
                      <p className="mt-1 text-xs text-slate-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                        {language === 'ta'
                          ? 'படத்தைப் பார்க்க கிளிக் செய்யவும்'
                          : 'Click to explore'}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/10 bg-white/[0.04] py-20 text-center"
          >
            <ImageIcon className="mx-auto mb-5 h-16 w-16 text-violet-400/50" />
            <p className="text-lg font-semibold text-white">
              {language === 'ta'
                ? 'இந்தப் பிரிவில் படங்கள் இல்லை'
                : 'No images in this category yet.'}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              {language === 'ta'
                ? 'மற்றொரு பிரிவைத் தேர்ந்தெடுக்கவும்'
                : 'Try exploring another category.'}
            </p>
          </motion.div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxIndex !== null && filteredImages[lightboxIndex] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]/95 p-4 backdrop-blur-xl"
              onClick={closeLightbox}
              role="dialog"
              aria-modal="true"
              aria-label="Image lightbox"
            >
              {/* Close button */}
              <button
                className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all hover:rotate-90 hover:bg-violet-500"
                onClick={closeLightbox}
                aria-label={t.gallery.close}
              >
                <X className="h-5 w-5" />
              </button>

              {/* Previous button */}
              <button
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all hover:bg-violet-500 sm:left-8 sm:h-14 sm:w-14"
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                aria-label="Previous image"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>

              {/* Next button */}
              <button
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all hover:bg-violet-500 sm:right-8 sm:h-14 sm:w-14"
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                aria-label="Next image"
              >
                <ChevronRight className="h-7 w-7" />
              </button>

              {/* Lightbox content */}
              <motion.div
                key={filteredImages[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.92, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="relative flex max-h-[85vh] w-full max-w-5xl flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-[55vh] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl sm:h-[70vh]">
                  <Image
                    src={filteredImages[lightboxIndex].src}
                    alt={filteredImages[lightboxIndex].caption[language]}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                </div>

                <div className="mt-5 text-center">
                  <p className="text-lg font-semibold text-white sm:text-xl">
                    {filteredImages[lightboxIndex].caption[language]}
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    {lightboxIndex + 1} / {filteredImages.length}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
