import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsSurface, StatusBand } from "../src/components/lcars-classic";


const meta = {
  title: "Structure/LcarsSurface",
  component: LcarsSurface,
  parameters: { docs: { description: { component: "Wrap a console in this element to scope its typography, palette and focus styles. Bridge is the TNG-inspired default. Pick classic for the earlier appearance. Override --lc-* properties on the surface to customize its descendants." } } },
  args: { appearance: "bridge", children: <StatusBand label="Console">Bridge online</StatusBand> },
} satisfies Meta<typeof LcarsSurface>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
