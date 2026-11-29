import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea, Label, Field } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/Textarea",
  component: Textarea,
  tags: ["api:Textarea"],
  parameters: {
    docs: {
      description: {
        component: "Multiline text with native form submission, resizing, and a forwarded ref.",
      },
    },
  },
  argTypes: { variant: { control: "select", options: ["rail", "filled", "outline"] } },
  args: { variant: "rail", placeholder: "Describe the project", rows: 3 },
} satisfies Meta<typeof Textarea>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Textarea, Label, Field } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Field>
      <Label htmlFor="summary">Summary</Label>
      <Textarea placeholder="Describe the project" rows={3} id="summary" />
    </Field>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Field>
      <Label htmlFor="summary">Summary</Label>
      <Textarea {...args} id="summary" />
    </Field>
  ),
};
export const Filled: StoryObj<typeof meta> = {
  render: Default.render,
  args: { variant: "filled", defaultValue: "A shared observation notebook." },
};
export const ReadOnly: StoryObj<typeof meta> = {
  render: Default.render,
  args: { readOnly: true, defaultValue: "Archived entry" },
};

export const Outline: StoryObj<typeof meta> = { render: Default.render, args: { variant: "outline" } };
