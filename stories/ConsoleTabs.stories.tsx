import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConsoleTabs, ConsoleTabList, ConsoleTab, ConsoleTabContent } from "../src/components/lcars-classic";


const meta = {
  title: "Controls/ConsoleTabs",
  component: ConsoleTabs,
  parameters: { docs: { description: { component: "Root of a tab set. Use defaultValue for local selection or value and onValueChange to control it." } } },
  args: { defaultValue: "summary" },
} satisfies Meta<typeof ConsoleTabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => <ConsoleTabs {...args}>
    <ConsoleTabList aria-label="Sensor views"><ConsoleTab value="summary">Summary</ConsoleTab><ConsoleTab value="contacts">Contacts</ConsoleTab></ConsoleTabList>
    <ConsoleTabContent value="summary">Long-range sensors online.</ConsoleTabContent>
    <ConsoleTabContent value="contacts">Three planetary bodies tracked.</ConsoleTabContent>
  </ConsoleTabs>,
};
