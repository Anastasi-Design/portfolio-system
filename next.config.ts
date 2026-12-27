import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Адреси без слеша в кінці: Keystatic інших не розуміє. /about/ сам переходить на /about.
  // Storybook — статичні файли з відносними шляхами, тому відкриваємо саме index.html
  redirects: async () => [
    { source: "/storybook", destination: "/storybook/index.html", permanent: false },
  ],
  // щоб адмінка відкривалась і за адресою http://127.0.0.1:3000/keystatic
  allowedDevOrigins: ["127.0.0.1"],
  // тексти кейсів читаються з диска: Vercel має покласти ці файли поруч із сервером
  outputFileTracingIncludes: {
    "/*": ["src/content/work/**/*"],
  },
  // у превʼю картинки кейсів приходять прямо з репозиторію
  images: {
    remotePatterns: [
      new URL("https://raw.githubusercontent.com/Anastasi-Design/portfolio-system/**"),
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
