"use client";

import { useEffect, useRef, useState } from "react";
import { Phone } from "./Phone";
import { Eyebrow, Reveal } from "./Reveal";

const steps = [
  {
    time: "8:00 AM",
    tag: "Morning brief",
    title: "Three calls, ranked, before your coffee.",
    body: "A push lands with up to three homeowners worth calling today. Each one comes with the reason it matters now and an opener you can say out loud.",
    src: "/media/app-pro-brief.webp",
    alt: "Koqi morning brief with ranked calls and reasons",
  },
  {
    time: "8:06 AM",
    tag: "Neighbor just sold",
    title: "The reason is specific.",
    body: "A home 0.2 miles from Maya's closed Friday. Koqi shows the sale, how long she has owned, and what it likely means for her value.",
    src: "/media/app-pro-neighbor.webp",
    alt: "Neighbor just sold detail showing a nearby closed sale",
  },
  {
    time: "11:40 AM",
    tag: "Voice capture",
    title: "Leave the appointment. Talk for sixty seconds.",
    body: "Tap the mic in the car. Koqi pulls out the name, address, upgrades and timeline, then sets the follow-up and starts the CMA. You check every field before it is saved.",
    src: "/media/app-pro-voice.webp",
    alt: "Voice note turned into a CMA and follow-up form",
  },
  {
    time: "12:15 PM",
    tag: "Seller CMA",
    title: "A CMA built for the kitchen table.",
    body: "Comps you can defend, your read of the home, a value range and a list price. Shared as a live link in your branding, or a PDF.",
    src: "/media/app-pro-cma-value.webp",
    alt: "Seller CMA with value range and recommended list price",
  },
  {
    time: "9:12 PM",
    tag: "Homeowner intent",
    title: "They come back to it. You find out.",
    body: "When the seller reopens the link or drags the price slider, it is in tomorrow's brief with the reason and an opener. Homeowners can opt out.",
    src: "/media/app-pro-radar.webp",
    alt: "Homeowner intent list showing repeat CMA visits",
  },
];

export function DayTimeline() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="day" className="relative bg-[#F4F2EE] px-6 py-28 text-ink md:py-36">
      <div className="grid-bg-light pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_30%)]" />
      <div className="relative mx-auto max-w-[1200px]">
        <Reveal className="max-w-[720px]">
          <Eyebrow dark={false}>A day with Koqi</Eyebrow>
          <h2 className="headline mt-5 text-4xl md:text-[56px]">
            From the first push
            <br />
            <span className="text-ink/40">to the listing appointment.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_420px] lg:gap-24">
          <ol className="relative">
            <div className="absolute bottom-6 left-[5px] top-3 hidden w-px bg-ink/10 lg:block" aria-hidden="true" />
            {steps.map((s, i) => (
              <li
                key={s.time}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-i={i}
                className="relative lg:flex lg:min-h-[78vh] lg:items-center lg:pl-12"
              >
                <span
                  className={`absolute left-0 top-1/2 hidden h-[11px] w-[11px] -translate-y-1/2 rounded-full border-2 transition-colors duration-500 lg:block ${
                    active === i ? "border-[#2A9D8F] bg-[#2A9D8F]" : "border-ink/20 bg-[#F4F2EE]"
                  }`}
                  aria-hidden="true"
                />
                <div
                  className={`mb-20 transition-opacity duration-500 lg:mb-0 ${active === i ? "lg:opacity-100" : "lg:opacity-35"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="label text-ink">{s.time}</span>
                    <span className="h-px w-6 bg-ink/20" />
                    <span className="label text-[#1C7A6E]">{s.tag}</span>
                  </div>
                  <h3 className="headline mt-4 text-[30px] md:text-[40px]">{s.title}</h3>
                  <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-ink/60">{s.body}</p>
                  <div className="mt-10 lg:hidden">
                    <Phone src={s.src} alt={s.alt} className="mx-auto w-[250px]" />
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-330px)]">
              <Phone src={steps[active].src} alt={steps[active].alt} className="mx-auto w-[300px]" />
              <div className="mt-6 flex justify-center gap-1.5" aria-hidden="true">
                {steps.map((_, i) => (
                  <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-ink" : "w-1.5 bg-ink/20"}`} />
                ))}
              </div>
              <p className="label mt-4 text-center text-[10px] text-ink/35">Sample data</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
