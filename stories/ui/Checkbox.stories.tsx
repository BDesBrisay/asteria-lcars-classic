import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Label } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/Checkbox",
  component: Checkbox,
  tags: ["api:Checkbox"],
  parameters: {
    docs: {
      description: {
        component:
          "Native checkbox that accepts checked, defaultChecked, name, disabled, and ordinary change handlers.",
      },
    },
  },
  args: { defaultChecked: false },
} satisfies Meta<typeof Checkbox>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Checkbox, Label } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Label>
      <Checkbox defaultChecked={false} /> Email updates
    </Label>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Label>
      <Checkbox {...args} /> Email updates
    </Label>
  ),
};
export const Checked: StoryObj<typeof meta> = {
  render: Default.render,
  args: { defaultChecked: true },
};
export const Disabled: StoryObj<typeof meta> = { render: Default.render, args: { disabled: true } };
