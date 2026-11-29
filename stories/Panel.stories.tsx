import type { Meta, StoryObj } from "@storybook/react-vite";
import { Panel, Meter } from "../src/components/lcars-classic";


const meta = {
  title: "Structure/Panel",
  component: Panel,
  parameters: { docs: { description: { component: "Group one station task beneath a labelled header. Put the short station identifier in code and place related controls in actions." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { title: "Flight control", code: "CONN", tone: "amber", children: <Meter label="Impulse drive" value={72} /> },
} satisfies Meta<typeof Panel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
