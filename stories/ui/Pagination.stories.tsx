import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Pagination, PaginationLink } from "../../src/components/ui";

const meta = {
  title: "Library/Navigation/Pagination",
  component: Pagination,
  tags: ["api:Pagination", "api:PaginationLink"],
  subcomponents: { PaginationLink },
  parameters: {
    docs: {
      description: {
        component: "Compose real page links and mark the active link with aria-current='page'.",
      },
      source: {
        code: `import { useState } from "react";
import { Pagination, PaginationLink } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function Example() {
  const [current, setCurrent] = useState(1);
  return (
    <Pagination>
      {[1, 2, 3].map((page) => (
        <PaginationLink
          key={page}
          href={"#page-" + page}
          aria-label={"Page " + page}
          aria-current={current === page ? "page" : undefined}
          onClick={() => setCurrent(page)}
        >
          {page}
        </PaginationLink>
      ))}
    </Pagination>
  );
}`,
      },
    },
  },
} satisfies Meta<typeof Pagination>;
export default meta;

function Example() {
  const [current, setCurrent] = useState(1);
  return (
    <Pagination>
      {[1, 2, 3].map((page) => (
        <PaginationLink
          key={page}
          href={"#page-" + page}
          aria-label={"Page " + page}
          aria-current={current === page ? "page" : undefined}
          onClick={() => setCurrent(page)}
        >
          {page}
        </PaginationLink>
      ))}
    </Pagination>
  );
}

export const Default: StoryObj = { render: () => <Example /> };
