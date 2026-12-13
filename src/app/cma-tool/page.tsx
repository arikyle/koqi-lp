import { Nav } from "@/components/Nav";
import { PageHero } from "@/sections/home/PageHero";
import { SellerCMA } from "@/sections/home/SellerCMA";
import { FeatureRow, CardGrid } from "@/sections/home/FeatureRow";
import { Closing } from "@/sections/home/Closing";

export default function CmaToolPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHero
          eyebrow="Seller CMA"
          title="A CMA the seller"
          dim="keeps opening."
          body="Koqi walks you from the subject property to a client-ready report: comps that hold up, your read of the home, a value you can explain and pricing positions for the conversation. Then it tells you when the seller comes back to it."
          image="/media/property-exterior.jpg"
          secondary={{ label: "Try the slider", href: "#try" }}
        />
        <div id="try">
          <SellerCMA />
        </div>
        <FeatureRow
          dark
          eyebrow="01 · Comp selection"
          title="Comps you can defend."
          dim="Each one explained."
          body="Koqi picks the sales that truly compare and shows why each one is there. Swap any of them, add your own read of the home, and every adjustment stays in dollars a seller can follow."
          shots={[
            { src: "/media/screen-cma-comp-detail.webp", alt: "Comparable sale with adjustments" },
            { src: "/media/screen-cma-value-evidence.webp", alt: "Value evidence chart" },
          ]}
        />
        <FeatureRow
          flip
          eyebrow="02 · Market context"
          title="Adjustments that move."
          dim="With the market, this month."
          body="Supply, pace and what homes are selling for against list price, in plain view. Your adjustments follow what the market is doing this month, not what a static table said last quarter."
          shots={[
            { src: "/media/screen-cma-market-context.webp", alt: "Market context for the subject" },
            { src: "/media/screen-cma-market-position.webp", alt: "Market position of the subject" },
          ]}
        />
        <FeatureRow
          dark
          eyebrow="03 · Pricing positions"
          title="Three ways to price it."
          dim="One conversation."
          body="Conservative, market and aspirational positions, each with the trade-offs in time on market, so the seller makes an informed decision and you walk out with a price you both understand."
          shots={[
            { src: "/media/screen-cma-estimate.webp", alt: "Pricing positions" },
            { src: "/media/screen-cma-report.webp", alt: "Branded CMA report" },
          ]}
        />
        <CardGrid
          eyebrow="What makes it different"
          title="Built for the kitchen table."
          dim="Not the filing cabinet."
          items={[
            ["Live link or PDF", "Share a live page in your branding, or export a polished PDF."],
            ["Net proceeds built in", "Sellers test a list price and see what they would walk away with."],
            ["You know when they look", "Reopens and slider moves show up in your morning brief."],
            ["Connected to your pipeline", "Run a CMA and Koqi links it to the Follow Up Boss contact. No double entry."],
          ]}
        />
        <Closing
          title="Your next CMA takes ten minutes."
          dim="The seller keeps it for weeks."
          image="/media/property-twilight.jpg"
        />
      </main>
    </>
  );
}
