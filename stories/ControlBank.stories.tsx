import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ControlBank, SystemTile } from "../src/components/lcars-classic";
import { fn } from "storybook/test";

const meta = {
  title: "Navigation/ControlBank",
  component: ControlBank,
  parameters: { docs: { description: { component: "Group related keys with a meaningful accessible label. Keys wrap to additional rows when the bank narrows." } } },
  args: { label: "Sensor mode", children: <><SystemTile code="01" label="Passive" active onSelect={fn()} /><SystemTile code="02" label="Active" onSelect={fn()} /></> },
} satisfies Meta<typeof ControlBank>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Modes({label}) {
    const [mode, select] = React.useState("Passive");
    return <ControlBank label={label}>{["Passive", "Active"].map((name, i) =>
      <SystemTile key={name} code={String(i + 1)} label={name} active={name === mode} onSelect={() => select(name)} />
    )}</ControlBank>;
  },
};
