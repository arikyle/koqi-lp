"use client";

import { motion } from "framer-motion";
import { IPhoneFrame } from "@/components/IPhoneFrame";

const ease = [0.22, 1, 0.36, 1] as const;

type Point = { label: string; desc: string };

interface PhoneFeatureProps {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  points: Point[];
  screens: { src: string; alt: string }[];
  dark?: boolean;
  flip?: boolean;
  cta?: { href: string; label: string };
  interval?: number;
}

// One step of the prospecting loop: copy on one side, the real app screen on the other.
export function PhoneFeature({ id, eyebrow, title, body, points, screens, dark = false, flip = false, cta, interval }: PhoneFeatureProps) {
  const ink = dark ? "text-white" : "text-ink";
  const soft = dark ? "text-white/65" : "text-ink/80";
  const muted = dark ? "text-white/55" : "text-muted";

  return (
    <section id={id} className={`${dark ? "bg-[#0A0A0A]" : "bg-stone-bg"} px-6 py-24 md:py-32`}>
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, ease }}
            className={flip ? "md:order-2" : undefined}
          >
            <p className={`text-xs font-medium uppercase tracking-[0.2em] ${muted}`}>{eyebrow}</p>
            <h2 className={`mt-5 font-display text-[28px] leading-snug sm:text-4xl md:text-[48px] md:leading-tight ${ink}`}>
              {title}
            </h2>

            <p className={`mt-8 text-lg leading-relaxed ${soft}`}>{body}</p>

            <div className="mt-10 space-y-6">
              {points.map((point, i) => (
                <motion.div
                  key={point.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease }}
                >
                  <p className={`text-base font-medium ${ink}`}>{point.label}</p>
                  <p className={`mt-1 text-base ${muted}`}>{point.desc}</p>
                </motion.div>
              ))}
            </div>

            {cta && (
              <div className="mt-10">
                <a
                  href={cta.href}
                  className={
                    dark
                      ? "inline-block rounded-full border-2 border-white/30 px-8 py-3.5 text-base font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
                      : "inline-block rounded-full bg-accent px-8 py-3.5 text-base font-medium text-white transition-opacity hover:opacity-90"
                  }
                >
                  {cta.label}
                </a>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className={`flex items-center justify-center ${flip ? "md:order-1" : ""}`}
          >
            <IPhoneFrame screens={screens} interval={interval} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
