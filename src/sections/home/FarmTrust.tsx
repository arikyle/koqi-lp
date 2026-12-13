"use client";

import { Eyebrow, Reveal } from "./Reveal";

const farm = [
  ["01", "2214 Seaview Ln", ["Owned 18 yrs", "2 sales on block"]],
  ["02", "918 Kingsley Ct", ["Non-owner occupied", "Owned 11 yrs"]],
  ["03", "47 Tidewater", ["Sold nearby · 5d", "Owned 9 yrs"]],
  ["04", "306 Avocet Way", ["Owned 14 yrs"]],
] as const;

const principles = [
  ["Drafts you approve", "Koqi prepares the email, the CMA and the follow-up. Nothing leaves your account until you send it."],
  ["Your CRM stays yours", "Follow Up Boss and Lofty sync in one direction. Koqi never writes back to your CRM."],
  ["Reasons, not a black box", "Every ranked call and every ranked home shows exactly why it is on your list."],
  ["Homeowners can opt out", "Every shared CMA carries a clear privacy notice and a way to opt out."],
];

export function FarmTrust() {
  return (
    <section className="relative bg-[#0C0A09] px-6 py-28 text-white md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal className="order-2 lg:order-1">
            <div className="panel overflow-hidden rounded-[22px]">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
                <span className="label text-white/60">Farm · Harbor View · 412 homes</span>
                <span className="label text-white/35">Ranked</span>
              </div>
              <ol className="divide-y divide-white/[0.06]">
                {farm.map(([n, addr, chips]) => (
                  <li key={n} className="flex items-center gap-4 px-5 py-4">
                    <span className="label text-white/35">{n}</span>
                    <span className="min-w-0 flex-1 truncate text-[15px] text-white/90">{addr}</span>
                    <span className="hidden gap-1.5 sm:flex">
                      {chips.map((c) => (
                        <span key={c} className="label rounded-md border border-white/[0.08] px-2 py-1 text-[10px] text-white/55">
                          {c}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="flex gap-2 border-t border-white/[0.07] px-5 py-3.5">
                <span className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-ink">Export mailer file</span>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[12px] text-white/70">Walking route</span>
              </div>
            </div>
            <p className="label mt-3 text-[10px] text-white/30">Sample data</p>
          </Reveal>
          <Reveal className="order-1 lg:order-2" delay={0.05}>
            <Eyebrow>Farming</Eyebrow>
            <h2 className="headline mt-5 text-4xl md:text-[56px]">
              Start with the doors
              <br />
              <span className="text-white/45">most likely to open.</span>
            </h2>
            <p className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-white/60">
              Draw the neighborhood you want to own, or upload the list from your title rep. Koqi ranks every home by
              how long the owners have held it, whether they live there and what has sold nearby, then turns the top
              of the list into a mailer file or a walking route.
            </p>
          </Reveal>
        </div>

        <div className="mt-32 border-t border-white/[0.08] pt-20">
          <Reveal className="max-w-[640px]">
            <Eyebrow>How Koqi behaves</Eyebrow>
            <h2 className="headline mt-5 text-4xl md:text-[48px]">
              Powerful where it counts.
              <span className="text-white/45"> Polite everywhere else.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(([t, b], i) => (
              <Reveal key={t} delay={i * 0.05} className="bg-[#151311] p-6">
                <span className="label text-white/30">0{i + 1}</span>
                <h3 className="mt-8 text-[17px] font-medium">{t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/50">{b}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-white/40">
            <span className="label">Works with</span>
            <span className="text-[15px] font-medium text-white/70">Follow Up Boss</span>
            <span className="text-[15px] font-medium text-white/70">Lofty</span>
            <span className="text-[15px] font-medium text-white/70">iPhone contacts</span>
            <span className="text-[15px] font-medium text-white/70">Gmail</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
