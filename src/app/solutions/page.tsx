import { Nav } from "@/components/Nav";
import { PageHero } from "@/sections/home/PageHero";
import { FeatureRow } from "@/sections/home/FeatureRow";
import { Closing } from "@/sections/home/Closing";

const tour = [
  ["Koqi AI", "#ai"],
  ["Seller CMA", "#cma"],
  ["Market", "#market"],
  ["CRM", "#crm"],
  ["Farms", "#farms"],
  ["Campaigns", "#campaigns"],
];

export default function SolutionsPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHero
          eyebrow="The product"
          title="One app."
          dim="The whole path to a listing."
          body="Your contacts, CMAs, market and outreach live in one place, and Koqi AI works across all of it. Ask for what you need. The work arrives prepared, for you to approve."
          image="/media/property-twilight.jpg"
          secondary={{ label: "Take the tour", href: "#ai" }}
        >
          <nav aria-label="Product tour" className="panel grid grid-cols-2 gap-px overflow-hidden rounded-[22px] bg-white/[0.06]">
            {tour.map(([label, href], i) => (
              <a key={href} href={href} className="group bg-[#151311]/90 p-5 transition-colors hover:bg-[#1C1917]">
                <span className="label text-white/35">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-6 flex items-center justify-between text-[17px] font-medium text-white">
                  {label}
                  <span className="text-white/30 transition-colors group-hover:text-[#38BDF8]" aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </nav>
        </PageHero>

        <FeatureRow
          id="ai"
          eyebrow="Koqi AI"
          title="Three calls worth making today."
          dim="Already prepared."
          body="Every weekday at 8 AM, Koqi AI checks your contacts against recent local sales and the CMAs you have shared, then hands you up to three calls with the reason and an opener. Ask it anything in between. Nothing leaves your account without your approval."
          points={[
            ["Ask in plain words", "\"Get me a listing appointment this week\" returns a plan."],
            ["Drafts, not sends", "Email, CMA and follow-up wait for your approval."],
          ]}
          shots={[
            { src: "/media/app-pro-home.webp", alt: "Koqi AI home with suggested next steps" },
            { src: "/media/app-pro-brief.webp", alt: "Morning brief with ranked calls" },
          ]}
        />
        <FeatureRow
          id="cma"
          dark
          flip
          eyebrow="Seller CMA"
          title="A CMA you can defend."
          dim="In any living room."
          body="Koqi walks you through the valuation, scores every comp by relevance and applies market-aware adjustments in dollars a seller can follow. Share it as a live link where sellers test a list price and see their net proceeds, or export a branded PDF."
          points={[
            ["Every comp explained", "Why it was picked, and what it adds or takes away."],
            ["Live net proceeds", "Sellers drag the price and see what they keep."],
          ]}
          shots={[
            { src: "/media/app-pro-cma-net.webp", alt: "Live CMA with net proceeds slider" },
            { src: "/media/app-pro-cma-value.webp", alt: "CMA decision brief with value range" },
          ]}
        />
        <FeatureRow
          id="market"
          eyebrow="Market intelligence"
          title="Know the ZIP cold."
          dim="Before you walk in."
          body="Pull up a ZIP before a listing appointment and see buyer leverage, the median asking price, listings with price cuts, average market time and the housing mix. A living view that shifts when the market does."
          shots={[
            { src: "/media/screen-market-perspective.webp", alt: "ZIP market perspective" },
            { src: "/media/screen-market-price-detail.webp", alt: "ZIP price detail" },
          ]}
        />
        <FeatureRow
          id="crm"
          dark
          flip
          eyebrow="CRM"
          title="Your whole pipeline."
          dim="From stranger to closing."
          body="Connect Follow Up Boss or Lofty and your contacts, deals, notes and call logs come in on a schedule, one way. Koqi never writes back to your CRM. Ask where to prospect next and it reads your whole pipeline to answer."
          points={[
            ["Works with", "Follow Up Boss, Lofty, Gmail, Google Calendar and iPhone contacts."],
            ["One-tap outcomes", "Tap Booked appt when a call lands, so you see what works."],
          ]}
          shots={[
            { src: "/media/app-contacts.webp", alt: "Contacts list" },
            { src: "/media/app-pipeline.webp", alt: "Pipeline by stage" },
          ]}
        />
        <FeatureRow
          id="farms"
          eyebrow="Farms"
          title="Start with the doors"
          dim="most likely to open."
          body="Draw the neighborhood you want to own, or upload the list from your title rep. Koqi ranks every home by how long the owners have held it, whether they live there and what has sold nearby, then turns the top of the list into a mailer file or a walking route."
          shots={[
            { src: "/media/app-farm-areas.webp", alt: "Draw a farm area" },
            { src: "/media/app-find-business.webp", alt: "Find new business from a list" },
          ]}
        />
        <FeatureRow
          id="campaigns"
          dark
          flip
          eyebrow="Campaigns"
          title="Outreach with substance."
          dim="Not mail merge."
          body="Koqi drafts letters and emails backed by real property data and market context. Choose a farm area or a list and Koqi tailors the message to each person. Campaigns go out through your connected Gmail after you review them. Unsubscribes are always honored."
          shots={[{ src: "/media/app-leads.webp", alt: "Campaign audience and leads" }]}
        />
        <Closing />
      </main>
    </>
  );
}
