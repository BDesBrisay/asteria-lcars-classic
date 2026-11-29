import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
  Button,
  Checkbox,
  Label,
} from "../../src/components/ui";

const meta = {
  title: "Library/Overlays/Popover",
  component: Popover,
  tags: ["api:Popover", "api:PopoverTrigger", "api:PopoverClose", "api:PopoverContent"],
  subcomponents: { PopoverTrigger, PopoverClose, PopoverContent },
  parameters: {
    docs: {
      description: {
        component:
          "Attach a small interactive panel to a trigger. Content accepts a portal container for scoped themes.",
      },
      source: {
        code: `import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
  Button,
  Checkbox,
  Label,
} from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Filters</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Result filters">
        <Label>
          <Checkbox defaultChecked /> Include archived
        </Label>
        <PopoverClose asChild>
          <Button size="sm">Done</Button>
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Popover>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Filters</Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Result filters" className="specimen-stack">
        <Label>
          <Checkbox defaultChecked /> Include archived
        </Label>
        <PopoverClose asChild>
          <Button size="sm">Done</Button>
        </PopoverClose>
      </PopoverContent>
    </Popover>
  ),
};
