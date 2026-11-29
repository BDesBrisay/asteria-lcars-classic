import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConsoleDialog, LcarsButton } from "../src/components/lcars-classic";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";

const meta = {
  title: "Controls/ConsoleDialog",
  component: ConsoleDialog,
  parameters: { docs: { description: { component: "Open a controlled modal from a focusable trigger. Supply a title and description. Escape closes the dialog and focus returns to the opener." } } },
  args: { open: false, title: "Transfer command", description: "Assign helm control to the relief officer.", onOpenChange: fn(), children: "Helm is ready for handover." },
} satisfies Meta<typeof ConsoleDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: function Modal(args, context) {
    const [, update] = useArgs();
    const change = (open: boolean) => { update({open}); args.onOpenChange(open); };
    return <><LcarsButton onClick={() => change(true)}>Transfer command</LcarsButton>
      <ConsoleDialog {...args} appearance={context.globals.appearance} onOpenChange={change}>
        <LcarsButton variant="solid" onClick={() => change(false)}>Acknowledge</LcarsButton>
      </ConsoleDialog></>;
  },
};
