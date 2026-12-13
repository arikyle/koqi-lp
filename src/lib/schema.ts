const SITE_URL = "https://koqi.ai";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Koqi",
    url: SITE_URL,
    logo: `${SITE_URL}/Koqi-Gradient.svg`,
    description:
      "Prospecting app for real estate listing agents. Koqi finds the homeowners worth calling today in an agent's own CRM, with the reason and an opener, and turns conversations into seller CMAs and follow-ups.",
    email: "hello@koqi.ai",
    sameAs: [],
    foundingDate: "2024",
    knowsAbout: [
      "Real Estate Prospecting",
      "Comparative Market Analysis",
      "Real Estate Agent Performance",
      "Pricing Accuracy Analytics",
      "Real Estate Technology",
      "Agent Skill Assessment",
      "Brokerage Intelligence",
    ],
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Koqi",
    url: SITE_URL,
    description:
      "Prospecting app for real estate listing agents.",
    publisher: {
      "@type": "Organization",
      name: "Koqi",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/Koqi-Gradient.svg`,
      },
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Koqi",
    applicationCategory: "BusinessApplication",
    operatingSystem: "iOS, Android, Web",
    description:
      "Koqi is a prospecting app for real estate listing agents. Every morning it reads the agent's CRM, recent sales near their homeowners and activity on shared CMAs, and hands them up to three homeowners worth calling, with the reason and an opener. Nothing is sent without the agent's approval.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free during private beta",
      availability: "https://schema.org/PreOrder",
    },
    featureList: [
      "CRM X-Ray: the contacts worth calling, ranked in minutes",
      "8 AM morning brief with up to three ranked calls",
      "Neighbor-just-sold alerts for your homeowners",
      "Voice note to seller CMA and follow-up",
      "Live seller CMA with a net proceeds slider",
      "Ranked farm lists for mailers and door-knocking",
      "Follow Up Boss and Lofty sync",
      "ACCS pricing accuracy score",
    ],
    screenshot: `${SITE_URL}/media/app-pro-brief.webp`,
    url: SITE_URL,
    author: {
      "@type": "Organization",
      name: "Koqi",
    },
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export function faqPageSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function blogPostSchema(post: {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    image: post.image ?? `${SITE_URL}/opengraph-image`,
    author: {
      "@type": "Organization",
      name: "Koqi",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Koqi",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/Koqi-Gradient.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

export function howToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to find listing appointments in your own CRM with Koqi",
    description:
      "Use Koqi to find the homeowners worth calling in your contacts, get a ranked call list every morning, and turn conversations into seller CMAs.",
    step: [
      {
        "@type": "HowToStep",
        name: "Download Koqi and choose your market",
        text: "Install the Koqi app and pick the market you work in.",
      },
      {
        "@type": "HowToStep",
        name: "Bring your contacts",
        text: "Connect Follow Up Boss or Lofty, or import your contacts. CRM X-Ray sorts them and gives you three calls to start with.",
      },
      {
        "@type": "HowToStep",
        name: "Turn on the morning brief",
        text: "Each weekday at 8 AM Koqi sends up to three ranked calls, with nearby sales, equity check-ins and CMA activity.",
      },
      {
        "@type": "HowToStep",
        name: "Make the calls and log what lands",
        text: "Call with the suggested opener, start a seller CMA by voice after the conversation, and tap Booked appt when one lands.",
      },
    ],
  };
}
