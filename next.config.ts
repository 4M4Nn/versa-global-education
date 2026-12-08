import type { NextConfig } from "next"

// Pin the project root so a lockfile in a parent folder isn't picked up as the
// workspace root (breaks the Netlify server handler path on Windows builds).
const projectRoot = process.cwd()

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  turbopack: { root: projectRoot },
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }] },
}
export default nextConfig
