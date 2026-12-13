import { Nav } from "@/components/Nav";
import { Hero } from "@/sections/Hero";
import { Tension } from "@/sections/Tension";
import { Conversation } from "@/sections/Conversation";
import { CMA } from "@/sections/CMA";
import { XRay, MorningBrief, VoiceCapture } from "@/sections/ProspectingLoop";
import { ACCSScore } from "@/sections/ACCSScore";

import { FollowUpBoss } from "@/sections/FollowUpBoss";
import { Territory } from "@/sections/Territory";
import { Brokerage } from "@/sections/Brokerage";

import { Proof } from "@/sections/Proof";
import { HowItWorks } from "@/sections/HowItWorks";
import { FAQ } from "@/sections/FAQ";
import { FinalCTA } from "@/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Tension />
        <Conversation />
        <XRay />
        <MorningBrief />
        <VoiceCapture />
        <CMA />
        <Territory />
        <FollowUpBoss />
        <ACCSScore />
        <Proof />
        <Brokerage />
        <HowItWorks />
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}
