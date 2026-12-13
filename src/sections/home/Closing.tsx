import { AppleIcon } from "@/components/AppStoreBadge";
import { Reveal } from "./Reveal";

const APP_STORE_URL = "https://apps.apple.com/app/koqi/id6761737958";

const footerCols: [string, [string, string][]][] = [
  ["Product", [["For agents", "/agents"], ["For brokerages", "/brokerages"], ["Solutions", "/solutions"], ["CMA tool", "/cma-tool"], ["Pricing", "/pricing"]]],
  ["Resources", [["Blog", "/blog"], ["FAQ", "/#faq"], ["Log in", "https://app.koqi.ai"]]],
  ["Company", [["Privacy", "https://app.koqi.ai/privacy"], ["Terms", "https://app.koqi.ai/terms"], ["hello@koqi.ai", "mailto:hello@koqi.ai"]]],
];

export function Closing() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0B0D0D] px-6 pb-24 pt-32 text-white md:pt-44">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_100%,black,transparent_70%)]" />
        <div
          className="pointer-events-none absolute bottom-[-280px] left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(42,157,143,0.35), transparent 65%)" }}
        />
        <Reveal className="relative mx-auto max-w-[1100px] text-center">
          <h2 className="headline text-[40px] sm:text-6xl lg:text-[72px]">
            Bring your contacts tonight.
            <br />
            <span className="text-white/45">Call a seller tomorrow at eight.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-[520px] text-lg leading-relaxed text-white/60">
            Free during beta. California agents first. Set up takes about five minutes.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 text-[15px] font-medium text-ink transition-colors hover:bg-white/90"
            >
              <AppleIcon className="h-[18px] w-[18px]" />
              Download for iPhone
            </a>
            <a
              href="https://form.typeform.com/to/d7BbovyW"
              className="inline-flex items-center rounded-full border border-white/15 px-7 py-4 text-[15px] font-medium text-white/85 transition-colors hover:border-white/30 hover:text-white"
            >
              Book a demo
            </a>
          </div>
        </Reveal>
      </section>
      <footer className="bg-[#0B0D0D] px-6 pb-12 text-white">
        <div className="mx-auto max-w-[1200px] border-t border-white/[0.08] pt-12">
          <div className="grid grid-cols-3 gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
            <div className="col-span-3 md:col-span-1">
              <img src="/Koqi-BW.svg" alt="Koqi" width={44} height={44} className="h-11 w-auto invert" />
              <p className="mt-4 max-w-[260px] text-[14px] leading-relaxed text-white/45">
                Prospecting for listing agents. Built by RealiFi Inc.
              </p>
            </div>
            {footerCols.map(([title, links]) => (
              <div key={title}>
                <p className="label text-white/35">{title}</p>
                <ul className="mt-4 space-y-2.5">
                  {links.map(([l, h]) => (
                    <li key={l}>
                      <a href={h} className="text-[14px] text-white/65 transition-colors hover:text-white">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-col justify-between gap-3 text-[12px] text-white/30 sm:flex-row">
            <span>© {new Date().getFullYear()} Koqi. All rights reserved.</span>
            <span>Koqi performance scoring technology is patent pending.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
