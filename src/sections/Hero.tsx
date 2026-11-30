"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ScrollCue } from "@/components/ScrollCue";
import { MagneticButton } from "@/components/MagneticButton";
import { AppStoreBadge } from "@/components/AppStoreBadge";

const headlineEase = [0.22, 1, 0.36, 1] as const;

const headlines = [
  { text: "Clients, comps and follow-ups.", className: "text-[32px] sm:text-5xl md:text-7xl" },
  { text: "One conversation.", className: "text-[28px] sm:text-[42px] md:text-[64px]" },
];

function FilmGrain() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04] mix-blend-overlay" aria-hidden="true">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
}

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 0.3]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => video.play().catch(() => {});
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <section ref={sectionRef} className="relative flex h-screen w-full items-center overflow-hidden md:items-end">
      <motion.div
        className="absolute inset-0"
        style={{ scale: videoScale }}
      >
        <video
          ref={videoRef}
          preload="none"
          muted
          loop
          playsInline
          poster="/media/hero-poster.jpg"
          className="h-full w-full object-cover"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <FilmGrain />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 md:from-black/50 md:via-black/20 md:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
      <motion.div className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity }} />

      <motion.div
        className="relative z-10 flex flex-col gap-6 p-8 md:p-20 md:pb-28"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          initial={{ y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: headlineEase }}
          className="text-xs font-medium uppercase tracking-[0.2em] text-white/50"
        >
          The AI workspace for real estate agents
        </motion.p>

        <h1 className="flex flex-col gap-0">
          {headlines.map((line, i) => (
            <motion.span
              key={i}
              initial={{ y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3 + i * 0.12,
                ease: headlineEase,
              }}
              className={`block font-display leading-tight text-white ${line.className}`}
            >
              {line.text}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: headlineEase }}
          className="max-w-[520px] text-lg leading-relaxed text-white/90"
        >
          Koqi puts your CMAs, contacts, listings and pipeline in one place, with
          Koqi AI working beside you. It tells you the one thing worth your time
          today, drafts the work, and waits for your approval before anything
          goes out.
        </motion.p>

        <motion.div
          initial={{ y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: headlineEase }}
          className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
        >
          <AppStoreBadge />
          <MagneticButton href="https://form.typeform.com/to/d7BbovyW" strength={0.25}>
            <span className="inline-block rounded-full border border-white/15 bg-black/60 px-8 py-3.5 text-base font-medium text-white/70 backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-black/70 hover:text-white">
              Request a Demo
            </span>
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3, ease: headlineEase }}
          className="mt-8 text-sm text-white/60"
        >
          Median error under 7%* · Verified against real closing prices · Benchmarked monthly
        </motion.div>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        <ScrollCue />
      </motion.div>
    </section>
  );
}
