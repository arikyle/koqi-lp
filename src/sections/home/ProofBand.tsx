import { Eyebrow, Reveal } from "./Reveal";
import { BgVideo } from "./BgVideo";

const quotes = [
  ["This is the first platform that told me something about my business I didn’t already know.", "Beta agent · 11 years · Los Angeles", "/media/interior-warm.jpg"],
  ["I ran a CMA and it flagged an adjustment I would have missed. That’s not software. That’s a second opinion.", "Beta agent · CMA early adopter", "/media/kitchen.jpg"],
  ["Having Follow Up Boss sync automatically means I’m not copying contacts between two systems anymore.", "Beta agent · Follow Up Boss user", "/media/interior-dining.jpg"],
];

export function ProofBand() {
  return (
    <>
      <section className="bg-[#F5F5F4] px-6 py-28 text-ink md:py-32">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <Eyebrow dark={false}>From the beta</Eyebrow>
            <h2 className="headline mt-5 text-4xl md:text-[48px]">
              Agents who tried it
              <span className="text-ink/40"> in the field.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            {quotes.map(([q, a, img], i) => (
              <Reveal key={a} delay={i * 0.08} className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
                  <img src={img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
                </div>
                <blockquote className="mt-6 text-[20px] leading-[1.4] tracking-[-0.01em] text-ink">“{q}”</blockquote>
                <p className="label mt-5 text-[10px] text-ink/45">{a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0C0A09] text-white">
        <div className="absolute inset-0">
          <BgVideo src="/media/brokerage.mp4" poster="/media/brokerage-poster.jpg" />
        </div>
        <div className="absolute inset-0 bg-[#0C0A09]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0A09]/90 via-[#0C0A09]/50 to-transparent" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-[1200px] flex-col justify-end px-6 py-24 md:py-28">
          <Reveal className="max-w-[620px]">
            <Eyebrow>For brokerages</Eyebrow>
            <h2 className="headline mt-5 text-4xl md:text-[56px]">
              Give every agent on your roster
              <span className="text-white/50"> a morning call list.</span>
            </h2>
            <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-white/65">
              Your brand on every CMA your agents send, and a clear view of where the next listings are coming from.
            </p>
            <a
              href="/brokerages"
              className="mt-9 inline-flex rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-white/90"
            >
              Koqi for brokerages
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
