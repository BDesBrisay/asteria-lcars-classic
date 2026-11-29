import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.stories.tsx", "../stories/**/*.mdx"],
  addons: ["@storybook/addon-docs"],
  typescript: { reactDocgen: "react-docgen-typescript" },
  viteFinal: async config => ({ ...config, base: "./", publicDir: false }),
};
export default config;
