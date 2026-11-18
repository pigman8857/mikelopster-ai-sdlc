import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Rating } from "./rating";

const meta = {
  component: Rating,
  tags: ["autodocs"],
  args: { rating: 4, reviews: 8 },
  parameters: {
    docs: {
      description: {
        component: `A star rating (\`ds-rating\`) followed by the review count.

- \`rating\` must be a whole number from 0 to 5. There are no half stars, and a value outside that range throws.
- It is \`role="img"\`, and the aria-label reads "Rated N out of 5 from M reviews", so screen readers don't read the stars one by one.`,
      },
    },
  },
  argTypes: { rating: { control: { type: "range", min: 0, max: 5, step: 1 } } },
} satisfies Meta<typeof Rating>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Perfect: Story = { args: { rating: 5, reviews: 120 } };
export const Unrated: Story = { args: { rating: 0, reviews: 0 } };
