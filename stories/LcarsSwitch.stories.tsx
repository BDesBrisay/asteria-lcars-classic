import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsSwitch } from "../src/components/lcars-classic";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

const meta = {
  title: "Controls/LcarsSwitch",
  component: LcarsSwitch,
  parameters: { docs: { description: { component: "A labelled binary switch. Supply checked and update it from onCheckedChange. Space changes the focused switch." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { label: "Auxiliary sensors", checked: true, onCheckedChange: fn() },
} satisfies Meta<typeof LcarsSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Switch(args) {
    const [, update] = useArgs();
    return <LcarsSwitch {...args} onCheckedChange={checked => { update({ checked }); args.onCheckedChange(checked); }} />;
  },
};
