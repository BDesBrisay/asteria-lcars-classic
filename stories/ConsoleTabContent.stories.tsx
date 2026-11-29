import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConsoleTabContent, ConsoleTabs, ConsoleTabList, ConsoleTab } from "../src/components/lcars-classic";


const meta = {
  title: "Controls/ConsoleTabContent",
  component: ConsoleTabContent,
  parameters: { docs: { description: { component: "Render one panel per value. The selected trigger controls which panel is visible." } } },
  args: { value: "summary", children: "Long-range sensors online." },
} satisfies Meta<typeof ConsoleTabContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: args => <ConsoleTabs defaultValue="summary">
    <ConsoleTabList aria-label="Sensor views"><ConsoleTab value="summary">Summary</ConsoleTab><ConsoleTab value="contacts">Contacts</ConsoleTab></ConsoleTabList>
    <ConsoleTabContent {...args} />
    <ConsoleTabContent value="contacts">Three planetary bodies tracked.</ConsoleTabContent>
  </ConsoleTabs>,
};
