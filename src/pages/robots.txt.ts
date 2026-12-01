import type { APIRoute } from "astro";
import { site } from "../config/site";

const crawlers = [
  "*",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "Googlebot",
  "Bingbot",
  "PerplexityBot",
  "ClaudeBot",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
];

export const GET: APIRoute = ({ site: origin }) => {
  const base = (origin ?? site.siteUrl).toString().replace(/\/$/, "");
  const groups = crawlers
    .map((name) => `User-agent: ${name}\nAllow: /\nDisallow: /thank-you/`)
    .join("\n\n");
  const body = `${groups}\n\nSitemap: ${base}/sitemap-index.xml\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
