"use client";

import { motion } from "framer-motion";
import { Reveal, Eyebrow, ease } from "./Reveal";

function SoldViz() {
  return (
    <svg viewBox="0 0 200 110" className="h-full w-full" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 9 }).map((__, c) => {
          const x = 18 + c * 21;
          const y = 14 + r * 21;
          const d = Math.hypot(x - 102, y - 56);
          return <rect key={`${r}-${c}`} x={x - 6} y={y - 6} width="12" height="12" rx="3" fill={d < 30 && d > 1 ? "#38BDF8" : "rgba(255,255,255,0.09)"} opacity={d < 30 ? 0.9 : 1} />;
        }),
      )}
      <rect x="95" y="49" width="14" height="14" rx="3" fill="#FAFAF9" />
      <circle cx="102" cy="56" r="14" fill="none" stroke="#38BDF8" className="ping-ring" />
    </svg>
  );
}

function OpensViz() {
  const opens = [
    ["Tue 7:42P", "Opened CMA"],
    ["Wed 9:15P", "Tried $1.98M"],
    ["Thu 6:03A", "Net proceeds"],
  ];
  return (
    <ul className="space-y-[7px]">
      {opens.map(([d, e], i) => (
        <li key={d} className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${i === 2 ? "bg-[#38BDF8]" : "bg-white/30"}`} />
          <span className="label shrink-0 whitespace-nowrap text-[10px] text-white/40">{d}</span>
          <span className="truncate text-[12px] text-white/75">{e}</span>
        </li>
      ))}
    </ul>
  );
}

function EquityViz() {
  const bars = [3, 5, 6, 8, 9, 11, 12, 14];
  return (
    <div className="flex h-full items-end gap-2">
      {bars.map((b, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${(b / 14) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: i * 0.05, ease }}
          className={`flex-1 rounded-t-[3px] ${i === bars.length - 1 ? "bg-[#38BDF8]" : "bg-white/[0.12]"}`}
        />
      ))}
    </div>
  );
}

function QuietViz() {
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="flex items-baseline gap-2">
        <span className="headline text-5xl text-white">140</span>
        <span className="label text-white/40">days since last touch</span>
      </div>
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "78%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          className="h-full rounded-full bg-gradient-to-r from-white/30 to-[#38BDF8]"
        />
      </div>
    </div>
  );
}

const signals = [
  { tag: "Sold nearby", title: "A home sold on their street.", body: "Koqi tells you which of your homeowners live closest, how close, and how recently.", viz: <SoldViz /> },
  { tag: "CMA activity", title: "They opened your CMA again.", body: "When a seller comes back to the link or moves the price slider, it shows up in tomorrow's brief.", viz: <OpensViz /> },
  { tag: "Equity", title: "Years of equity, quietly built.", body: "Past clients who bought long enough ago to have real options, ranked by how long they've held.", viz: <EquityViz /> },
  { tag: "Gone quiet", title: "Warm leads that went cold.", body: "The people who asked about pricing and never heard back. Koqi finds them before someone else does.", viz: <QuietViz /> },
];

export function Signals() {
  return (
    <section className="relative bg-[#0C0A09] px-6 pb-28 pt-10 text-white md:pb-36">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-8 border-t border-white/[0.08] pt-20 md:grid-cols-[1fr_1fr] md:items-end">
          <Reveal>
            <Eyebrow>What Koqi watches</Eyebrow>
            <h2 className="headline mt-5 text-4xl md:text-[56px]">
              Four reasons to call.
              <br />
              <span className="text-white/45">Checked every morning.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[440px] text-[17px] leading-relaxed text-white/60 md:justify-self-end">
              Your CRM holds thousands of names. You call the same twenty. Koqi reads every one of them
              against recent sales, your shared CMAs and your history together, and surfaces the few that matter today.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {signals.map((s, i) => (
            <Reveal key={s.tag} delay={i * 0.06} className="flex flex-col bg-[#151311] p-6">
              <span className="label text-[#38BDF8]">{s.tag}</span>
              <div className="mt-6 h-[120px]">{s.viz}</div>
              <h3 className="mt-7 text-[17px] font-medium text-white">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/50">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
