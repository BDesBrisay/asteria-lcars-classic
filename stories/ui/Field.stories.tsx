import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field, Label, Input, FieldDescription, FieldError } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/Field",
  component: Field,
  tags: ["api:Field", "api:FieldDescription", "api:FieldError"],
  subcomponents: { FieldDescription, FieldError },
  parameters: {
    docs: {
      description: {
        component:
          "Group a label, input, description, and error in a form. Use a stable ID to associate supporting text.",
      },
      source: {
        code: `import { Field, Label, Input, FieldDescription, FieldError } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Field>
      <Label htmlFor="contact">Contact email</Label>
      <Input
        id="contact"
        type="email"
        defaultValue="invalid"
        aria-invalid
        aria-describedby="contact-help contact-error"
      />
      <FieldDescription id="contact-help">Used for account updates.</FieldDescription>
      <FieldError id="contact-error">Enter a complete email address.</FieldError>
    </Field>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Field>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Field>
      <Label htmlFor="contact">Contact email</Label>
      <Input
        id="contact"
        type="email"
        defaultValue="invalid"
        aria-invalid
        aria-describedby="contact-help contact-error"
      />
      <FieldDescription id="contact-help">Used for account updates.</FieldDescription>
      <FieldError id="contact-error">Enter a complete email address.</FieldError>
    </Field>
  ),
};
