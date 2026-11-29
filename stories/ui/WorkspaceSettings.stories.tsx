import type { Meta, StoryObj } from "@storybook/react-vite";
import WorkspaceSettings from "../../src/examples/WorkspaceSettings";

const meta = {
  title: "Library/Examples/Workspace settings",
  component: WorkspaceSettings,
  args: { cardVariant: "rail", fieldVariant: "mixed" },
  argTypes: {
    cardVariant: { control: "select", options: ["rail", "outline"] },
    fieldVariant: { control: "select", options: ["mixed", "rail", "filled", "outline"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "An ordinary site settings screen built from the UI entry point. Edit the form, switch tabs, and save a preference.",
      },
    },
  },
} satisfies Meta<typeof WorkspaceSettings>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
