import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slider, Label, Field } from "../../src/components/ui";

const meta = {
  title: "Library/Forms/Slider",
  component: Slider,
  tags: ["api:Slider"],
  parameters: {
    docs: {
      description: {
        component: "Native range input with keyboard, pointer, min, max, and step support.",
      },
    },
  },
  args: { min: 0, max: 100, step: 5, defaultValue: 65 },
} satisfies Meta<typeof Slider>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Slider, Label, Field } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Field>
      <Label htmlFor="volume">Volume</Label>
      <Slider min={0} max={100} step={5} defaultValue={65} id="volume" />
    </Field>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Field>
      <Label htmlFor="volume">Volume</Label>
      <Slider {...args} id="volume" />
    </Field>
  ),
};
export const Disabled: StoryObj<typeof meta> = { render: Default.render, args: { disabled: true } };
