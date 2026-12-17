import { getEslintConfig } from "eslint-config-setup";

const config = await getEslintConfig({ node: true, react: true, oxlint: true });

// Routes and homepage sections are content: their length follows the copy, not code complexity.
config.push({
  files: ["app/routes/**/*.{tsx,mdx}", "app/components/home-*.tsx"],
  rules: { "max-lines": "off", "max-lines-per-function": "off" },
});

config.unshift({
  ignores: [
    "**/dist/**",
    "coverage/**",
    "build/**",
    ".react-router/**",
    "app/routes.ts",
    "node_modules/**",
    "pnpm-lock.yaml",
    "**/*.json",
    "**/*.md",
  ],
});

export default config;
