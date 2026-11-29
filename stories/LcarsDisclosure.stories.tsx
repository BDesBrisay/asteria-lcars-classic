import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsDisclosure } from "../src/components/lcars-classic";


const meta = {
  title: "Forms/LcarsDisclosure",
  component: LcarsDisclosure,
  parameters: { docs: { description: { component: "Place optional details behind a native disclosure. summary names the toggle. Enter or Space expands it." } } },
  args: { summary: "Calibration notes", children: "Last calibration completed during Alpha watch." },
} satisfies Meta<typeof LcarsDisclosure>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
