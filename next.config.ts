import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Дозволяє відкривати dev-сервер за адресою 127.0.0.1 (потрібно для входу Keystatic через GitHub)
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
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
