import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../src/components/ui";

const meta = {
  title: "Library/Actions/Button",
  component: Button,
  tags: ["api:Button"],
  parameters: {
    docs: {
      description: {
        component:
          "Use for a command or form submission. Choose asChild to give an anchor the same appearance.",
      },
    },
  },
  args: { children: "Save changes", variant: "default", size: "default" },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "outline", "ghost", "destructive"],
    },
    size: { control: "select", options: ["sm", "default", "lg", "icon"] },
  },
} satisfies Meta<typeof Button>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Button } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return <Button>Save changes</Button>;
}`,
      },
    },
  },
  render: (args) => <Button {...args} />,
};
export const Secondary: StoryObj<typeof meta> = {
  render: Default.render,
  args: { variant: "secondary" },
};
export const Outline: StoryObj<typeof meta> = {
  render: Default.render,
  args: { variant: "outline" },
};
export const Ghost: StoryObj<typeof meta> = { render: Default.render, args: { variant: "ghost" } };
export const Destructive: StoryObj<typeof meta> = {
  render: Default.render,
  args: { variant: "destructive", children: "Delete draft" },
};
export const Disabled: StoryObj<typeof meta> = { render: Default.render, args: { disabled: true } };
