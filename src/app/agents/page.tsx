import { Nav } from "@/components/Nav";
import { PageHero } from "@/sections/home/PageHero";
import { Signals } from "@/sections/home/Signals";
import { DayTimeline } from "@/sections/home/DayTimeline";
import { XRay } from "@/sections/home/XRay";
import { FeatureRow } from "@/sections/home/FeatureRow";
import { SellerCMA } from "@/sections/home/SellerCMA";
import { FarmTrust } from "@/sections/home/FarmTrust";
import { Closing } from "@/sections/home/Closing";

export default function AgentsPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHero
          eyebrow="For listing agents"
          title="The sellers are in your phone."
          dim="Koqi finds them."
          body="Koqi reads your contacts against recent local sales every morning and hands you the homeowners worth calling today: a sale on their street, years of equity, a CMA they keep opening. You get the reason and the opener. You make the call."
          video={{ src: "/media/hero.mp4", poster: "/media/hero-poster.jpg" }}
          secondary={{ label: "See a day with Koqi", href: "#day" }}
        />
        <Signals />
        <DayTimeline />
        <XRay />
        <FeatureRow
          dark
          eyebrow="Market context"
          title="Walk in knowing the street."
          dim="Not just the house."
          body="Before a listing appointment, pull up the ZIP: how fast homes are selling, how prices sit against asking, and where negotiation leverage is shifting. The talking points a seller remembers."
          points={[
            ["Pricing pressure", "How recent sales landed against list price."],
            ["Negotiation leverage", "Who has the upper hand in this market, and why."],
          ]}
          shots={[
            { src: "/media/screen-market-perspective.webp", alt: "Market perspective for a ZIP code" },
            { src: "/media/screen-market-negotiation.webp", alt: "Negotiation leverage for a ZIP code" },
          ]}
        />
        <SellerCMA />
        <FarmTrust />
        <Closing />
      </main>
    </>
  );
}
