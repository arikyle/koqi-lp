import { AppleIcon } from "@/components/AppStoreBadge";
import { Reveal } from "./Reveal";
import { KoqiLogo } from "@/components/KoqiLogo";

const APP_STORE_URL = "https://apps.apple.com/app/koqi/id6761737958";

const footerCols: [string, [string, string][]][] = [
  ["Product", [["For agents", "/agents"], ["For brokerages", "/brokerages"], ["Solutions", "/solutions"], ["CMA tool", "/cma-tool"], ["Pricing", "/pricing"]]],
  ["Resources", [["Blog", "/blog"], ["FAQ", "/#faq"], ["Log in", "https://app.koqi.ai"]]],
  ["Company", [["Privacy", "https://app.koqi.ai/privacy"], ["Terms", "https://app.koqi.ai/terms"], ["hello@koqi.ai", "mailto:hello@koqi.ai"]]],
];

export function Closing({
  title = "Bring your contacts tonight.",
  dim = "Call a seller tomorrow at eight.",
  body = "Free during beta. California agents first. Set up takes about five minutes.",
  secondary = { label: "Book a demo", href: "https://form.typeform.com/to/d7BbovyW" },
  image = "/media/property-twilight.jpg",
}: {
  title?: string;
  dim?: string;
  body?: string;
  secondary?: { label: string; href: string };
  image?: string;
} = {}) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0C0A09] px-6 pb-24 pt-32 text-white md:pt-44">
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0C0A09]/70" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0C0A09] to-transparent" />
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_100%,black,transparent_70%)]" />
        <div
          className="pointer-events-none absolute bottom-[-280px] left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(14, 165, 233,0.35), transparent 65%)" }}
        />
        <Reveal className="relative mx-auto max-w-[1100px] text-center">
          <h2 className="headline text-[40px] sm:text-6xl lg:text-[72px]">
            {title}
            <br />
            <span className="text-white/45">{dim}</span>
          </h2>
          <p className="mx-auto mt-7 max-w-[520px] text-lg leading-relaxed text-white/60">
            {body}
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
              href={secondary.href}
              className="inline-flex items-center rounded-full border border-white/15 px-7 py-4 text-[15px] font-medium text-white/85 transition-colors hover:border-white/30 hover:text-white"
            >
              {secondary.label}
            </a>
          </div>
        </Reveal>
      </section>
      <SiteFooter />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#0C0A09] px-6 pb-12 text-white">
        <div className="mx-auto max-w-[1200px] border-t border-white/[0.08] pt-12">
          <div className="grid grid-cols-3 gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
            <div className="col-span-3 md:col-span-1">
              <KoqiLogo className="h-8 w-auto text-white" />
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
  );
}
