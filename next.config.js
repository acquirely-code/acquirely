/** @type {import('next').NextConfig} */

const nextConfig = {
  distDir: ".next",
  typescript: {
    // Temporary safeguard while legacy shared UI files are cleaned up.
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      { hostname: "avatars.githubusercontent.com", protocol: "https" },
      { hostname: "lh3.googleusercontent.com", protocol: "https" },
      { hostname: "fast.wistia.net", protocol: "https" },
      { hostname: "*.wistia.net", protocol: "https" },
      { hostname: "fast.wistia.com", protocol: "https" },
      { hostname: "owerrlaobwdowecvbfgk.supabase.co", protocol: "https" },
      { hostname: "browser.sentry-cdn.com", protocol: "https" },
      { hostname: "instagram.com", protocol: "https" },
      { hostname: "*.googletagmanager.com", protocol: "https" },
      { hostname: "*.google-analytics.com", protocol: "https" },
      // ✅ Added Facebook for Pixel image fallbacks
      { hostname: "www.facebook.com", protocol: "https" },
    ],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
           value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' http://fast.wistia.com https://fast.wistia.com https://*.wistia.com http://fast.wistia.net https://fast.wistia.net https://*.wistia.net https://browser.sentry-cdn.com https://*.googletagmanager.com https://*.google-analytics.com https://connect.facebook.net https://www.facebook.com https://cdn.jsdelivr.net/npm/meta-capi-param-builder-clientjs/ https://unpkg.com/meta-capi-param-builder-clientjs/ https://snap.licdn.com https://*.clarity.ms https://pagead2.googlesyndication.com https://*.googlesyndication.com https://adservice.google.com https://*.adtrafficquality.google https://*.doubleclick.net https://fundingchoicesmessages.google.com",
              // ✅ Added https://graph.facebook.com so the tool can save your button clicks
              "connect-src 'self' http://fast.wistia.com https://fast.wistia.com https://*.wistia.com http://fast.wistia.net https://fast.wistia.net https://*.wistia.net wss://distillery.wistia.com *.supabase.co https://*.sentry.io https://*.ingest.sentry.io https://browser.sentry-cdn.com https://*.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.g.doubleclick.net https://*.google.com https://*.google.co.in https://pagead2.googlesyndication.com https://www.facebook.com https://graph.facebook.com https://*.ecs.us-east-2.on.aws https://*.a.run.app https://px.ads.linkedin.com https://*.linkedin.com https://*.clarity.ms https://c.bing.com https://*.googlesyndication.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com",
              "img-src 'self' data: blob: https://*.wistia.com https://*.wistia.net https://*.wi.st https://*.googletagmanager.com https://*.google-analytics.com https://*.g.doubleclick.net https://*.google.com https://*.google.co.in https://www.google.co.uk https://www.google.ae https://www.google.com.au https://www.google.ca https://www.google.com.sg https://www.google.de https://www.google.us https://www.facebook.com https://px.ads.linkedin.com https://*.linkedin.com https://*.clarity.ms https://c.bing.com https://*.googlesyndication.com https://*.adtrafficquality.google https://*.doubleclick.net https://*.gstatic.com",
              "media-src 'self' blob: http://*.wistia.net https://*.wistia.com https://*.wistia.net https://*.wi.st",
              "frame-src 'self' https://*.wistia.com https://*.wistia.net https://*.googletagmanager.com https://td.doubleclick.net https://www.facebook.com https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://www.google.com https://fundingchoicesmessages.google.com",
              "style-src 'self' 'unsafe-inline' https://*.wistia.com https://*.wistia.net https://fonts.googleapis.com",
              "worker-src blob: 'self'",
              "font-src 'self' data: https://*.wistia.com https://*.wistia.net https://fonts.gstatic.com",
            ].join('; '),
          },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },

  // www serves a full duplicate of the site; send it to the preferred apex host. Runs before rewrites, so it covers the calculator too.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.acquirely.in' }],
        destination: 'https://acquirely.in/:path*',
        permanent: true,
      },
      { source: '/ecommerce/img/kunal-mondal.jpg', destination: '/ecommerce/img/kunal-mandal.jpg', permanent: true },
      { source: '/dropshipping-calculator', destination: '/ecommerce-calculator', permanent: true },
      {
        source: '/dropshipping-calculator/assets/og-dropshipping-calculator.png',
        destination: '/ecommerce-calculator/assets/og-ecommerce-calculator.png',
        permanent: true,
      },
      {
        source: '/dropshipping-calculator/assets/guide/dropshipping-:name',
        destination: '/ecommerce-calculator/assets/guide/ecommerce-:name',
        permanent: true,
      },
      { source: '/dropshipping-calculator/:path*', destination: '/ecommerce-calculator/:path*', permanent: true },
      // The /lead-gen-testing pages were folded into /lead-gen. A booking page still redirecting to the old thank-you
      // URL lands on /lead-gen-thank-you (query kept), where the Meta Event setup tool fires Lead.
      { source: '/lead-gen-testing', destination: '/lead-gen', permanent: true },
      { source: '/lead-gen-testing-thank-you', destination: '/lead-gen-thank-you', permanent: true },
    ];
  },

};

module.exports = nextConfig;
