import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReadoutGrid, Readout } from "../src/components/lcars-classic";


const meta = {
  title: "Telemetry/ReadoutGrid",
  component: ReadoutGrid,
  parameters: { docs: { description: { component: "Arrange related readouts in a responsive group. Each cell retains its own label, value and unit." } } },
  args: { children: <><Readout label="Impulse" value={72} unit="%" /><Readout label="Warp field" value={94} unit="%" tone="violet" /></> },
} satisfies Meta<typeof ReadoutGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
