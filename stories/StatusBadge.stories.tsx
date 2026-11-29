import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge } from "../src/components/lcars-classic";


const meta = {
  title: "Telemetry/StatusBadge",
  component: StatusBadge,
  parameters: { docs: { description: { component: "Use a compact badge beside the item whose state it describes. Include a text label." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { children: "Online", tone: "green" },
} satisfies Meta<typeof StatusBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
