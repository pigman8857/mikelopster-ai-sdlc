import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { products } from "@/lib/products";
import { Price, SaleBadge } from "./price";

const meta = {
  component: Price,
  tags: ["autodocs"],
  args: { product: products[0] },
  parameters: {
    docs: {
      description: {
        component: `Shows a product's price. When the product has \`was\`, the old price is struck through and reads as "Was …" to screen readers.

| | Regular | On sale (\`was\`) |
|---|---|---|
| Card | \`ds-price-regular\` | \`ds-price-deal\` |
| \`large\` (product detail) | \`ds-product-price\` | \`ds-product-price-deal\` |

\`SaleBadge\` shows "Save N%" from \`savingPercent()\` in \`lib/products.ts\`, and renders nothing when there is no saving.`,
      },
    },
  },
} satisfies Meta<typeof Price>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Deal: Story = {};
export const Regular: Story = { args: { product: products[1] } };
export const LargeDeal: Story = { args: { large: true } };
export const LargeRegular: Story = { args: { product: products[1], large: true } };
export const Badge: Story = { render: (args) => <SaleBadge product={args.product} /> };
