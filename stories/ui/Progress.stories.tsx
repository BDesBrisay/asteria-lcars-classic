import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress, Label, Field } from "../../src/components/ui";

const meta = {
  title: "Library/Feedback/Progress",
  component: Progress,
  tags: ["api:Progress"],
  parameters: {
    docs: {
      description: {
        component:
          "Native progress indicator. Set value and max for known work, or omit value for indeterminate progress.",
      },
    },
  },
  args: { value: 64, max: 100 },
} satisfies Meta<typeof Progress>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Progress, Label, Field } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Field>
      <Label htmlFor="upload">Upload progress</Label>
      <Progress id="upload" value={64} max={100} />
    </Field>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Field>
      <Label htmlFor="upload">Upload progress</Label>
      <Progress id="upload" {...args} />
    </Field>
  ),
};
export const Complete: StoryObj<typeof meta> = { render: Default.render, args: { value: 100 } };
export const Indeterminate: StoryObj<typeof meta> = {
  render: Default.render,
  args: { value: undefined },
};
