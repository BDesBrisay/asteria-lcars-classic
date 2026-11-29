import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../../src/components/ui";

const meta = {
  title: "Library/Layout/Accordion",
  component: Accordion,
  tags: ["api:Accordion", "api:AccordionItem", "api:AccordionTrigger", "api:AccordionContent"],
  subcomponents: { AccordionItem, AccordionTrigger, AccordionContent },
  parameters: {
    docs: {
      description: {
        component: "Single or multiple expandable sections with keyboard-operable triggers.",
      },
      source: {
        code: `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="access">
      <AccordionItem value="access">
        <AccordionTrigger>Who can join?</AccordionTrigger>
        <AccordionContent>Anyone with a workspace invitation.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionTrigger>How does billing work?</AccordionTrigger>
        <AccordionContent>Usage is billed monthly.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Accordion>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="access">
      <AccordionItem value="access">
        <AccordionTrigger>Who can join?</AccordionTrigger>
        <AccordionContent>Anyone with a workspace invitation.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionTrigger>How does billing work?</AccordionTrigger>
        <AccordionContent>Usage is billed monthly.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
