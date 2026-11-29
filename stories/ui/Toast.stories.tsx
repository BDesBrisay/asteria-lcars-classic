import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  ToastProvider,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
  ToastViewport,
  Button,
} from "../../src/components/ui";

const meta = {
  title: "Library/Feedback/Toast",
  component: Toast,
  tags: [
    "api:ToastProvider",
    "api:Toast",
    "api:ToastTitle",
    "api:ToastDescription",
    "api:ToastClose",
    "api:ToastAction",
    "api:ToastViewport",
  ],
  subcomponents: {
    ToastProvider,
    ToastTitle,
    ToastDescription,
    ToastClose,
    ToastAction,
    ToastViewport,
  },
  parameters: {
    docs: {
      description: {
        component:
          "Announce short-lived feedback with a provider, viewport, and optional action. Use a visible control to dismiss it.",
      },
      source: {
        code: `import { useState } from "react";
import {
  ToastProvider,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
  ToastViewport,
  Button,
} from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <ToastProvider duration={6000}>
      <Button onClick={() => setOpen(true)}>Save draft</Button>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>Draft saved</ToastTitle>
        <ToastDescription>Your changes are available in drafts.</ToastDescription>
        <ToastAction altText="Undo saving this draft" onClick={() => setOpen(false)}>
          Undo
        </ToastAction>
        <ToastClose>Dismiss</ToastClose>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Toast>;
export default meta;

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <ToastProvider duration={6000}>
      <Button onClick={() => setOpen(true)}>Save draft</Button>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>Draft saved</ToastTitle>
        <ToastDescription>Your changes are available in drafts.</ToastDescription>
        <ToastAction altText="Undo saving this draft" onClick={() => setOpen(false)}>
          Undo
        </ToastAction>
        <ToastClose>Dismiss</ToastClose>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}

export const Default: StoryObj = { render: () => <Example /> };
