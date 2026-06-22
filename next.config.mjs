import withPWAInit from '@ducanh2912/next-pwa'

// Note: Next.js 14 reads next.config.mjs / next.config.js (native next.config.ts
// support only landed in Next 15), so this file uses the .mjs form. We use the
// actively maintained @ducanh2912/next-pwa fork in place of the unmaintained
// next-pwa package referenced in the original spec.
const withPWA = withPWAInit({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  cacheOnFrontEndNav: true,
  workboxOptions: {
    skipWaiting: true
  }
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true
}

export default withPWA(nextConfig)
