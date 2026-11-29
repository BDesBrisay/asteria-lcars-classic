import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Button,
} from "../../src/components/ui";

const meta = {
  title: "Library/Overlays/Tooltip",
  component: Tooltip,
  tags: ["api:TooltipProvider", "api:Tooltip", "api:TooltipTrigger", "api:TooltipContent"],
  subcomponents: { TooltipProvider, TooltipTrigger, TooltipContent },
  parameters: {
    docs: {
      description: {
        component:
          "Provide supplemental help on hover or focus. Give the trigger its own accessible name.",
      },
      source: {
        code: `import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Button,
} from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" aria-label="Keyboard shortcuts">
            ?
          </Button>
        </TooltipTrigger>
        <TooltipContent>Press / to search</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Tooltip>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" aria-label="Keyboard shortcuts">
            ?
          </Button>
        </TooltipTrigger>
        <TooltipContent>Press / to search</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
