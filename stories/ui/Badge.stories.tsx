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
  return <Badge children="Published" />;
}`,
      },
    },
  },
  args: { children: "Published" },
} satisfies Meta<typeof Badge>;
export default meta;

export const Default: StoryObj<typeof meta> = { render: (args) => <Badge {...args} /> };
