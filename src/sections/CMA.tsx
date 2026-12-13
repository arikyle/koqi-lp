"use client";

import { motion } from "framer-motion";
import { IPhoneFrame } from "@/components/IPhoneFrame";

const ease = [0.22, 1, 0.36, 1] as const;

const centerScreens = [
  { src: "/media/app-pro-cma-net.webp", alt: "Shared CMA for 1482 Harbor View Dr: estimated value of $1,945,000 with a price slider and illustrative net proceeds" },
];

const leftScreens = [
  { src: "/media/app-pro-cma-value.webp", alt: "Shared CMA decision brief with estimated value, range and recommended list price" },
];

const rightScreens = [
  { src: "/media/app-pro-radar.webp", alt: "Homeowner intent radar: net proceeds explored on 1482 Harbor View Dr, with a suggested opener" },
];

const features = [
  {
    title: "A link the seller keeps opening",
    body: "Share the CMA as a live link. The homeowner drags the price and watches their estimated net proceeds change, from their couch.",
  },
  {
    title: "You know when they look",
    body: "When a homeowner opens the report again or works the slider, it shows up in your morning brief with an opener. Homeowners can opt out.",
  },
  {
    title: "Comps you can defend",
    body: "Koqi picks the sales that truly compare and shows why each one is there. Keep them, swap them, add your own read of the home.",
  },
  {
    title: "Your brand, your number",
    body: "Reports go out in your branding as a live link or a PDF. The number is always one you can explain.",
  },
];

export function CMA() {
  return (
    <section id="cma" className="bg-[#0A0A0A] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="inline-block rounded-full border border-accent/40 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-accent">
            Seller CMA
          </span>

          <h2 className="mt-6 font-display text-[28px] leading-snug text-white sm:text-4xl md:text-[48px] md:leading-tight">
            A CMA the seller keeps opening.
          </h2>

          <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-white/60">
            Every CMA you share is a live page, not a PDF that gets filed.
            Sellers see their value, test a list price and see what they
            would walk away with. When they come back to it, you hear about
            it the next morning, with the reason to call.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="mt-16 flex items-end justify-center gap-0 md:gap-4"
        >
          <div className="hidden -rotate-6 translate-y-6 opacity-80 md:block" style={{ transform: "rotate(-6deg) translateY(24px) scale(0.85)" }}>
            <IPhoneFrame screens={leftScreens} interval={4500} />
          </div>
          <div className="relative z-10">
            <IPhoneFrame screens={centerScreens} interval={3500} />
          </div>
          <div className="hidden rotate-6 translate-y-6 opacity-80 md:block" style={{ transform: "rotate(6deg) translateY(24px) scale(0.85)" }}>
            <IPhoneFrame screens={rightScreens} interval={5000} />
          </div>
        </motion.div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 md:gap-12 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease }}
            >
              <h3 className="font-display text-xl text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/50">
                {feature.body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="mt-16"
        >
          <a
            href="/cma-tool"
            className="inline-block rounded-full border-2 border-white/30 px-8 py-3.5 text-base font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            Run your first CMA
          </a>
        </motion.div>
      </div>
    </section>
  );
}
