import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from "../../src/components/ui";

const meta = {
  title: "Library/Layout/Card",
  component: Card,
  tags: [
    "api:Card",
    "api:CardHeader",
    "api:CardTitle",
    "api:CardDescription",
    "api:CardContent",
    "api:CardFooter",
  ],
  args: { variant: "rail" },
  argTypes: { variant: { control: "select", options: ["rail", "outline"] } },
  subcomponents: { CardHeader, CardTitle, CardDescription, CardContent, CardFooter },
  parameters: {
    docs: {
      description: {
        component:
          "Compose a content container using a header, title, optional description, body, and footer.",
      },
      source: {
        code: `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project settings</CardTitle>
        <CardDescription>Workspace preferences</CardDescription>
      </CardHeader>
      <CardContent>Changes apply to this workspace.</CardContent>
      <CardFooter>
        <Button asChild variant="outline">
          <a href="#preferences">Preferences</a>
        </Button>
      </CardFooter>
    </Card>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Card>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Project settings</CardTitle>
        <CardDescription>Workspace preferences</CardDescription>
      </CardHeader>
      <CardContent>Changes apply to this workspace.</CardContent>
      <CardFooter>
        <Button asChild variant="outline">
          <a href="#preferences">Preferences</a>
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Outline: StoryObj<typeof meta> = { render: Default.render, args: { variant: "outline" } };
