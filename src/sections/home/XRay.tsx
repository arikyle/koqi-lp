"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Eyebrow, Reveal, ease } from "./Reveal";

function Count({ to, start }: { to: number; start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = instant ? 1 : Math.min(1, (t - t0) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, start]);
  return <>{n.toLocaleString("en-US")}</>;
}

const rows = [
  { label: "Contacts read", value: 2480, pct: 100, tone: "bg-white/25" },
  { label: "Reachable homeowners", value: 1312, pct: 53, tone: "bg-white/40" },
  { label: "Worth a call this month", value: 62, pct: 12, tone: "bg-[#0EA5E9]/70" },
  { label: "Today", value: 3, pct: 4, tone: "bg-[#38BDF8]" },
];

const buckets = [
  ["14", "Near a recent sale"],
  ["31", "Past clients, 6+ yrs"],
  ["17", "Warm leads gone quiet"],
  ["528", "Set aside: vendors, DNC"],
];

export function XRay() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section className="relative overflow-hidden bg-[#0C0A09] px-6 py-28 text-white md:py-36">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_50%,black,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <Eyebrow>Day one · CRM X-Ray</Eyebrow>
          <h2 className="headline mt-5 text-4xl md:text-[56px]">
            Five minutes in,
            <br />
            <span className="text-white/45">you know who to call.</span>
          </h2>
          <p className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-white/60">
            Connect Follow Up Boss, Lofty or your phone contacts. Koqi reads every record, sets aside the vendors,
            do-not-contacts and dead ends, and shows you the real opportunities you already have.
          </p>
          <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed text-white/45">
            Missing a home address? Koqi asks one plain question per contact so it can watch their street.
          </p>
        </Reveal>

        <div ref={ref} className="panel rounded-[22px] p-6 md:p-8">
          <div className="flex items-center justify-between">
            <span className="label text-white/60">X-Ray · Sample CRM</span>
            <span className="label text-[#38BDF8]">{inView ? "Complete" : "Reading"}</span>
          </div>
          <div className="mt-8 space-y-5">
            {rows.map((r, i) => (
              <div key={r.label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[14px] text-white/65">{r.label}</span>
                  <span className="headline text-2xl tabular-nums text-white">
                    <Count to={r.value} start={inView} />
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className={`h-full rounded-full ${r.tone}`}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${Math.max(r.pct, 2)}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.15 + i * 0.15, ease }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-4">
            {buckets.map(([n, l]) => (
              <div key={l} className="bg-[#151311] p-4">
                <div className="headline text-xl text-white">{n}</div>
                <div className="mt-1 text-[11px] leading-snug text-white/45">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
