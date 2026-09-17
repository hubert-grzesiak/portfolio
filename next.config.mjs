const isDev = process.argv.indexOf("dev") !== -1;
const isBuild = process.argv.indexOf("build") !== -1;
if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = "1";
  const { build } = await import("velite");
  await build({ watch: isDev, clean: !isDev });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {},
  reactCompiler: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      {
        source: "/docs",
        destination: "/developers",
        permanent: false,
      },
      {
        source: "/api",
        destination: "/developers",
        permanent: false,
      },
      {
        source: "/swagger",
        destination: "/developers",
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "static.vecteezy.com",
      },
      {
        protocol: "https",
        hostname: "thumbs.dreamstime.com",
      },
      {
        protocol: "https",
        hostname: "uxwing.com",
      },
      {
        protocol: "https",
        hostname: "w7.pngwing.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: getSecurityHeaders(),
      },
    ];
  },
};

function getSecurityHeaders() {
  const isPreview = process.env.VERCEL_ENV === "preview" || isDev;

  const cspDirectives = [
    `style-src 'self' 'unsafe-inline'${isPreview ? " https://vercel.live" : ""}`,
    `img-src 'self' https://lh3.googleusercontent.com https://res.cloudinary.com https://static.vecteezy.com https://thumbs.dreamstime.com blob: data:${isPreview ? " https://vercel.live https://vercel.com" : ""}`,
    `media-src 'self' https://d8j0ntlcm91z4.cloudfront.net https://res.cloudinary.com`,
    `connect-src *${isPreview ? " https://vercel.live wss://ws-us3.pusher.com" : ""}`,
    `font-src 'self' data:${isPreview ? " https://vercel.live https://assets.vercel.com" : ""}`,
    `frame-src 'self'${isPreview ? " https://vercel.live" : ""}`,
  ];

  const ContentSecurityPolicy = cspDirectives.join("; ");

  return [
    {
      key: "Content-Security-Policy",
      value: ContentSecurityPolicy,
    },
    {
      key: "Referrer-Policy",
      value: "strict-origin-when-cross-origin",
    },
    {
      key: "X-Frame-Options",
      value: "DENY",
    },
    {
      key: "X-Content-Type-Options",
      value: "nosniff",
    },
    {
      key: "X-DNS-Prefetch-Control",
      value: "on",
    },
    {
      key: "Strict-Transport-Security",
      value: "max-age=31536000; includeSubDomains; preload",
    },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=()",
    },
    {
      key: "Vary",
      value: "Accept",
    },
  ];
}

export default nextConfig;
