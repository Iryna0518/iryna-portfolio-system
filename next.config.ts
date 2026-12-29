import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Дозволяє відкривати dev-сервер за адресою 127.0.0.1 (потрібно для входу Keystatic через GitHub)
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  // У режимі превʼю сторінки читають кейси під час запиту, тож файли мають бути в серверній функції
  outputFileTracingIncludes: { "/*": ["./src/content/work/**/*"] },
  partialPrefetching: true,
  // Storybook збирається в public/storybook; відкриваємо його за адресою /storybook
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
