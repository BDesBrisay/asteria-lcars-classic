import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input, Label, Field } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/Input",
  component: Input,
  tags: ["api:Input"],
  parameters: {
    docs: {
      description: {
        component:
          "Single-line native input. Associate a Label using htmlFor and connect validation with aria-describedby and aria-invalid.",
      },
    },
  },
  argTypes: { variant: { control: "select", options: ["rail", "filled", "outline"] } },
  args: { variant: "rail", placeholder: "Untitled project" },
} satisfies Meta<typeof Input>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Input, Label, Field } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Field>
      <Label htmlFor="project-name">Project name</Label>
      <Input placeholder="Untitled project" id="project-name" />
    </Field>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Field>
      <Label htmlFor="project-name">Project name</Label>
      <Input {...args} id="project-name" />
    </Field>
  ),
};
export const Filled: StoryObj<typeof meta> = {
  render: Default.render,
  args: { variant: "filled", defaultValue: "Observatory" },
};
export const Disabled: StoryObj<typeof meta> = { render: Default.render, args: { disabled: true } };
export const Invalid: StoryObj<typeof meta> = {
  render: Default.render,
  args: { "aria-invalid": true, defaultValue: "?" },
};

export const Outline: StoryObj<typeof meta> = { render: Default.render, args: { variant: "outline" } };
