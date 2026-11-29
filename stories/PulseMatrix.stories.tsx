import type { Meta, StoryObj } from "@storybook/react-vite";
import { PulseMatrix } from "../src/components/lcars-classic";


const meta = {
  title: "Telemetry/PulseMatrix",
  component: PulseMatrix,
  parameters: { docs: { description: { component: "Compare channels with one accessible summary of their labels and percentages. Use Meter for a single progress value." } } },
  args: { label: "Power distribution", channels: [{label: "EPS A", level: 87}, {label: "EPS B", level: 62, tone: "violet"}, {label: "OPS", level: 94, tone: "cyan"}] },
} satisfies Meta<typeof PulseMatrix>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
