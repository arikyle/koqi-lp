"use client";

import { useState } from "react";
import { faqPageSchema } from "@/lib/schema";

const faqs = [
  {
    question: "What is Koqi and how does it work?",
    answer:
      "Koqi is a prospecting app for listing agents. It reads your CRM, recent sales near your homeowners and the CMAs you have shared, and each morning hands you up to three homeowners worth calling, with the reason and an opener. Your CMAs, contacts and follow-ups live in the same place, and Koqi AI prepares the work. Nothing is sent until you approve it.",
  },
  {
    question: "What is CRM X-Ray?",
    answer:
      "CRM X-Ray is the first thing you see after your contacts come in. Koqi sorts the whole list into people worth calling (a nearby sale, a past client with years of equity, a warm lead gone quiet), people it needs one more fact about, and noise like vendors and do-not-contacts. Then it gives you three calls to start with.",
  },
  {
    question: "What is the morning brief?",
    answer:
      "A push at 8 AM on weekdays (you can change the time or pause it) with up to three ranked calls. It checks your CRM commitments and appointments, homes that just sold near your homeowners, and activity on CMAs you shared. Each call comes with the reason and a suggested opener.",
  },
  {
    question: "Will I know when a homeowner opens my CMA?",
    answer:
      "Yes. Shared CMAs are live links. When a homeowner opens one again or tests a list price on the net proceeds slider, it shows up in your brief. The report tells homeowners about this activity, and they can opt out from the report itself.",
  },
  {
    question: "What is the ACCS score?",
    answer:
      "ACCS stands for Agent Competency & Calibration Score. It is one number built from how your pricing holds up against verified sale prices. It reflects your current form, not a result from years ago, and it cannot be bought or inflated. Agents use it in listing presentations as proof they price homes right.",
  },
  {
    question: "What is the CMA tool?",
    answer:
      "Koqi's CMA (Comparative Market Analysis) walks you from the subject property to a client-ready report: recent comparable sales, your read of the home, a value you can explain, and pricing positions for the conversation. Share it as a live link or a branded PDF. Each finished CMA also builds your pricing record.",
  },
  {
    question: "Which CRMs does Koqi integrate with?",
    answer:
      "Koqi connects to Follow Up Boss and Lofty. Contacts, deals, notes, and call logs sync into Koqi on a schedule, one way: Koqi never writes back to your CRM. You can also connect Google, Google Calendar and Microsoft for email and scheduling. More integrations are coming.",
  },
  {
    question: "Can I put my own branding on CMA reports?",
    answer:
      "Yes. Individual agents can apply their own branding to every CMA report. Brokerages get brand kits that put their identity on every report their agents send, plus shared templates to keep the whole roster on message. Reports can be shared as a live link or exported as a polished PDF.",
  },
  {
    question: "What does Koqi AI do?",
    answer:
      "Koqi AI works from your contacts, deals, notes and live market data. It finds the next conversation worth having, turns a voice note into a CMA and a follow-up, drafts outreach in your voice and preps appointments. Anything that leaves your account, like an email or a calendar invite, waits as a draft until you approve it.",
  },
  {
    question: "How do pricing estimates work?",
    answer:
      "You give your price opinion on real homes in your market. When a home sells, Koqi compares your call to the sale price and adds it to your record. It turns work you already do into practice, and into proof.",
  },
  {
    question: "Is Koqi free to use?",
    answer:
      "Koqi is completely free during the public beta. Your ACCS score starts building from day one, so early access members get a head start on establishing their performance profile. Post-launch pricing will be role-based, with separate tiers for individual agents and brokerages.",
  },
  {
    question: "How does Koqi help brokerages?",
    answer:
      "Koqi gives brokerages visibility into agent pricing skill, not only deal volume. Track ACCS trends across your team, identify coaching opportunities before they become attrition, and build a recruiting pitch backed by performance data your competitors can't match.",
  },
  {
    question: "What markets does Koqi cover?",
    answer:
      "Koqi is launching in California markets first, with ZIP-level performance data across the state. The platform is built to scale nationally, and new markets are added based on demand from the beta waitlist. Join early access to register interest in your market.",
  },
  {
    question: "How is Koqi different from a real estate CRM?",
    answer:
      "A CRM stores your contacts. Koqi tells you which of them to call today and why: a sale on their street, years of equity, a CMA they keep opening. Keep Follow Up Boss or Lofty. Koqi reads from it and never writes back.",
  },
  {
    question: "Can I use my ACCS score for recruiting or marketing?",
    answer:
      "Yes. A high ACCS score is a verified credential. Agents can share their score with prospective clients and brokerages as proof of pricing expertise. Brokerages can use team ACCS data in recruiting materials to attract top talent. It's the first real estate performance metric that's independently verifiable.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F4F2EE] px-6 py-28 md:py-32" id="faq">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="label flex items-center gap-2 text-ink/50">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#3DBFAE]" aria-hidden="true" />
            Questions
          </p>
          <h2 className="headline mt-5 text-4xl text-ink md:text-[48px]">
            What agents ask first.
          </h2>
          <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed text-ink/55">
            Anything else, write to{" "}
            <a href="mailto:hello@koqi.ai" className="text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
              hello@koqi.ai
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-ink/10 border-y border-ink/10" role="list">
          {faqs.map((faq, i) => (
            <div key={i} role="listitem">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i ? "true" : "false"}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
                className="flex w-full items-center justify-between py-5 text-left text-[17px] font-medium text-ink transition-colors hover:text-ink/70"
              >
                <span>{faq.question}</span>
                <span className="ml-4 text-muted" aria-hidden="true">
                  {openIndex === i ? "−" : "+"}
                </span>
              </button>

              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                className="overflow-hidden transition-all duration-300"
                style={{
                  maxHeight: openIndex === i ? "480px" : "0",
                  opacity: openIndex === i ? 1 : 0,
                }}
              >
                <p className="pb-6 pr-8 text-[15px] leading-relaxed text-ink/60">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema(faqs)),
        }}
      />
    </section>
  );
}
