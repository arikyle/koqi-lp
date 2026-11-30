"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

function WordReveal({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const words = children.split(" ");

  return (
    <motion.p
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0.15 },
            visible: { opacity: 1 },
          }}
          transition={{
            duration: 0.4,
            delay: i * 0.03,
            ease,
          }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

const paragraphs = [
  "Your CRM stores names. Your MLS shows listings. Your inbox holds the follow-ups you meant to send.",
  "None of it tells you what to do next. Koqi reads all of it, picks the next step, prepares the work, and hands it to you to approve.",
];

export function Tension() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-stone-bg px-6 py-24 md:py-0">
      <div className="max-w-[720px]">
        <motion.h2
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease }}
          className="font-display text-4xl leading-snug text-ink md:text-[56px] md:leading-tight"
        >
          The industry keeps handing agents more dashboards. What wins clients is showing up prepared.
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-10 h-px origin-left bg-stone-300"
        />

        <div className="mt-[72px] space-y-6 text-xl leading-relaxed text-ink">
          {paragraphs.map((text, i) => (
            <WordReveal key={i}>{text}</WordReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
