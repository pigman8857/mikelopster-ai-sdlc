import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Breadcrumb } from "./breadcrumb";

const meta = {
  component: Breadcrumb,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Shows where the current page sits, for example on the product detail page.

- An item with \`href\` renders as a link with \`prefetch={false}\`, because \`/\` is the static storefront rather than a Next route.
- An item without \`href\` is the current page. It is styled with \`ds-breadcrumb-current\` and has \`aria-current="page"\`.
- The \`›\` separator is \`aria-hidden\`, and the whole list sits in \`<nav aria-label="Breadcrumb">\`.`,
      },
    },
  },
  args: {
    items: [{ label: "Home", href: "/" }, { label: "Raw Meats", href: "/#categories" }, { label: "British Beef Mince (10% Fat)" }],
  },
} satisfies Meta<typeof Breadcrumb>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
