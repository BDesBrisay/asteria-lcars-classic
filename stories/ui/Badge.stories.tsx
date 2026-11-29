import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../../src/components/ui";

const meta = {
  title: "Library/Feedback/Badge",
  component: Badge,
  tags: ["api:Badge"],
  parameters: {
    docs: {
      description: {
        component: "Compact inline label for status or metadata. Supply text that names the state.",
      },
      source: {
        code: `import { Badge } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return <Badge tone="green">Published</Badge>;
}`,
      },
    },
  },
  argTypes: { tone: { control: "select", options: ["violet", "amber", "cyan", "green", "coral"] } },
  args: { tone: "violet", children: "Published" },
} satisfies Meta<typeof Badge>;
export default meta;

export const Default: StoryObj<typeof meta> = { render: (args) => <Badge {...args} /> };

export const Palette: StoryObj<typeof meta> = {
  render: () => <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
    <Badge>Draft</Badge><Badge tone="amber">Pending</Badge><Badge tone="cyan">In review</Badge>
    <Badge tone="green">Published</Badge><Badge tone="coral">Blocked</Badge>
  </div>,
};
