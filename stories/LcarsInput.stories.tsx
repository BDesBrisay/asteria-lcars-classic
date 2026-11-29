import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsInput } from "../src/components/lcars-classic";


const meta = {
  title: "Forms/LcarsInput",
  component: LcarsInput,
  parameters: { docs: { description: { component: "Label a single-line field. Pass hint for guidance or error for a validation message linked to the input. Native input attributes pass through." } } },
  argTypes: { variant: { control: "select", options: ["rail", "filled", "outline"] } },
  args: { variant: "rail", label: "Callsign", defaultValue: "Asteria", hint: "Use the registered ship name." },
} satisfies Meta<typeof LcarsInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { defaultValue: "", error: "Enter a callsign." } };
