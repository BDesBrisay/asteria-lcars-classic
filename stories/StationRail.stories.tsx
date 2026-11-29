import type { Meta, StoryObj } from "@storybook/react-vite";
import { StationRail } from "../src/components/lcars-classic";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

const meta = {
  title: "Navigation/StationRail",
  component: StationRail,
  parameters: { docs: { description: { component: "Use stable station IDs. active identifies the current page and onSelect requests navigation. Keep the return and menu keys together in the same column." } } },
  args: { stations: [{id: "conn", label: "Flight control", icon: null}, {id: "ops", label: "Operations", icon: null, tone: "violet"}, {id: "eng", label: "Engineering", icon: null, tone: "coral"}], active: "conn", onSelect: fn() },
} satisfies Meta<typeof StationRail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Rail(args) {
    const [, update] = useArgs();
    return <div style={{ maxWidth: 190 }}><StationRail {...args} onSelect={active => { update({ active }); args.onSelect(active); }} /></div>;
  },
};
