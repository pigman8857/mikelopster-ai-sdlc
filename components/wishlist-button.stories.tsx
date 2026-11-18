import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WishlistButton } from "./wishlist-button";

const meta = {
  component: WishlistButton,
  tags: ["autodocs"],
  args: { name: "Blood Oranges" },
  parameters: {
    docs: {
      description: {
        component: `A heart toggle (\`ds-wishlist-button\`) that saves a product to the wishlist: ♡ → ♥.

- It uses \`aria-pressed\` for the state, and its aria-label includes the product \`name\`.
- The state lives only in the component and resets on reload, because there is no wishlist backend yet.`,
      },
    },
  },
} satisfies Meta<typeof WishlistButton>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
