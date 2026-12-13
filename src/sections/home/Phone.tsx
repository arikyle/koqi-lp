"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ease } from "./Reveal";

export function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative rounded-[46px] bg-[#1b1e1e] p-[9px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)_inset]">
        <div className="relative overflow-hidden rounded-[38px] bg-white" style={{ aspectRatio: "660 / 1428" }}>
          <AnimatePresence mode="sync" initial={false}>
            <motion.img
              key={src}
              src={src}
              alt={alt}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease }}
              className="absolute inset-0 h-full w-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute left-1/2 top-[10px] h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}
