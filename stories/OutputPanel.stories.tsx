import type { Meta, StoryObj } from "@storybook/react-vite";
import OutputPanel from "../src/components/output-panel";

const meta = {
  title: "Blocks/OutputPanel",
  component: OutputPanel,
  parameters: { docs: { description: { component: "Move the target, then apply or revert the pending setpoint. The applied meter and status band reflect the committed value." } } },
} satisfies Meta<typeof OutputPanel>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
