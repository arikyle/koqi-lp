"use client";

import { motion } from "framer-motion";
import { ease } from "./Reveal";
import { BgVideo } from "./BgVideo";
import { AppleIcon } from "@/components/AppStoreBadge";

const APP_STORE_URL = "https://apps.apple.com/app/koqi/id6761737958";

export function PageHero({
  eyebrow,
  title,
  dim,
  body,
  video,
  image,
  primary = { label: "Download for iPhone", href: APP_STORE_URL, apple: true },
  secondary,
  children,
}: {
  eyebrow: string;
  title: string;
  dim?: string;
  body: string;
  video?: { src: string; poster: string };
  image?: string;
  primary?: { label: string; href: string; apple?: boolean };
  secondary?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  const hasMedia = Boolean(video || image);
  return (
    <section className="relative overflow-hidden bg-[#0C0A09] text-white">
      {video && (
        <div className="absolute inset-0">
          <BgVideo src={video.src} poster={video.poster} />
        </div>
      )}
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      {hasMedia && (
        <>
          <div className="absolute inset-0 bg-[#0C0A09]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0A09] via-[#0C0A09]/70 to-[#0C0A09]/20" />
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0C0A09] to-transparent" />
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      {!hasMedia && (
        <div
          className="pointer-events-none absolute -right-40 top-10 h-[640px] w-[640px] rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(14,165,233,0.35), transparent 65%)" }}
        />
      )}
      <div
        className={`relative mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-24 pt-36 md:pb-32 md:pt-44 ${
          children ? "lg:grid-cols-[1.05fr_1fr]" : ""
        }`}
      >
        <div className="max-w-[680px]">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease }}
            className="label flex items-center gap-2 text-white/55"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="headline mt-6 text-[42px] sm:text-6xl lg:text-[72px]"
          >
            {title}
            {dim && (
              <>
                <br />
                <span className="text-white/50">{dim}</span>
              </>
            )}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-7 max-w-[540px] text-lg leading-relaxed text-white/65"
          >
            {body}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={primary.href}
              {...(primary.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-white/90"
            >
              {primary.apple && <AppleIcon className="h-[18px] w-[18px]" />}
              {primary.label}
            </a>
            {secondary && (
              <a
                href={secondary.href}
                className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-[15px] font-medium text-white/85 transition-colors hover:border-white/30 hover:text-white"
              >
                {secondary.label}
              </a>
            )}
          </motion.div>
        </div>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
