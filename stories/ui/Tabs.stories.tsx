import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../src/components/ui";

const meta = {
  title: "Library/Navigation/Tabs",
  component: Tabs,
  tags: ["api:Tabs", "api:TabsList", "api:TabsTrigger", "api:TabsContent"],
  subcomponents: { TabsList, TabsTrigger, TabsContent },
  parameters: {
    docs: {
      description: {
        component:
          "Compose TabsList, TabsTrigger, and TabsContent with matching values. Supports controlled state and arrow-key navigation.",
      },
      source: {
        code: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project views">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview</TabsContent>
      <TabsContent value="activity">Recent changes</TabsContent>
    </Tabs>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Tabs>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project views">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview</TabsContent>
      <TabsContent value="activity">Recent changes</TabsContent>
    </Tabs>
  ),
};
