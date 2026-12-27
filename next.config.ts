import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  // Keystatic не розуміє адрес зі слешем у кінці, тому локально Next.js його не дописує.
  // На живому сайті все як було: /about → /about/, /storybook → /storybook/
  skipTrailingSlashRedirect: process.env.NODE_ENV === "development",
  // щоб адмінка відкривалась і за адресою http://127.0.0.1:3000/keystatic
  allowedDevOrigins: ["127.0.0.1"],
  // тексти кейсів читаються з диска: Vercel має покласти ці файли поруч із сервером
  outputFileTracingIncludes: {
    "/*": ["src/content/work/**/*"],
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
