import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";

const meta = {
  component: Button,
  tags: ["autodocs"],
  args: { children: "Add to cart" },
  parameters: {
    docs: {
      description: {
        component: `The base action button. It takes every native \`<button>\` prop.

- **primary** (\`ds-button-primary\`): the main action on a screen, such as Add To Cart or a dialog's confirm.
- **secondary** (\`ds-button-secondary\`): the action next to the main one, such as Cancel.
- **white** (\`ds-button-white\`): for dark or coloured backgrounds.

Hovering adds \`--shadow-raised\`. Extra \`className\` utilities override the \`ds-*\` styles, because those sit in the components layer.`,
      },
    },
  },
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Primary: Story = {};
export const Secondary: Story = { args: { variant: "secondary" } };
export const White: Story = { args: { variant: "white" } };
