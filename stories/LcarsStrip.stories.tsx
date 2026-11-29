import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsStrip } from "../src/components/lcars-classic";


const meta = {
  title: "Structure/LcarsStrip",
  component: LcarsStrip,
  parameters: { docs: { description: { component: "Compose a continuous horizontal band. The relative weight sets each segment\u2019s share of the row. Unlabelled segments are decorative." } } },
  args: { segments: [{tone: "amber", weight: 7}, {tone: "violet", label: "Command", weight: 3}, {tone: "coral", weight: 1}] },
} satisfies Meta<typeof LcarsStrip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
