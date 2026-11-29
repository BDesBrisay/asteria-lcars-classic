import type { Meta, StoryObj } from "@storybook/react-vite";
import { ToggleGroup, ToggleGroupItem } from "../../src/components/ui";

const meta = {
  title: "Library/Actions/ToggleGroup",
  component: ToggleGroup,
  tags: ["api:ToggleGroup", "api:ToggleGroupItem"],
  subcomponents: { ToggleGroupItem },
  parameters: {
    docs: {
      description: {
        component:
          "Choose one or more pressed options. Supports keyboard navigation and controlled or uncontrolled state.",
      },
      source: {
        code: `import { ToggleGroup, ToggleGroupItem } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <ToggleGroup type="single" defaultValue="list" aria-label="View layout">
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
    </ToggleGroup>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof ToggleGroup>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <ToggleGroup type="single" defaultValue="list" aria-label="View layout">
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
    </ToggleGroup>
  ),
};
