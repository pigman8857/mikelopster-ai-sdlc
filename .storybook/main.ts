import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";
import { designCss, loadDesign } from "../lib/design-md";

const config: StorybookConfig = {
  framework: "@storybook/nextjs-vite",
  stories: ["../components/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs"],
  // Same DESIGN.md tokens and ds-* classes that app/layout.tsx injects. Restart Storybook after editing DESIGN.md.
  previewHead: (head) => {
    const { tokens, body } = loadDesign();
    return `${head}<style>${designCss(tokens, body)}</style>`;
  },
  // next.config.ts runs Tailwind through Turbopack, which Vite doesn't read
  viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), tailwindcss()] }),
};

export default config;
