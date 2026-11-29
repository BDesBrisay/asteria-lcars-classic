import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label, Input, Field } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/Label",
  component: Label,
  tags: ["api:Label"],
  parameters: {
    docs: {
      description: { component: "Name a form control with htmlFor or wrap the control directly." },
      source: {
        code: `import { Label, Input, Field } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Field>
      <Label htmlFor="team">Team name</Label>
      <Input id="team" placeholder="Research" />
    </Field>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Label>;
export default meta;

export const Default: StoryObj = {
  render: (args) => (
    <Field>
      <Label {...args} htmlFor="team">
        Team name
      </Label>
      <Input id="team" placeholder="Research" />
    </Field>
  ),
};
