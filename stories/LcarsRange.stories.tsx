import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsRange } from "../src/components/lcars-classic";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

const meta = {
  title: "Controls/LcarsRange",
  component: LcarsRange,
  parameters: { docs: { description: { component: "A native range with a setpoint readout. Give it a visible label, numeric bounds and a unit. Arrow keys move one step at a time." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { label: "Emitter power", value: 65, unit: "%", min: 0, max: 100, step: 1, onValueChange: fn() },
} satisfies Meta<typeof LcarsRange>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Range(args) {
    const [, update] = useArgs();
    return <LcarsRange {...args} onValueChange={value => { update({ value }); args.onValueChange(value); }} />;
  },
};
