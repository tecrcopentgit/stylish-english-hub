
'use client';

import React, { useEffect, useState } from 'react';
import Script from 'next/script';
import {
  Video,
  Camera,
  ExternalLink,
  Play,
  Sparkles,
  CalendarDays,
  ArrowUpRight,
  Users,
  Radio,
} from 'lucide-react';
import { motion } from 'framer-motion';

interface YouTubeVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    thumbnails: {
      medium: {
        url: string;
      };
    };
    publishedAt: string;
  };
}

const YOUTUBE_CHANNEL_URL = 'https://youtube.com';
const INSTAGRAM_URL = 'https://instagram.com';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
    },
  },
};

export default function SocialHub() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadVideos() {
      try {
        const res = await fetch('/api/youtube');

        if (!res.ok) {
          throw new Error('Unable to fetch YouTube videos');
        }

        const data = await res.json();

        if (isMounted) {
          setVideos(Array.isArray(data.items) ? data.items : []);
        }
      } catch (err) {
        console.error('YouTube fetch error:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadVideos();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#0b1020] py-20 sm:py-24">
      {/* Background ambience */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-600/15 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[120px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.045)_1px,transparent_0)] bg-[size:34px_34px] opacity-40" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
              <Sparkles size={14} />
              Stay Connected
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Join Stylish English
            <span className="block bg-gradient-to-r from-purple-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Academy Online
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base"
          >
            Learn beyond the classroom. Explore English tutorials, discover
            learning updates, and connect with our growing community.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400"
          >
            <span className="flex items-center gap-2">
              <Play size={14} className="text-purple-400" />
              Learning Videos
            </span>
            <span className="flex items-center gap-2">
              <Users size={14} className="text-indigo-400" />
              Learning Community
            </span>
            <span className="flex items-center gap-2">
              <Radio size={14} className="text-pink-400" />
              Social Updates
            </span>
          </motion.div>
        </motion.div>

        {/* ================= SOCIAL CARDS ================= */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

          {/* ================= YOUTUBE ================= */}
          <motion.section
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.035] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-7"
          >
            {/* Card glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-red-500/10 blur-[90px] transition duration-500 group-hover:bg-red-500/15" />

            <div className="relative">
              {/* Header */}
              <div className="mb-7 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-400">
                    <Video size={25} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      Latest Lessons
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Learn something new
                    </p>
                  </div>
                </div>

                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-300 transition hover:border-red-400/40 hover:bg-red-500/20"
                >
                  Subscribe
                  <ArrowUpRight size={14} />
                </a>
              </div>

              {/* Video list */}
              <div className="space-y-3">
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((n) => (
                      <div
                        key={n}
                        className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.025] p-3"
                      >
                        <div className="h-20 w-32 shrink-0 animate-pulse rounded-xl bg-white/10" />

                        <div className="flex-1 space-y-3 py-2">
                          <div className="h-3 w-3/4 animate-pulse rounded bg-white/10" />
                          <div className="h-3 w-1/3 animate-pulse rounded bg-white/[0.06]" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : videos.length > 0 ? (
                  videos.slice(0, 5).map((video, index) => (
                    <motion.a
                      key={video.id.videoId}
                      href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.08,
                      }}
                      className="group/video flex items-start gap-4 rounded-2xl border border-transparent p-3 transition duration-300 hover:border-white/10 hover:bg-white/[0.055]"
                    >
                      <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl bg-slate-800 sm:h-24 sm:w-36">
                        <img
                          src={video.snippet.thumbnails.medium.url}
                          alt={video.snippet.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover/video:scale-110"
                        />

                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition group-hover/video:opacity-100">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-500 text-white shadow-lg">
                            <Play size={15} fill="currentColor" />
                          </div>
                        </div>
                      </div>

                      <div className="min-w-0 flex-1 py-1">
                        <h4 className="line-clamp-2 text-sm font-semibold leading-5 text-slate-200 transition group-hover/video:text-white">
                          {video.snippet.title}
                        </h4>

                        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                          <CalendarDays size={12} />
                          {new Date(
                            video.snippet.publishedAt
                          ).toLocaleDateString()}
                        </p>
                      </div>

                      <ExternalLink
                        size={15}
                        className="mt-2 shrink-0 text-slate-600 transition group-hover/video:text-red-400"
                      />
                    </motion.a>
                  ))
                ) : (
                  <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-5 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                      <Video size={32} />
                    </div>

                    <h4 className="font-semibold text-white">
                      Explore Our Lessons
                    </h4>

                    <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                      Visit our YouTube channel to discover educational
                      videos and English learning resources.
                    </p>

                    <a
                      href={YOUTUBE_CHANNEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:-translate-y-1 hover:shadow-red-500/30"
                    >
                      Open YouTube Channel
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                )}
              </div>

              {/* Footer */}
              {!loading && videos.length > 0 && (
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] py-3 text-sm font-medium text-slate-300 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300"
                >
                  Explore More Videos
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </motion.section>

          {/* ================= INSTAGRAM ================= */}
          <motion.section
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.035] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-7"
          >
            {/* Card glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-pink-500/10 blur-[90px] transition duration-500 group-hover:bg-pink-500/15" />

            <div className="relative">
              {/* Header */}
              <div className="mb-7 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-pink-400/20 bg-gradient-to-br from-pink-500/15 to-purple-500/15 text-pink-400">
                    <Camera size={25} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      Instagram Feed
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Moments from our academy
                    </p>
                  </div>
                </div>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/20 bg-pink-500/10 px-3 py-2 text-xs font-semibold text-pink-300 transition hover:border-pink-400/40 hover:bg-pink-500/20"
                >
                  Follow Us
                  <ArrowUpRight size={14} />
                </a>
              </div>

              {/* Instagram widget */}
              <div className="min-h-[350px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#101729] p-3 sm:p-4">
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-orange-400/20 text-pink-300">
                    <Camera size={32} />
                  </div>

                  <h4 className="text-lg font-bold text-white">
                    Follow Our Journey
                  </h4>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                    Stay updated with academy activities, learning moments,
                    announcements, and student achievements.
                  </p>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:-translate-y-1 hover:shadow-purple-500/30"
                  >
                    Visit Instagram
                    <ArrowUpRight size={16} />
                  </a>
                </div>

                {/* 
                  To embed an Elfsight Instagram widget, replace the
                  placeholder below with your actual widget ID.
                  
                  Example:
                  <div className="elfsight-app-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" />
                */}
                <div className="elfsight-app-YOUR-WIDGET-ID-HERE" data-elfsight-app-lazy />
              </div>

              <Script
                src="https://elfsightcdn.com/platform.js"
                strategy="lazyOnload"
              />
            </div>
          </motion.section>
        </div>

        {/* ================= BOTTOM CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-10 overflow-hidden rounded-2xl border border-purple-400/15 bg-gradient-to-r from-purple-500/[0.09] via-indigo-500/[0.08] to-pink-500/[0.07] p-6 text-center sm:p-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_65%)]" />

          <div className="relative">
            <Sparkles
              size={22}
              className="mx-auto mb-3 text-purple-300"
            />

            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Your Learning Journey Continues Online
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-400">
              Connect with Stylish English Academy and keep building your
              confidence in English, wherever you are.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
