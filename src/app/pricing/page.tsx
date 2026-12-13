import { Nav } from "@/components/Nav";
import { PageHero } from "@/sections/home/PageHero";
import { Eyebrow, Reveal } from "@/sections/home/Reveal";
import { Closing } from "@/sections/home/Closing";

const included = [
  "CRM X-Ray on your contacts",
  "The 8 AM morning brief",
  "Neighbor just sold alerts",
  "Voice to CMA and follow-up",
  "Unlimited seller CMAs with net proceeds",
  "Homeowner intent on shared CMAs",
  "Ranked farms, mailer files and walking routes",
  "Koqi AI drafts you approve",
  "Follow Up Boss and Lofty sync",
];

const tiers = [
  ["Agents", "Everything on this page, on your iPhone and the web.", "Free during beta", "https://apps.apple.com/app/koqi/id6761737958", "Download for iPhone"],
  ["Brokerages", "Brand kits, team visibility and coaching signals across your roster.", "Talk to us", "https://form.typeform.com/to/d7BbovyW", "Request a demo"],
];

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHero
          eyebrow="Pricing"
          title="Free while we build."
          dim="Priced fairly when we launch."
          body="Everything is free during the beta. No credit card and no commitment. California agents first."
        />
        <section className="bg-[#F5F5F4] px-6 py-24 text-ink md:py-32">
          <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <Eyebrow dark={false}>Included in the beta</Eyebrow>
              <h2 className="headline mt-5 text-4xl md:text-[48px]">
                All of it.
                <span className="text-ink/40"> No tiers yet.</span>
              </h2>
              <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-ink/60">
                Agent and brokerage plans will be priced separately. Details are coming.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="divide-y divide-ink/10 border-y border-ink/10">
                {included.map((item) => (
                  <li key={item} className="flex items-center gap-4 py-4 text-[16px]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0EA5E9]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="mx-auto mt-20 grid max-w-[1200px] gap-6 md:grid-cols-2">
            {tiers.map(([name, desc, status, href, cta], i) => (
              <Reveal key={name} delay={i * 0.06} className="flex flex-col justify-between rounded-[22px] border border-ink/[0.08] bg-white p-8">
                <div>
                  <p className="label text-ink/45">{name}</p>
                  <p className="headline mt-4 text-3xl">{status}</p>
                  <p className="mt-3 max-w-[360px] text-[15px] leading-relaxed text-ink/60">{desc}</p>
                </div>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-fit rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-black"
                >
                  {cta}
                </a>
              </Reveal>
            ))}
          </div>
        </section>
        <Closing />
      </main>
    </>
  );
}
