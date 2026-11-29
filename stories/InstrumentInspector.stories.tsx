import type { Meta, StoryObj } from "@storybook/react-vite";
import { InstrumentInspector } from "../src/components/lcars-classic";
import { drawDeckPlan } from "../src/instruments";

const meta = {
  title: "Instruments/InstrumentInspector",
  component: InstrumentInspector,
  parameters: { docs: { description: { component: "Open a detailed canvas in a labelled dialog. Magnify the instrument to inspect a region and use Fit to view to reset it." } } },
  args: { title: "Bridge plan", description: "Top-down view of the main bridge", draw: drawDeckPlan("bridge"), appearance: "bridge" },
} satisfies Meta<typeof InstrumentInspector>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
