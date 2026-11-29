import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  Button,
  Label,
  Input,
  Field,
} from "../../src/components/ui";

const meta = {
  title: "Library/Overlays/Dialog",
  component: Dialog,
  tags: [
    "api:Dialog",
    "api:DialogTrigger",
    "api:DialogClose",
    "api:DialogContent",
    "api:DialogTitle",
    "api:DialogDescription",
  ],
  subcomponents: { DialogTrigger, DialogClose, DialogContent, DialogTitle, DialogDescription },
  parameters: {
    docs: {
      description: {
        component:
          "Modal with a labelled title, description, focus trap, Escape dismissal, and focus restoration to its trigger.",
      },
      source: {
        code: `import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  Button,
  Label,
  Input,
  Field,
} from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit project</DialogTitle>
        <DialogDescription>Update the name in this workspace.</DialogDescription>
        <Field>
          <Label htmlFor="edit-name">Project name</Label>
          <Input id="edit-name" defaultValue="Observatory" />
        </Field>
        <DialogClose asChild>
          <Button variant="secondary">Done</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Dialog>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit project</DialogTitle>
        <DialogDescription>Update the name in this workspace.</DialogDescription>
        <Field>
          <Label htmlFor="edit-name">Project name</Label>
          <Input id="edit-name" defaultValue="Observatory" />
        </Field>
        <DialogClose asChild>
          <Button variant="secondary">Done</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  ),
};
