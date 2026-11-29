import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch, Label } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/Switch",
  component: Switch,
  tags: ["api:Switch"],
  parameters: {
    docs: {
      description: {
        component:
          "Binary on/off control. Uses the native input change event and supports controlled and uncontrolled state.",
      },
    },
  },
  args: { defaultChecked: true },
} satisfies Meta<typeof Switch>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Switch, Label } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Label>
      <Switch defaultChecked={true} /> Activity reminders
    </Label>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Label>
      <Switch {...args} /> Activity reminders
    </Label>
  ),
};
export const Off: StoryObj<typeof meta> = {
  render: Default.render,
  args: { defaultChecked: false },
};
export const Disabled: StoryObj<typeof meta> = { render: Default.render, args: { disabled: true } };
