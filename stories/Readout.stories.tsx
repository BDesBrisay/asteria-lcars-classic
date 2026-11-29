import type { Meta, StoryObj } from "@storybook/react-vite";
import { Readout } from "../src/components/lcars-classic";


const meta = {
  title: "Telemetry/Readout",
  component: Readout,
  parameters: { docs: { description: { component: "Display a measurement with a short label. Supply the unit separately so it can wrap with the value." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { label: "Core temperature", value: "342", unit: "K", tone: "amber", detail: "Primary reactor" },
} satisfies Meta<typeof Readout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
