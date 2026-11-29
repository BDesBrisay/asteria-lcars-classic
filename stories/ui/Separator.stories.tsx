import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "../../src/components/ui";

const meta = {
  title: "Library/Layout/Separator",
  component: Separator,
  tags: ["api:Separator"],
  parameters: {
    docs: {
      description: {
        component:
          "Visually separate sections. Set decorative to false when the divider has semantic meaning.",
      },
      source: {
        code: `import { Separator } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <div>
      Personal settings
      <Separator decorative={true} />
      Workspace settings
    </div>
  );
}`,
      },
    },
  },
  args: { decorative: true },
} satisfies Meta<typeof Separator>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: (args) => (
    <div>
      Personal settings
      <Separator {...args} />
      Workspace settings
    </div>
  ),
};
