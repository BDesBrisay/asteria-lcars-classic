import type { Meta, StoryObj } from "@storybook/react-vite";
import { InstrumentMap } from "../src/components/lcars-classic";
import { drawDeckPlan } from "../src/instruments";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

const meta = {
  title: "Instruments/InstrumentMap",
  component: InstrumentMap,
  parameters: { docs: { description: { component: "Overlay selectable points on a canvas. Coordinates are percentages of the drawing. The accessible name includes the visible marker number and its location." } } },
  args: { label: "Main bridge", draw: drawDeckPlan("bridge"), points: [{id: "command", label: "Command well", x: 50, y: 50}, {id: "lift", label: "Starboard lift", x: 74.3, y: 60}], value: "command", onSelect: fn() },
} satisfies Meta<typeof InstrumentMap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Map(args) {
    const [, update] = useArgs();
    return <InstrumentMap {...args} onSelect={value => { update({ value }); args.onSelect(value); }} />;
  },
};
