import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBand } from "../src/components/lcars-classic";


const meta = {
  title: "Telemetry/StatusBand",
  component: StatusBand,
  parameters: { docs: { description: { component: "Announce a changing state with a visible label and a live status message. Keep the message meaningful without its color." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { label: "Sensor array", children: "Sweep complete", tone: "green" },
} satisfies Meta<typeof StatusBand>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
