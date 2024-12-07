import type { SiteConfig } from "@/types";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL;

export const siteConfig: SiteConfig = {
  name: "✨Discover best AI Tools✨",
  tagline: "Discover best AI Tools & Products Make Your Life Enjoyable!",
  description:
    "Welcome to Best AITools Directory - your comprehensive guide to the latest and most effective artificial intelligence tools and products. We curate and review the best AI solutions across categories like productivity, creativity, business, and more. Find AI tools that can transform your workflow, enhance productivity, and make your digital life more enjoyable. Stay updated with cutting-edge AI technology and discover how these tools can revolutionize your daily tasks.",
  keywords: [
    "AI Tools",
    "Artificial Intelligence Directory",
    "Best AI Products",
    "AI Software Directory",
    "AI Technology Reviews",
    "AI Solutions",
    "AI Tools Comparison",
    "AI Productivity Tools",
    "AI Business Tools",
    "Machine Learning Tools",
    "AI Applications",
    "AI Tools Reviews"
  ],
  author: "HildaM",
  url: SITE_URL,
  image: `${SITE_URL}/og.png?v=1`,
  mail: "support@mkdirs.com",
  utm: {
    source: "github.com/HildaM",
    medium: "referral",
    campaign: "navigation",
  },
  links: {
    twitter: "https://x.com/MkdirsHQ",
    github: "https://github.com/MkdirsHQ",
    youtube: "",
  },
};
