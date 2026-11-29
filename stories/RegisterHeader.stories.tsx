import type { Meta, StoryObj } from "@storybook/react-vite";
import { RegisterHeader } from "../src/components/lcars-classic";


const meta = {
  title: "Structure/RegisterHeader",
  component: RegisterHeader,
  parameters: { docs: { description: { component: "Place this at the top of the console. Keep the ship name in title and supply compact label/value pairs for the register." } } },
  args: { identifier: "LCARS", title: "USS ASTERIA", entries: [{ label: "Station", value: "Flight control" }, { label: "Watch", value: "Alpha" }] },
} satisfies Meta<typeof RegisterHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
