import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsSelect } from "../src/components/lcars-classic";


const meta = {
  title: "Forms/LcarsSelect",
  component: LcarsSelect,
  parameters: { docs: { description: { component: "Use native option children. The select retains keyboard navigation and the device picker on phones." } } },
  argTypes: { variant: { control: "select", options: ["rail", "filled", "outline"] } },
  args: { variant: "rail", label: "Watch", defaultValue: "Alpha", children: <><option>Alpha</option><option>Beta</option><option>Gamma</option></> },
} satisfies Meta<typeof LcarsSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
