"use client";

import { useState } from "react";
import { Eyebrow, Reveal } from "./Reveal";

const LOW = 1850000;
const HIGH = 2050000;
const PAYOFF = 620000;
const COMMISSION = 0.05;
const ESCROW = 9800;

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export function SellerCMA() {
  const [price, setPrice] = useState(1945000);
  const net = price - PAYOFF - price * COMMISSION - ESCROW;
  const pct = ((price - LOW) / (HIGH - LOW)) * 100;

  return (
    <section className="relative bg-white px-6 py-28 text-ink md:py-36">
      <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">
        <Reveal>
          <Eyebrow dark={false}>Seller CMA</Eyebrow>
          <h2 className="headline mt-5 text-4xl md:text-[56px]">
            A CMA the seller
            <br />
            <span className="serif-em text-[#1C7A6E]">keeps opening.</span>
          </h2>
          <p className="mt-6 max-w-[470px] text-[17px] leading-relaxed text-ink/60">
            Every CMA you share is a live page, not a PDF that gets filed. Sellers test a list price and see what
            they would walk away with. When they come back to it, you hear about it the next morning.
          </p>
          <ul className="mt-10 grid max-w-[470px] gap-px overflow-hidden rounded-2xl border border-ink/[0.08] bg-ink/[0.08] sm:grid-cols-2">
            {[
              ["Comps you can defend", "Each comp shows why it was picked. Swap any of them."],
              ["Your brand, your number", "Live link or PDF in your branding."],
              ["You know when they look", "Reopens and slider moves reach your brief."],
              ["Homeowners can opt out", "A clear privacy notice on every link."],
            ].map(([t, b]) => (
              <li key={t} className="bg-white p-5">
                <p className="text-[15px] font-medium">{t}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink/55">{b}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[26px] border border-ink/[0.08] bg-[#F7F5F1] p-3 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)]">
            <div className="rounded-[20px] border border-ink/[0.06] bg-white p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="label text-ink/45">Your decision brief</p>
                  <p className="mt-2 text-[15px] font-medium">1482 Harbor View Dr</p>
                  <p className="text-[13px] text-ink/50">Prepared by Morgan Lee</p>
                </div>
                <span className="label rounded-full border border-ink/10 px-2.5 py-1 text-[10px] text-ink/50">Try it</span>
              </div>

              <div className="mt-8">
                <div className="flex items-baseline justify-between">
                  <span className="text-[13px] text-ink/55">If you list at</span>
                  <span className="headline text-3xl tabular-nums">{money(price)}</span>
                </div>
                <div className="relative mt-5">
                  <div className="h-1.5 rounded-full bg-ink/[0.08]" />
                  <div className="absolute left-0 top-0 h-1.5 rounded-full bg-[#2A9D8F]" style={{ width: `${pct}%` }} />
                  <input
                    type="range"
                    min={LOW}
                    max={HIGH}
                    step={5000}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    aria-label="Test a list price"
                    aria-valuetext={money(price)}
                    className="absolute inset-x-0 -top-2.5 h-6 w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-ink [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink [&::-webkit-slider-thumb]:shadow-[0_0_0_5px_rgba(42,157,143,0.2)]"
                  />
                </div>
                <div className="mt-3 flex justify-between text-[11px] text-ink/40">
                  <span>{money(LOW)}</span>
                  <span>{money(HIGH)}</span>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-[#0B0D0D] p-6 text-white">
                <p className="label text-white/50">Estimated net proceeds</p>
                <p className="headline mt-2 text-[44px] tabular-nums text-[#7FD8CB]" aria-live="polite">
                  {money(net)}
                </p>
                <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[13px]">
                  {[
                    ["Loan payoff", PAYOFF],
                    ["Commission (5%)", price * COMMISSION],
                    ["Escrow and fees", ESCROW],
                  ].map(([k, v]) => (
                    <div key={k as string} className="flex justify-between text-white/55">
                      <dt>{k}</dt>
                      <dd className="tabular-nums">−{money(v as number)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-ink/40">
                Illustration with sample numbers. Not a guarantee of sale price.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
