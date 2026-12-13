import { Nav } from "@/components/Nav";
import { PageHero } from "@/sections/home/PageHero";
import { FeatureRow, CardGrid } from "@/sections/home/FeatureRow";
import { Signals } from "@/sections/home/Signals";
import { Closing } from "@/sections/home/Closing";

const DEMO = "https://form.typeform.com/to/d7BbovyW";

export default function BrokeragesPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHero
          eyebrow="For brokerages"
          title="You know who's busy."
          dim="See who's getting better."
          body="Koqi gives every agent on your roster a morning call list built from their own CRM, and gives you a clear view of where the next listings are coming from and who is improving."
          video={{ src: "/media/brokerage.mp4", poster: "/media/brokerage-poster.jpg" }}
          primary={{ label: "Request a brokerage demo", href: DEMO }}
          secondary={{ label: "How it works for agents", href: "/agents" }}
        />
        <CardGrid
          eyebrow="The visibility gap"
          title="CRMs track what happened."
          dim="Koqi shows what's coming."
          items={[
            ["A call list for every agent", "Each agent gets up to three homeowners worth calling every weekday, with the reason and an opener."],
            ["Coaching with specifics", "See which agents are improving and the exact skill each one needs to work on, instead of saying \"prospect more.\""],
            ["Recruit on proof", "Show recruits how your brokerage develops talent with performance data, not just splits and promises."],
            ["Your brand on every CMA", "Brand kits put your identity on every CMA your agents share, as a live link or a PDF."],
          ]}
        />
        <Signals />
        <FeatureRow
          eyebrow="Brokerage dashboard"
          title="See every agent."
          dim="Know who's growing."
          body="Team rankings and performance analytics show who is pricing well, who is slipping and where to focus coaching this week. Top agents see their skill recognized, not just their volume."
          points={[
            ["Team rankings", "The roster, ranked on skill and current form."],
            ["Agent detail", "Each agent's strengths and gaps in one view."],
          ]}
          shots={[
            { src: "/media/screen-agents-list.webp", alt: "Team rankings" },
            { src: "/media/screen-agent-details.webp", alt: "Agent detail with performance breakdown" },
          ]}
        />
        <FeatureRow
          dark
          flip
          eyebrow="Command center"
          title="One view of the roster."
          dim="Built from their real work."
          body="Follow Up Boss and Lofty sync in one direction, so agents keep working where they work. Koqi never writes back to your CRM, and nothing is sent without the agent's approval."
          shots={[
            { src: "/media/screen-command-center.webp", alt: "Brokerage command center" },
            { src: "/media/app-performance.webp", alt: "Performance analytics" },
          ]}
        />
        <Closing
          title="Give your agents a reason to call."
          dim="Every morning."
          body="See it with your roster in mind. We will walk you through a live demo."
          secondary={{ label: "Email hello@koqi.ai", href: "mailto:hello@koqi.ai" }}
          image="/media/property-exterior.jpg"
        />
      </main>
    </>
  );
}
