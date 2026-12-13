"use client";

import { motion } from "framer-motion";
import { IPhoneFrame } from "@/components/IPhoneFrame";

const ease = [0.22, 1, 0.36, 1] as const;

const leftScreens = [
  { src: "/media/app-farm-areas.webp", alt: "Farm areas: draw the neighborhood you want to prospect on an aerial map" },
  { src: "/media/screen-market-perspective.webp", alt: "Market geography showing perspective signal by ZIP with heat map overlay" },
  { src: "/media/screen-market-negotiation.webp", alt: "Market geography showing negotiation pressure by ZIP" },
];

const rightScreens = [
  { src: "/media/app-find-business.webp", alt: "Find new business: choose a farm area or the agent network to see its people" },
  { src: "/media/screen-market-decision.webp", alt: "Decision brief showing buyer leverage score of 60 with market statistics" },
  { src: "/media/screen-market-price-detail.webp", alt: "Price context showing housing mix breakdown by property type" },
];

export function Territory() {
  return (
    <section className="bg-stone-bg px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease }}
          className="text-center"
        >
          <h2 className="font-display text-[28px] leading-snug text-ink sm:text-4xl md:text-[48px] md:leading-tight">
            Working a farm? Start with the doors most likely to open.
          </h2>

          <p className="mx-auto mt-8 max-w-[640px] text-lg leading-relaxed text-ink/80">
            Draw the neighborhood you want to own, or upload the list from your
            title rep. Koqi ranks the homes by how long the owners have held
            them, whether they live there and what has sold nearby, then turns
            the top of the list into a mailer file or a walking route.
          </p>

          <p className="mt-4 text-lg font-medium text-ink">
            Every ranked home shows its reasons. No black box.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="mt-16 flex items-end justify-center gap-6 md:gap-10"
        >
          <div style={{ transform: "rotate(-4deg) translateY(12px)" }}>
            <IPhoneFrame screens={leftScreens} interval={4000} />
          </div>
          <div className="hidden md:block" style={{ transform: "rotate(4deg) translateY(12px)" }}>
            <IPhoneFrame screens={rightScreens} interval={4500} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
