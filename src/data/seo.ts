import { areas } from "./areas";
import { site, type Service } from "../config/site";

export type FaqItem = {
  question: string;
  answer: string;
};

export const projectTimeline =
  "It depends on the scope. Bathrooms can take about a week, kitchens several weeks, and fences typically take 1 to 5 days depending on the scope. The exact timeline is in your written estimate.";

const freeEstimate =
  "Yes. The consultation and estimate are free. Call (254) 833-7392 or send the form with your name, city, and what you want done. James follows up.";

const permits = "We help with permits required by your city as part of the job when needed.";

const insured = "Yes. Jamestudio Construction is fully insured.";

const cityNames = areas.map((area) => area.name).join(", ");

export function serviceFaqs(service: Service): FaqItem[] {
  return [
    {
      question: `What affects the cost of ${service.name.toLowerCase()}?`,
      answer: `The price depends on the scope, the materials, and the condition of the existing work. Jamestudio Construction does not list prices on the site. The written estimate is the price for your ${service.name.toLowerCase()} job.`,
    },
    {
      question: `How long does ${service.name.toLowerCase()} take?`,
      answer: projectTimeline,
    },
    {
      question: `What materials do you use for ${service.name.toLowerCase()}?`,
      answer: `The written estimate names the materials for the job. ${service.summary}`,
    },
    {
      question: `Do you handle permits for ${service.name.toLowerCase()}?`,
      answer: permits,
    },
    {
      question: `Do you give a free estimate for ${service.name.toLowerCase()}?`,
      answer: freeEstimate,
    },
  ];
}

export function cityFaqs(city: string): FaqItem[] {
  return [
    {
      question: `Do you serve ${city}, TX?`,
      answer: `Yes. Jamestudio Construction is based in Cedar Hill and serves ${city} as part of the southern Dallas–Fort Worth area. The city pages cover ${cityNames}.`,
    },
    {
      question: `Do you give free estimates in ${city}?`,
      answer: freeEstimate,
    },
    {
      question: "How long does a typical project take?",
      answer: projectTimeline,
    },
    {
      question: `Do you handle permits in ${city}?`,
      answer: permits,
    },
    {
      question: `What affects the cost of a project in ${city}?`,
      answer: `The price depends on the scope, the materials, and the condition of the existing work. Jamestudio Construction does not list prices on the site. The written estimate is the price, and final details are in the written contract.`,
    },
  ];
}

export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(origin: string, crumbs: { name: string; path: string }[]) {
  const base = origin.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, `${base}/`).toString(),
    })),
  };
}

export function serviceJsonLd(origin: string, service: Service) {
  const base = origin.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.seoName,
    serviceType: service.seoName,
    description: service.summary,
    url: `${base}/services/${service.slug}/`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: site.legalName,
      url: base,
      telephone: "+1-254-833-7392",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cedar Hill",
        addressRegion: "TX",
      },
    },
    areaServed: areas.map((area) => ({
      "@type": "City",
      name: area.name,
      addressRegion: "TX",
    })),
  };
}
