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
        component: "Semantic HTML table with a horizontal scroll container for narrow layouts.",
      },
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
    },
  },
} satisfies Meta<typeof Table>;
export default meta;

export const Default: StoryObj = {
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
