import { Eyebrow, Reveal } from "./Reveal";

const quotes = [
  ["This is the first platform that told me something about my business I didn’t already know.", "Beta agent · 11 years · Los Angeles"],
  ["I ran a CMA and it flagged an adjustment I would have missed. That’s not software. That’s a second opinion.", "Beta agent · CMA early adopter"],
  ["Having Follow Up Boss sync automatically means I’m not copying contacts between two systems anymore.", "Beta agent · Follow Up Boss user"],
];

export function ProofBand() {
  return (
    <section className="bg-[#F4F2EE] px-6 py-28 text-ink md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <Eyebrow dark={false}>From the beta</Eyebrow>
        </Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {quotes.map(([q, a], i) => (
            <Reveal key={a} delay={i * 0.08} className="flex flex-col justify-between border-t border-ink/15 pt-6">
              <blockquote className="text-[22px] leading-[1.35] tracking-[-0.01em] text-ink">
                <span className="serif-em text-ink/30">“</span>
                {q}
              </blockquote>
              <p className="label mt-6 text-[10px] text-ink/45">{a}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-24 flex flex-col items-start justify-between gap-6 rounded-[22px] border border-ink/[0.08] bg-white p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="label text-ink/45">For brokerages</p>
            <p className="headline mt-3 text-2xl md:text-3xl">Give every agent on your roster a morning call list.</p>
          </div>
          <a
            href="/brokerages"
            className="shrink-0 rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-black"
          >
            Koqi for brokerages
          </a>
        </Reveal>
      </div>
    </section>
  );
}
