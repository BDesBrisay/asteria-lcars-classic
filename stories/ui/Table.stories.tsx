import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Table,
  TableCaption,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "../../src/components/ui";
import { DataTable, EventLog } from "../../src/components/lcars-classic";
import dataExample from "../DataTable.stories";
import eventExample from "../EventLog.stories";

const meta = {
  title: "Library/Data/Table",
  component: Table,
  tags: [
    "api:TableHeader",
    "api:TableBody",
    "api:TableRow",
    "api:TableHead",
    "api:TableCell",
    "api:TableCaption",
    "api:Table",
  ],
  subcomponents: { TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption },
  parameters: {
    docs: {
      description: {
        component: "Use Table for custom cells. DataTable maps ordered columns and keyed rows onto Table. EventLog uses DataTable for time, event and source, adding severity markers and an empty state. All three scroll horizontally on narrow screens.",
      },
    },
  },
} satisfies Meta<typeof Table>;
export default meta;

export const Default: StoryObj = {
  parameters: { docs: {
      source: {
        code: `import {
  Table,
  TableCaption,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Table>
      <TableCaption>Recent files</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Owner</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Quarterly report</TableCell>
          <TableCell>Jamie</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Research notes</TableCell>
          <TableCell>Alex</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,
      },
  } },
  render: () => (
    <Table>
      <TableCaption>Recent files</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Owner</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Quarterly report</TableCell>
          <TableCell>Jamie</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Research notes</TableCell>
          <TableCell>Alex</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const KeyedRows: StoryObj = {
  name: "DataTable · keyed rows",
  render: () => <DataTable {...dataExample.args} />,
  parameters: { docs: { source: { code: `import { DataTable } from "asteria-lcars-classic";
import "asteria-lcars-classic/styles.css";

<DataTable columns={[{ key: "deck", label: "Deck" }, { key: "station", label: "Station" }]}
  rows={[{ id: "01", cells: { deck: "01", station: "Main bridge" } }]} />` } } },
};

export const Events: StoryObj = {
  name: "EventLog · time and severity",
  render: () => <EventLog {...eventExample.args} />,
  parameters: { docs: { source: { code: `import { EventLog } from "asteria-lcars-classic";
import "asteria-lcars-classic/styles.css";

<EventLog events={[{ id: "sweep", time: "14:32", title: "Sweep complete", source: "Sensors", level: "success" }]} />` } } },
};
