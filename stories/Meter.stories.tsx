import type { Meta, StoryObj } from "@storybook/react-vite";
import { Meter } from "../src/components/lcars-classic";


const meta = {
  title: "Telemetry/Meter",
  component: Meter,
  parameters: { docs: { description: { component: "Display a segmented progress value from 0 to 100. Supply reading when the visible value needs a different unit." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { label: "Shield capacity", value: 78, tone: "cyan" },
} satisfies Meta<typeof Meter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
