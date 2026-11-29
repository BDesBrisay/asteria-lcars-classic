import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, AlertTitle, AlertDescription } from "../../src/components/ui";

const meta = {
  title: "Library/Feedback/Alert",
  component: Alert,
  tags: ["api:AlertTitle", "api:AlertDescription", "api:Alert"],
  subcomponents: { AlertTitle, AlertDescription },
  parameters: {
    docs: {
      description: {
        component:
          "Persistent contextual feedback. Use role='alert' for a newly triggered urgent message and role='status' for routine updates.",
      },
    },
  },
  args: { variant: "warning" },
} satisfies Meta<typeof Alert>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  parameters: {
    docs: {
      source: {
        code: `import { Alert, AlertTitle, AlertDescription } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Alert variant="warning">
      <AlertTitle>Storage limit</AlertTitle>
      <AlertDescription>Your workspace has used 85% of its capacity.</AlertDescription>
    </Alert>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>Storage limit</AlertTitle>
      <AlertDescription>Your workspace has used 85% of its capacity.</AlertDescription>
    </Alert>
  ),
};
export const Information: StoryObj<typeof meta> = {
  render: Default.render,
  args: { variant: "info" },
};
export const Destructive: StoryObj<typeof meta> = {
  render: Default.render,
  args: { variant: "destructive" },
};
