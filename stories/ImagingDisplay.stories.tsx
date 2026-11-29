import type { Meta, StoryObj } from "@storybook/react-vite";
import { ImagingDisplay } from "../src/components/lcars-classic";
import exterior from "../src/assets/asteria.webp";

const meta = {
  title: "Instruments/ImagingDisplay",
  component: ImagingDisplay,
  parameters: { docs: { description: { component: "Frame a still image with a designation, caption and optional telemetry. Provide alternative text that describes what the image shows." } } },
  args: { src: exterior, alt: "Copper-lit exterior of the USS Asteria", title: "Exterior survey", designation: "NX-92704", readings: [{label: "View", value: "Port bow"}] },
} satisfies Meta<typeof ImagingDisplay>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
