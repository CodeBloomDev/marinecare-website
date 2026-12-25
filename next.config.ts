import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const config = (phase: string): NextConfig => ({
  // In dev, export mode answers unknown addresses with a 500, not the 404 page.
  output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { agentUpgrade: "security" },
});

export default config;
