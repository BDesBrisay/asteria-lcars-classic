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
          "Use a separator between adjacent groups of actions. Give larger sections a heading or a panel background. Set decorative to false for a thematic break.",
      },
      source: {
        code: `import { Separator } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <div>
      Copy
      <Separator decorative={true} />
      Delete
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
      Copy
      <Separator {...args} />
      Delete
    </div>
  ),
};
