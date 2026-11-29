import type { Meta, StoryObj } from "@storybook/react-vite";
import { EventLog } from "../src/components/lcars-classic";


const meta = {
  title: "Telemetry/EventLog",
  component: EventLog,
  parameters: { docs: { description: { component: "EventLog renders the shared Table with time, severity markers, and source. Supply a stable ID, time, message, source and severity for each event. An empty list renders the no-events state." } } },
  args: { events: [{ id: "sweep", time: "14:32", title: "Sweep complete", source: "Sensors", level: "success" }, { id: "relay", time: "14:29", title: "Relay signal acquired", source: "Ops", level: "signal" }] },
} satisfies Meta<typeof EventLog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { events: [] } };
