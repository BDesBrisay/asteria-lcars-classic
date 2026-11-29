import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsTextarea } from "../src/components/lcars-classic";


const meta = {
  title: "Forms/LcarsTextarea",
  component: LcarsTextarea,
  parameters: { docs: { description: { component: "Use for multiline entries. rows controls the initial height. Hints and validation errors are associated with the textarea." } } },
  argTypes: { variant: { control: "select", options: ["rail", "filled", "outline"] } },
  args: { variant: "rail", label: "Handover note", rows: 3, defaultValue: "Maintain a passive sensor watch." },
} satisfies Meta<typeof LcarsTextarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
