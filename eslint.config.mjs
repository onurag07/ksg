import nextConfig from "eslint-config-next";

const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "playwright-report/**",
      "test-results/**",
      ".agents/**",
      ".claude/**",
    ],
  },
  ...nextConfig,
];

export default config;
