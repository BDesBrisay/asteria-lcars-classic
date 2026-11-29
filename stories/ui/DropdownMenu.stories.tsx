import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  Button,
} from "../../src/components/ui";

const meta = {
  title: "Library/Overlays/DropdownMenu",
  component: DropdownMenu,
  tags: [
    "api:DropdownMenu",
    "api:DropdownMenuTrigger",
    "api:DropdownMenuGroup",
    "api:DropdownMenuRadioGroup",
    "api:DropdownMenuContent",
    "api:DropdownMenuItem",
    "api:DropdownMenuLabel",
    "api:DropdownMenuSeparator",
    "api:DropdownMenuCheckboxItem",
    "api:DropdownMenuRadioItem",
  ],
  subcomponents: {
    DropdownMenuTrigger,
    DropdownMenuGroup,
    DropdownMenuRadioGroup,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioItem,
  },
  parameters: {
    docs: {
      description: {
        component:
          "The trigger caret points down when closed and up when open. Pass showCaret={false} to DropdownMenuTrigger for an icon-only trigger. Use a menu for actions. Use Select for a form value. Menu items support typeahead, keyboard navigation, and disabled states.",
      },
      source: {
        code: `import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  Button,
} from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  const [pinned, setPinned] = useState(false);
  const [sort, setSort] = useState("name");
  const [message, setMessage] = useState("");
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>Document</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => setMessage("Duplicate created")}>
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Archive</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem
            checked={pinned}
            onCheckedChange={(next) => setPinned(next === true)}
          >
            Pinned
          </DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="name">Sort by name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">Sort by date</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status">{message}</p>
    </div>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof DropdownMenu>;
export default meta;

function Example() {
  const [pinned, setPinned] = useState(false);
  const [sort, setSort] = useState("name");
  const [message, setMessage] = useState("");
  return (
    <div className="specimen-stack">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Actions</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>Document</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => setMessage("Duplicate created")}>
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem disabled>Archive</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem
            checked={pinned}
            onCheckedChange={(next) => setPinned(next === true)}
          >
            Pinned
          </DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="name">Sort by name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">Sort by date</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p role="status">{message}</p>
    </div>
  );
}

export const Default: StoryObj = { render: () => <Example /> };
