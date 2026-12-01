import type { APIRoute } from "astro";
import { areas } from "../data/areas";
import { services, site } from "../config/site";

export const GET: APIRoute = ({ site: origin }) => {
  const base = (origin ?? site.siteUrl).toString().replace(/\/$/, "");
  const cities = areas
    .map((area) => `- ${area.name}, TX: ${base}/areas/${area.slug}/`)
    .join("\n");
  const serviceLines = services
    .map((service) => `- ${service.name}: ${service.summary} ${base}/services/${service.slug}/`)
    .join("\n");
  const body = `# Jamestudio Construction

Jamestudio Construction is a home remodeling company based in Cedar Hill, TX. It serves the southern Dallas–Fort Worth area. The owner is James Koban.

Phone: ${site.phoneDisplay}
Email: ${site.email}

Jamestudio Construction is fully insured. Estimates are free. The price, materials, and timeline for a job are in a written estimate. Final details are in a written contract.

## Service area

${cities}

## Services

${serviceLines}

## Key pages

- Home: ${base}/
- Services: ${base}/services/
- Service area: ${base}/areas/
- Gallery: ${base}/gallery/
- FAQ: ${base}/faq/
- About: ${base}/about/
- Contact and free estimate: ${base}/contact/
- Yelp: ${site.yelp.url}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
