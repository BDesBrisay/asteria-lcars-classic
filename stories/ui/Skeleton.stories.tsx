import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "../../src/components/ui";

const meta = {
  title: "Library/Feedback/Skeleton",
  component: Skeleton,
  tags: ["api:Skeleton"],
  parameters: {
    docs: {
      description: {
        component:
          "Reserve space while content loads. Put the accessible loading status on the containing region.",
      },
      source: {
        code: `import { Skeleton } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <div role="group" aria-busy="true" aria-label="Loading profile">
      <Skeleton style={{ width: "40%", height: 20 }} />
      <Skeleton style={{ width: "80%" }} />
      <Skeleton style={{ width: "65%" }} />
    </div>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Skeleton>;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <div role="group" aria-busy="true" aria-label="Loading profile" className="specimen-stack">
      <Skeleton style={{ width: "40%", height: 20 }} />
      <Skeleton style={{ width: "80%" }} />
      <Skeleton style={{ width: "65%" }} />
    </div>
  ),
};
