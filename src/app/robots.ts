import type { MetadataRoute } from "next";

// Preserve the site's existing crawler permissions. Search, training and
// user-triggered retrieval have different controls; listing a bot is not a
// ranking bonus. Do not change training permissions as an SEO side effect.
const ALLOWED_BOTS = [
  "Googlebot",
  "Bingbot",
  "Google-Extended", // Gemini training/grounding control, not Google Search
  "GPTBot", // OpenAI model training; independent of ChatGPT Search
  "OAI-SearchBot", // ChatGPT Search
  "ChatGPT-User", // ChatGPT live browsing on user request
  "ClaudeBot", // Anthropic Claude
  "Claude-Web",
  "PerplexityBot", // Perplexity
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...ALLOWED_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: "/api/",
      })),
    ],
    sitemap: "https://lovelyjoy.cn/sitemap.xml",
    host: "https://lovelyjoy.cn",
  };
}
