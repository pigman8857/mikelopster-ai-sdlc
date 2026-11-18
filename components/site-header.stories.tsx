import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteHeader } from "./site-header";

const meta = {
  component: SiteHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `The header for every page in the Next app (\`/design\` and \`/products/[slug]\`): the Farmart logo, CartSummary, then the main nav.

- Every link goes to \`/\` (the storefront in \`public/index.html\`), so each uses \`prefetch={false}\`.
- CartSummary shows the item count in \`ds-badge-count\` and the cart total. It needs a \`CartProvider\` above it, which \`.storybook/preview.tsx\` already supplies.
- The content is capped at 1200px wide.`,
      },
    },
  },
} satisfies Meta<typeof SiteHeader>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
