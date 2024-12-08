import type { SiteConfig } from "@/types";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL;

export const siteConfig: SiteConfig = {
  name: "MCP Servers Collections",
  tagline: "Find Awesome MCP Servers & Make Your Claude Great Again!",
  description:
    "Welcome to MCP Servers - your ultimate destination for discovering high-performance Claude MCP servers. We carefully curate and review the best MCP servers to help you unlock Claude's full potential. Compare server performance, features, and reliability to find your perfect match. Join our thriving community of Claude enthusiasts and enhance your AI experience with our handpicked selection of MCP servers.",
  keywords: [
    "MCP Servers",
    "Claude AI Servers",
    "Best MCP Servers",
    "Claude Server Directory",
    "MCP Server Reviews",
    "Claude MCP Solutions",
    "MCP Server Comparison",
    "Claude Performance Optimization",
    "AI Server Directory",
    "Claude Hosting Solutions",
    "MCP Server Applications",
    "Claude Server Reviews",
    "High Performance MCP Servers",
    "Claude AI Infrastructure",
    "MCP Server Reliability",
    "Claude Server Features",
    "MCP Server Benchmarks",
    "Claude Server Security",
    "MCP Hosting Providers",
    "Claude Server Management",
    "MCP Server Configuration",
    "Claude Server Scalability",
    "MCP Server Maintenance",
    "Claude Server Setup Guide"
  ],
  author: "HildaM",
  url: SITE_URL,
  image: `${SITE_URL}/og.png?v=1`,
  mail: "hilda_quan@163.com",
  utm: {
    source: "https://github.com/HildaM",
    medium: "referral",
    campaign: "navigation",
  },
  links: {
    twitter: "https://x.com/_Albert_Bob",
    github: "https://github.com/HildaM",
    youtube: "",
  },
};
