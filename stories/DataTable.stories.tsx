import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataTable } from "../src/components/lcars-classic";


const meta = {
  title: "Telemetry/DataTable",
  component: DataTable,
  parameters: { docs: { description: { component: "DataTable renders the shared Table from row data. Define ordered columns with unique keys. Each row has a stable ID and a cells object keyed by column." } } },
  args: { columns: [{key: "deck", label: "Deck"}, {key: "station", label: "Station"}], rows: [{id: "01", cells: {deck: "01", station: "Main bridge"}}, {id: "12", cells: {deck: "12", station: "Engineering"}}] },
} satisfies Meta<typeof DataTable>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { rows: [] } };
