import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Dialog } from "./dialog";

const meta = {
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `A confirmation dialog built on the native \`<dialog>\` and opened with \`showModal()\`. \`trigger\` is the label of the button that opens it.

- The browser handles the focus trap, Escape and returning focus, so none of that is hand-written.
- Clicking the scrim or the × closes it as a dismissal.
- \`onClose\` gets the result: \`"confirm"\`, \`"cancel"\` or \`"dismiss"\` (Escape, the scrim or ×). Watch it in the Actions tab.
- Page scroll is locked while it's open, through \`html:has(dialog:modal)\` in \`globals.css\`.`,
      },
    },
  },
  args: {
    trigger: "Remove item",
    title: "Remove from cart?",
    children: "British Beef Mince will be removed from your cart.",
    confirmLabel: "Remove",
    cancelLabel: "Keep it",
    onClose: fn(),
  },
} satisfies Meta<typeof Dialog>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
