import { Nav } from "@/components/Nav";
import { Hero } from "@/sections/home/Hero";
import { Signals } from "@/sections/home/Signals";
import { DayTimeline } from "@/sections/home/DayTimeline";
import { XRay } from "@/sections/home/XRay";
import { StreetBand } from "@/sections/home/StreetBand";
import { SellerCMA } from "@/sections/home/SellerCMA";
import { FarmTrust } from "@/sections/home/FarmTrust";
import { ProofBand } from "@/sections/home/ProofBand";
import { FAQ } from "@/sections/FAQ";
import { Closing } from "@/sections/home/Closing";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Signals />
        <DayTimeline />
        <StreetBand />
        <XRay />
        <SellerCMA />
        <FarmTrust />
        <ProofBand />
        <FAQ />
        <Closing />
      </main>
    </>
  );
}
