"use client";

import { motion } from "framer-motion";
import { ease } from "./Reveal";
import { AppleIcon } from "@/components/AppStoreBadge";
import { BgVideo } from "./BgVideo";

const APP_STORE_URL = "https://apps.apple.com/app/koqi/id6761737958";

const calls = [
  {
    name: "Maya Lin",
    why: "A home on her street closed Friday.",
    chips: ["Sold 0.2 mi · 3d", "Owned 9 yrs"],
    score: 94,
  },
  {
    name: "Devon Ortiz",
    why: "Opened your CMA three times since Tuesday.",
    chips: ["CMA opened 3×", "Net sheet viewed"],
    score: 88,
  },
  {
    name: "David Chen",
    why: "Past client. No touch in 140 days.",
    chips: ["Past client", "Quiet 140d"],
    score: 81,
  },
];

function Radar() {
  // A quiet street grid with homes. One sale pulses; the homeowners near it light up.
  const homes = [
    [70, 60], [120, 60], [170, 60], [220, 60], [270, 60], [320, 60],
    [70, 140], [120, 140], [170, 140], [270, 140], [320, 140],
    [70, 220], [120, 220], [170, 220], [220, 220], [270, 220], [320, 220],
    [70, 300], [120, 300], [220, 300], [270, 300], [320, 300],
  ];
  const lit = new Set(["170,140", "270,140", "220,60", "220,300"]);
  return (
    <svg viewBox="0 0 390 360" className="h-full w-full" aria-hidden="true">
      {[100, 180, 260].map((y) => (
        <line key={y} x1="20" x2="370" y1={y} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth="10" strokeLinecap="round" />
      ))}
      {[95, 245].map((x) => (
        <line key={x} y1="20" y2="340" x1={x} x2={x} stroke="rgba(255,255,255,0.05)" strokeWidth="8" strokeLinecap="round" />
      ))}
      {homes.map(([x, y]) => {
        const on = lit.has(`${x},${y}`);
        return (
          <rect
            key={`${x}-${y}`}
            x={x - 9}
            y={y - 9}
            width="18"
            height="18"
            rx="4"
            fill={on ? "rgba(56, 189, 248,0.9)" : "rgba(255,255,255,0.1)"}
          />
        );
      })}
      <circle cx="220" cy="140" r="26" fill="none" stroke="#38BDF8" strokeWidth="1.2" className="ping-ring" />
      <circle cx="220" cy="140" r="26" fill="none" stroke="#38BDF8" strokeWidth="1.2" className="ping-ring" style={{ animationDelay: "1.4s" }} />
      <circle cx="220" cy="140" r="90" fill="none" stroke="rgba(56, 189, 248,0.25)" strokeDasharray="3 5" />
      <rect x="208" y="128" width="24" height="24" rx="5" fill="#FAFAF9" />
      <text x="220" y="176" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="9" fontFamily="var(--font-geist-mono)" letterSpacing="0.08em">
        SOLD · $1.94M
      </text>
    </svg>
  );
}

function BriefConsole() {
  return (
    <div className="panel relative overflow-hidden rounded-[22px] p-0 backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
          </span>
          <span className="label text-white/70">Morning brief</span>
        </div>
        <span className="label text-white/40">Tue · 8:00 AM</span>
      </div>
      <ol className="divide-y divide-white/[0.06]">
        {calls.map((c, i) => (
          <motion.li
            key={c.name}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.9 + i * 0.18, ease }}
            className="flex items-start gap-4 px-5 py-4"
          >
            <span className="label mt-1 text-white/35">0{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[15px] font-medium text-white">{c.name}</p>
                <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#38BDF8]">{c.score}</span>
              </div>
              <p className="mt-0.5 text-[13px] leading-snug text-white/60">{c.why}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {c.chips.map((chip) => (
                  <span key={chip} className="label rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[10px] text-white/60">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-3">
        <span className="text-[12px] text-white/45">Opener and CMA ready for each</span>
        <span className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-ink">Call Maya</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0C0A09] text-white">
      <div className="absolute inset-0">
        <BgVideo src="/media/hero.mp4" poster="/media/hero-poster.jpg" />
      </div>
      <div className="absolute inset-0 bg-[#0C0A09]/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0C0A09] via-[#0C0A09]/75 to-[#0C0A09]/30" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0C0A09] to-transparent" />
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[640px] w-[640px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(14, 165, 233,0.35), transparent 65%)" }}
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease }}
            className="label flex items-center gap-2 text-white/55"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            Prospecting for listing agents
          </motion.p>
          <h1 className="headline mt-6 text-[44px] sm:text-6xl lg:text-[76px]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            >
              Your next listing
            </motion.span>
            <motion.span
              className="block text-white/90"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease }}
            >
              is already in your contacts.
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="mt-7 max-w-[500px] text-lg leading-relaxed text-white/65"
          >
            Koqi reads your CRM against what is happening on every street you know. Each morning it names
            three homeowners worth calling, says why, and has the opener and the CMA ready.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-white/90"
            >
              <AppleIcon className="h-[18px] w-[18px]" />
              Download for iPhone
            </a>
            <a
              href="#day"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-[15px] font-medium text-white/85 transition-colors hover:border-white/30 hover:text-white"
            >
              See a day with Koqi
              <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="mt-14 grid max-w-[460px] grid-cols-3 gap-6 border-t border-white/[0.08] pt-6"
          >
            {[
              ["5 min", "to rank your CRM"],
              ["8 AM", "brief, every weekday"],
              ["0", "messages sent without you"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="headline text-2xl text-white">{k}</dt>
                <dd className="mt-1 text-[12px] leading-snug text-white/45">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="absolute -top-6 right-0 h-[360px] w-[390px] max-w-full opacity-90 sm:-right-6">
            <Radar />
          </div>
          <div className="relative pt-[230px] sm:pt-[250px]">
            <BriefConsole />
          </div>
          <p className="label mt-4 text-right text-[10px] text-white/30">Sample data</p>
        </motion.div>
      </div>
    </section>
  );
}
