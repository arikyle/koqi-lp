"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type Scenario = {
  ask: string;
  answer: string;
  cardTitle: string;
  items: { text: string; state: "ready" | "you" }[];
  action: string;
  done: string;
};

// Sample conversations. Names, addresses and counts are illustrative.
const scenarios: Scenario[] = [
  {
    ask: "Get me a listing appointment this week.",
    answer: "Start with Maya Lin. A home closed 0.2 miles from her house on Friday.",
    cardTitle: "Call Maya Lin today",
    items: [
      { text: "Why now: the sale on her street, and what it means for her value", state: "ready" },
      { text: "A one-line opener you can say on the phone", state: "ready" },
      { text: "Seller CMA for 1482 Harbor View Dr, ready to share", state: "ready" },
    ],
    action: "Call Maya",
    done: "Call logged. Follow-up set for Thursday.",
  },
  {
    ask: "I just left the Lins. Kitchen redone, moving in spring.",
    answer: "Got it. I pulled the details out of your note. Check them before I save anything.",
    cardTitle: "Voice note to CMA and follow-up",
    items: [
      { text: "Contact, address and timeline filled in from your note", state: "ready" },
      { text: "Seller CMA started with the 2022 kitchen remodel", state: "ready" },
      { text: "Your read of the home's condition", state: "you" },
    ],
    action: "Add my read",
    done: "CMA rebuilt around your read. Reminder set for 9 AM.",
  },
  {
    ask: "Did anyone open my CMAs this week?",
    answer: "Devon opened the Bayside CMA three times and moved the price slider twice.",
    cardTitle: "Devon Ortiz is looking at the numbers",
    items: [
      { text: "What he looked at, and when", state: "ready" },
      { text: "A short check-in that offers an exact net sheet", state: "ready" },
      { text: "Goes out only after you review it", state: "you" },
    ],
    action: "Review and send",
    done: "Sent from your Gmail. Replies come back to you.",
  },
];

function Check({ you }: { you: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-medium ${
        you ? "bg-amber-100 text-amber-800" : "bg-accent/15 text-accent"
      }`}
      aria-hidden="true"
    >
      {you ? (
        "!"
      ) : (
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4l2.6 2.6L9 1.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

export function Conversation() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0); // 0 ask, 1 answer, 2 card, 3 approved
  const [touched, setTouched] = useState(false);
  const s = scenarios[active];
  // With animations off the prepared work is simply there.
  const shown = reduced ? Math.max(step, 2) : step;
  const go = (i: number) => {
    setActive(i);
    setStep(0);
  };

  // The exchange plays once in view: the ask, the answer, then the prepared work.
  useEffect(() => {
    if (!inView || reduced) return;
    const a = setTimeout(() => setStep(1), 700);
    const b = setTimeout(() => setStep(2), 1700);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [active, inView, reduced]);

  // Until the visitor picks one, the three mornings rotate on their own.
  useEffect(() => {
    if (!inView || touched || reduced || step < 2) return;
    const t = setTimeout(() => go((active + 1) % scenarios.length), step === 3 ? 2600 : 5200);
    return () => clearTimeout(t);
  }, [inView, touched, reduced, step, active]);

  const dur = reduced ? 0 : 0.45;

  return (
    <section className="bg-[#0A0A0A] px-6 py-24 md:py-36" id="conversation">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            One conversation
          </p>
          <h2 className="mt-6 font-display text-[32px] leading-[1.1] text-white sm:text-5xl md:text-[64px]">
            Ask once.
            <br />
            Your call list is ready.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            Koqi AI works from your contacts, recent local sales and the CMAs you have
            shared. It finds the conversation worth having, prepares it, and
            stops. Nothing goes out until you say so.
          </p>
        </div>

        <div ref={ref} className="mt-14 grid gap-8 md:mt-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <div role="tablist" aria-label="Sample conversations" className="flex flex-col gap-3">
            {scenarios.map((sc, i) => (
              <button
                key={sc.ask}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => {
                  setTouched(true);
                  go(i);
                }}
                className={`group rounded-2xl px-6 py-5 text-left transition-colors duration-300 ${
                  active === i ? "bg-white text-ink" : "bg-white/[0.06] text-white/75 hover:bg-white/[0.12] hover:text-white"
                }`}
              >
                <span className="block font-display text-xl leading-snug md:text-2xl">{sc.ask}</span>
              </button>
            ))}
            <p className="mt-3 text-sm text-white/55">
              Three sample moments. Pick one.
            </p>
          </div>

          <div
            role="tabpanel"
            aria-live="polite"
            className="min-h-[430px] rounded-[28px] bg-[#F7F5F1] p-5 text-ink shadow-[0_40px_120px_rgba(0,0,0,0.5)] sm:p-8 md:min-h-[460px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: reduced ? 1 : 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: reduced ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
                className="flex flex-col gap-4"
              >
                <div className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-ink px-5 py-3 text-base text-white">
                  {s.ask}
                </div>

                {shown >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: dur, ease }}
                    className="flex max-w-[92%] items-start gap-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/Koqi-BW.svg" alt="" width={28} height={28} className="mt-0.5 h-7 w-7 shrink-0" />
                    <p className="text-lg leading-snug">{s.answer}</p>
                  </motion.div>
                )}

                {shown >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: dur, ease }}
                    className="rounded-2xl bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.06)] sm:p-6"
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted">Prepared for you</p>
                    <p className="mt-2 font-display text-xl">{s.cardTitle}</p>
                    <ul className="mt-4 space-y-3">
                      {s.items.map((item, i) => (
                        <motion.li
                          key={item.text}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: dur, delay: reduced ? 0 : 0.15 + i * 0.12, ease }}
                          className="flex items-start gap-3 text-base text-ink/80"
                        >
                          <Check you={item.state === "you" && shown < 3} />
                          <span>
                            {item.text}
                            {item.state === "you" && shown < 3 && (
                              <span className="ml-2 text-sm font-medium text-amber-800">Needs you</span>
                            )}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-6 min-h-[48px]">
                      {shown < 3 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setTouched(true);
                            setStep(3);
                          }}
                          className="rounded-full bg-accent px-6 py-3 text-base font-medium text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
                        >
                          {s.action}
                        </button>
                      ) : (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: dur, ease }}
                          className="flex items-center gap-3 py-3 text-base font-medium text-accent"
                        >
                          <Check you={false} />
                          {s.done}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
