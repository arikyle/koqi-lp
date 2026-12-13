"use client";

import { PhoneFeature } from "@/sections/PhoneFeature";

// Screens are from the current app with fictional sample people and addresses.

export function XRay() {
  return (
    <PhoneFeature
      id="xray"
      eyebrow="Day one · CRM X-Ray"
      title="Five minutes in, you know who to call."
      body="Connect your CRM and Koqi reads every contact against MLS sales near their home, their history with you and how long they have gone quiet. It sets vendors, do-not-contacts and records with nothing to go on aside and gives you three calls to start with."
      points={[
        { label: "The real opportunities, counted", desc: "Nearby sales, past clients with years of equity, warm leads that went cold." },
        { label: "The noise, swept aside", desc: "Vendors, do-not-contact and records missing what Koqi needs." },
        { label: "What is missing, asked plainly", desc: "One question per contact, like a home address, so Koqi can watch their street." },
      ]}
      screens={[
        { src: "/media/app-pro-xray.webp", alt: "CRM X-Ray: 2,480 contacts sorted into 62 worth calling, with three calls to start with" },
        { src: "/media/app-pro-home.webp", alt: "Koqi home with a suggested call and a Get a listing appointment starting point" },
      ]}
      interval={4200}
    />
  );
}

export function MorningBrief() {
  return (
    <PhoneFeature
      id="morning-brief"
      dark
      flip
      eyebrow="Every weekday · 8 AM"
      title="Three calls. The reason for each. Before your coffee."
      body="Each morning Koqi checks your CRM, recent MLS closings near your homeowners and who opened your shared CMAs. Your brief arrives as a push with up to three ranked calls, the reason each one matters today and an opener you can say out loud."
      points={[
        { label: "Neighbor just sold", desc: "A home closed near one of your homeowners. Koqi tells you which one, how close and how recently." },
        { label: "Equity check-ins", desc: "Past clients who bought years ago and have not heard from you in months." },
        { label: "One tap when it works", desc: "Booked an appointment? Tap it. Koqi keeps score of what actually led somewhere." },
      ]}
      screens={[
        { src: "/media/app-pro-brief.webp", alt: "Morning brief with ranked calls: Maya Lin about a nearby sale, an equity check-in with David Chen" },
        { src: "/media/app-pro-neighbor.webp", alt: "Neighbor just sold: a home closed 0.2 miles from Maya Lin's home 3 days ago, with a suggested opener" },
      ]}
      interval={4200}
    />
  );
}

export function VoiceCapture() {
  return (
    <PhoneFeature
      id="voice"
      eyebrow="After the conversation"
      title="Sixty seconds in the car. CMA started."
      body="Leave the appointment, tap the mic and talk. Koqi pulls the name, address, upgrades and timeline out of what you said, sets the follow-up and starts the seller CMA. You check every field before anything is saved."
      points={[
        { label: "Talk the way you talk", desc: "“Just left the Lins. Kitchen redone in 2022, moving in spring. CMA tomorrow at nine.”" },
        { label: "Logged where it belongs", desc: "The note goes on the contact. The reminder goes on your calendar." },
        { label: "You review it first", desc: "Nothing is logged and no CMA starts until you confirm the details." },
      ]}
      screens={[
        { src: "/media/app-pro-voice.webp", alt: "Voice to CMA and follow-up: a spoken recap turned into homeowner, address, condition notes, timeline and a 9 AM reminder" },
      ]}
    />
  );
}
