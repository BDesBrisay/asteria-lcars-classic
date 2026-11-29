import type { Meta, StoryObj } from "@storybook/react-vite";
import { SystemTile } from "../src/components/lcars-classic";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

const meta = {
  title: "Navigation/SystemTile",
  component: SystemTile,
  parameters: { docs: { description: { component: "A station selector with a register code and a pressed state. Pair multiple keys inside a ControlBank. Set disabled to keep an unavailable system visible." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { label: "Deflectors", code: "SYS 04", active: true, tone: "violet", onSelect: fn() },
} satisfies Meta<typeof SystemTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Tile(args) {
    const [, update] = useArgs();
    return <SystemTile {...args} onSelect={() => { update({ active: !args.active }); args.onSelect(); }} />;
  },
};
export const Disabled: Story = { args: { disabled: true } };
