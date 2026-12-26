import type { NextConfig } from 'next'

const previewUrl = process.env.KNECHT_PREVIEW_URL

const nextConfig: NextConfig = {
  // Next.js refuses dev requests from another origin, and under Knecht the browser comes from the preview's.
  allowedDevOrigins: previewUrl ? [new URL(previewUrl).hostname] : [],
  serverExternalPackages: ['pg'],
}

export default nextConfig
