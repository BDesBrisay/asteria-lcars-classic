import type { Meta, StoryObj } from "@storybook/react-vite";
import { LcarsButton } from "../src/components/lcars-classic";
import { fn } from "storybook/test";

const meta = {
  title: "Controls/LcarsButton",
  component: LcarsButton,
  parameters: { docs: { description: { component: "Use solid for the primary command and outline or ghost for secondary actions. Set type=\"submit\" explicitly for forms." } } },
  argTypes: { tone: { control: "select", options: ["amber", "violet", "cyan", "green", "coral"] } },
  args: { children: "Engage", variant: "solid", tone: "amber", onClick: fn() },
} satisfies Meta<typeof LcarsButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Outline: Story = { args: { variant: "outline", children: "Stand by" } };
export const Disabled: Story = { args: { disabled: true } };
