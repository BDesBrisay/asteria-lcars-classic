import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConsoleTabList, ConsoleTabs, ConsoleTab, ConsoleTabContent } from "../src/components/lcars-classic";


const meta = {
  title: "Controls/ConsoleTabList",
  component: ConsoleTabList,
  parameters: { docs: { description: { component: "Group the tab triggers in a named list. Left and right arrows move between its tabs." } } },
  args: { "aria-label": "Sensor views" },
} satisfies Meta<typeof ConsoleTabList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => <ConsoleTabs defaultValue="summary">
    <ConsoleTabList {...args}><ConsoleTab value="summary">Summary</ConsoleTab><ConsoleTab value="contacts">Contacts</ConsoleTab></ConsoleTabList>
    <ConsoleTabContent value="summary">Long-range sensors online.</ConsoleTabContent>
    <ConsoleTabContent value="contacts">Three planetary bodies tracked.</ConsoleTabContent>
  </ConsoleTabs>,
};
