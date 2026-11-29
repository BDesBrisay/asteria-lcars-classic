import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select, Label, Field } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/Select",
  component: Select,
  tags: ["api:Select"],
  parameters: {
    docs: {
      description: {
        component:
          "Native single or multiple selection. Supply option elements and a visible label.",
      },
    },
  },
  argTypes: { variant: { control: "select", options: ["rail", "filled", "outline"] } },
  args: { variant: "rail", defaultValue: "team" },
} satisfies Meta<typeof Select>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Select, Label, Field } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Field>
      <Label htmlFor="visibility">Visibility</Label>
      <Select defaultValue="team" id="visibility">
        <option value="team">Team only</option>
        <option value="public">Public</option>
      </Select>
    </Field>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Field>
      <Label htmlFor="visibility">Visibility</Label>
      <Select {...args} id="visibility">
        <option value="team">Team only</option>
        <option value="public">Public</option>
      </Select>
    </Field>
  ),
};
export const Disabled: StoryObj<typeof meta> = { render: Default.render, args: { disabled: true } };

export const Filled: StoryObj<typeof meta> = { render: Default.render, args: { variant: "filled" } };

export const Outline: StoryObj<typeof meta> = { render: Default.render, args: { variant: "outline" } };
