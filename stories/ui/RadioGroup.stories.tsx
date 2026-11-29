import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroup, Radio, Label } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/RadioGroup",
  component: RadioGroup,
  tags: ["api:RadioGroup", "api:Radio"],
  subcomponents: { Radio },
  parameters: {
    docs: {
      description: {
        component:
          "Group native radio inputs with a fieldset, legend, and shared input name. Arrow keys move the selection.",
      },
      source: {
        code: `import { RadioGroup, Radio, Label } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <RadioGroup>
      <legend>Delivery</legend>
      <Label>
        <Radio name="delivery" value="daily" defaultChecked /> Daily digest
      </Label>
      <Label>
        <Radio name="delivery" value="weekly" /> Weekly digest
      </Label>
    </RadioGroup>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof RadioGroup>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <RadioGroup>
      <legend>Delivery</legend>
      <Label>
        <Radio name="delivery" value="daily" defaultChecked /> Daily digest
      </Label>
      <Label>
        <Radio name="delivery" value="weekly" /> Weekly digest
      </Label>
    </RadioGroup>
  ),
};
