import type { Meta, StoryObj } from "@storybook/react-vite";
import { Instrument } from "../src/components/lcars-classic";
import { drawDorsal } from "../src/instruments";

const meta = {
  title: "Instruments/Instrument",
  component: Instrument,
  parameters: { docs: { description: { component: "Draw into a responsive canvas. The painter receives CSS pixel dimensions and the component handles pixel density and resizing. Describe the drawing through label." } } },
  args: { label: "Dorsal propulsion schematic", draw: drawDorsal("propulsion") },
} satisfies Meta<typeof Instrument>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
