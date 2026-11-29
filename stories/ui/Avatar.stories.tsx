import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, AvatarImage, AvatarFallback } from "../../src/components/ui";

const meta = {
  title: "Library/Data/Avatar",
  component: Avatar,
  tags: ["api:Avatar", "api:AvatarImage", "api:AvatarFallback"],
  subcomponents: { AvatarImage, AvatarFallback },
  parameters: {
    docs: {
      description: {
        component:
          "Display an image with a fallback for missing or failed sources. Give informative portraits an accessible name.",
      },
      source: {
        code: `import { Avatar, AvatarImage, AvatarFallback } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  return (
    <Avatar aria-label="Jamie Lee" role="img">
      <AvatarImage src="/profile.jpg" alt="" />
      <AvatarFallback>JL</AvatarFallback>
    </Avatar>
  );
}`,
      },
    },
  },
  args: { src: "" },
} satisfies Meta;
export default meta;

export const Default: StoryObj<{ src: string }> = {
  render: (args) => (
    <Avatar aria-label="Jamie Lee" role="img">
      <AvatarImage src={String(args.src || "") || undefined} alt="" />
      <AvatarFallback>JL</AvatarFallback>
    </Avatar>
  ),
};
