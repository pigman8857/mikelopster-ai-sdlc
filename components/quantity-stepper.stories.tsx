import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";
import { QuantityStepper } from "./quantity-stepper";

const meta = {
  component: QuantityStepper,
  tags: ["autodocs"],
  args: { value: 1, onChange: fn() },
  parameters: {
    docs: {
      description: {
        component: `A controlled quantity picker: the parent holds \`value\` and updates it from \`onChange\`.

- The range is 1–99. − is disabled at 1 and + at 99, and a disabled button turns \`--c-muted\`.
- The buttons use \`ds-quantity-button\` and the number uses \`ds-quantity-value\` in an \`<output>\`.
- The whole control is \`role="group"\` with \`aria-label="Quantity"\`, and each button has its own aria-label.`,
      },
    },
  },
  // Controlled component: write the new value back to args so the buttons work
  render: function Render(args) {
    const [, update] = useArgs();
    return <QuantityStepper {...args} onChange={(value) => { args.onChange(value); update({ value }); }} />;
  },
} satisfies Meta<typeof QuantityStepper>;
export default meta;

type Story = StoryObj<typeof meta>;
export const AtMinimum: Story = {};
export const Middle: Story = { args: { value: 5 } };
export const AtMaximum: Story = { args: { value: 99 } };
