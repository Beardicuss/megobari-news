import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
  // Allow access from local network devices (phone, tablet preview)
  allowedDevOrigins: ['192.168.100.6'],
}

export default nextConfig
