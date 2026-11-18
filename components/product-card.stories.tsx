import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { products } from "@/lib/products";
import { ProductCard, ProductRow } from "./product-card";

const meta = {
  component: ProductCard,
  tags: ["autodocs"],
  args: { product: products[0] },
  parameters: {
    docs: {
      description: {
        component: `A product card (\`ds-product-card\`). From top to bottom: SaleBadge, WishlistButton, the product emoji, brand, the name (a link to \`/products/[slug]\`), Rating, unit and Price.

- \`active\` adds \`--shadow-raised\` and shows BuyControls (QuantityStepper, the total and Add To Cart). It needs a \`CartProvider\` above it.
- \`onActivate\` fires on pointer enter and on focus.
- **ProductRow** is a horizontally scrolling row that keeps exactly one card active. The active card follows the pointer and keyboard focus.`,
      },
    },
  },
  decorators: [(Story) => <div className="max-w-[260px]"><Story /></div>],
} satisfies Meta<typeof ProductCard>;
export default meta;

type Story = StoryObj<typeof meta>;
export const OnSale: Story = {};
export const Regular: Story = { args: { product: products[1] } };
export const Active: Story = { args: { active: true } };
export const Row: Story = {
  decorators: [(Story) => <div className="max-w-none"><Story /></div>],
  render: () => <ProductRow products={products} />,
};
