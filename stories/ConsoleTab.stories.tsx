import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConsoleTab, ConsoleTabs, ConsoleTabList, ConsoleTabContent } from "../src/components/lcars-classic";


const meta = {
  title: "Controls/ConsoleTab",
  component: ConsoleTab,
  parameters: { docs: { description: { component: "Match each trigger value to a ConsoleTabContent value in the same ConsoleTabs root." } } },
  args: { value: "summary", children: "Summary" },
} satisfies Meta<typeof ConsoleTab>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => <ConsoleTabs defaultValue="summary">
    <ConsoleTabList aria-label="Sensor views"><ConsoleTab {...args} /><ConsoleTab value="contacts">Contacts</ConsoleTab></ConsoleTabList>
    <ConsoleTabContent value="summary">Long-range sensors online.</ConsoleTabContent>
    <ConsoleTabContent value="contacts">Three planetary bodies tracked.</ConsoleTabContent>
  </ConsoleTabs>,
};
