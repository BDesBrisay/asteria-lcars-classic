import { useState } from "react";
import { composeStories } from "@storybook/react-vite";
import { Button, Field, Input, Label, Select } from "../../src/components/ui";
import * as ButtonStories from "./Button.stories";
import * as InputStories from "./Input.stories";
import * as TextareaStories from "./Textarea.stories";
import * as SelectStories from "./Select.stories";
import * as LabelStories from "./Label.stories";
import * as FieldStories from "./Field.stories";
import * as CheckboxStories from "./Checkbox.stories";
import * as RadioGroupStories from "./RadioGroup.stories";
import * as SwitchStories from "./Switch.stories";
import * as SliderStories from "./Slider.stories";
import * as CardStories from "./Card.stories";
import * as BadgeStories from "./Badge.stories";
import * as AlertStories from "./Alert.stories";
import * as SeparatorStories from "./Separator.stories";
import * as SkeletonStories from "./Skeleton.stories";
import * as ProgressStories from "./Progress.stories";
import * as TabsStories from "./Tabs.stories";
import * as DropdownMenuStories from "./DropdownMenu.stories";
import * as DialogStories from "./Dialog.stories";
import * as PopoverStories from "./Popover.stories";
import * as TooltipStories from "./Tooltip.stories";
import * as AccordionStories from "./Accordion.stories";
import * as TableStories from "./Table.stories";
import * as BreadcrumbStories from "./Breadcrumb.stories";
import * as PaginationStories from "./Pagination.stories";
import * as AvatarStories from "./Avatar.stories";
import * as ToastStories from "./Toast.stories";
import * as ToggleGroupStories from "./ToggleGroup.stories";

const tables = composeStories(TableStories);
function TablePreview() {
  const [view, setView] = useState("table");
  return <div className="specimen-stack">
    <Field>
      <Label htmlFor="table-sample">Table example</Label>
      <Select id="table-sample" value={view} onChange={event => setView(event.target.value)}>
        <option value="table">Table · custom cells</option>
        <option value="rows">DataTable · keyed rows</option>
        <option value="events">EventLog · time and severity</option>
      </Select>
    </Field>
    {view === "events" ? <tables.Events /> : view === "rows" ? <tables.KeyedRows /> : <tables.Default />}
  </div>;
}
const entries = [
  {
    name: "Button",
    group: "Actions",
    path: "library-actions-button--docs",
    Preview: composeStories(ButtonStories).Default,
  },
  {
    name: "Tabs",
    group: "Navigation",
    path: "library-navigation-tabs--docs",
    Preview: composeStories(TabsStories).Default,
  },
  {
    name: "Input",
    group: "Forms",
    path: "library-forms-input--docs",
    Preview: composeStories(InputStories).Default,
  },
  {
    name: "Card",
    group: "Layout",
    path: "library-layout-card--docs",
    Preview: composeStories(CardStories).Default,
  },
  {
    name: "DropdownMenu",
    group: "Overlays",
    path: "library-overlays-dropdownmenu--docs",
    Preview: composeStories(DropdownMenuStories).Default,
  },
  {
    name: "Textarea",
    group: "Forms",
    path: "library-forms-textarea--docs",
    Preview: composeStories(TextareaStories).Default,
  },
  {
    name: "Select",
    group: "Forms",
    path: "library-forms-select--docs",
    Preview: composeStories(SelectStories).Default,
  },
  {
    name: "Checkbox",
    group: "Forms",
    path: "library-forms-checkbox--docs",
    Preview: composeStories(CheckboxStories).Default,
  },
  {
    name: "Dialog",
    group: "Overlays",
    path: "library-overlays-dialog--docs",
    Preview: composeStories(DialogStories).Default,
  },
  {
    name: "Badge",
    group: "Feedback",
    path: "library-feedback-badge--docs",
    Preview: composeStories(BadgeStories).Palette,
  },
  {
    name: "Label",
    group: "Forms",
    path: "library-forms-label--docs",
    Preview: composeStories(LabelStories).Default,
  },
  {
    name: "Field",
    group: "Forms",
    path: "library-forms-field--docs",
    Preview: composeStories(FieldStories).Default,
  },
  {
    name: "RadioGroup",
    group: "Forms",
    path: "library-forms-radiogroup--docs",
    Preview: composeStories(RadioGroupStories).Default,
  },
  {
    name: "Switch",
    group: "Forms",
    path: "library-forms-switch--docs",
    Preview: composeStories(SwitchStories).Default,
  },
  {
    name: "Slider",
    group: "Forms",
    path: "library-forms-slider--docs",
    Preview: composeStories(SliderStories).Default,
  },
  {
    name: "Alert",
    group: "Feedback",
    path: "library-feedback-alert--docs",
    Preview: composeStories(AlertStories).Default,
  },
  {
    name: "Separator",
    group: "Layout",
    path: "library-layout-separator--docs",
    Preview: composeStories(SeparatorStories).Default,
  },
  {
    name: "Skeleton",
    group: "Feedback",
    path: "library-feedback-skeleton--docs",
    Preview: composeStories(SkeletonStories).Default,
  },
  {
    name: "Progress",
    group: "Feedback",
    path: "library-feedback-progress--docs",
    Preview: composeStories(ProgressStories).Default,
  },
  {
    name: "Popover",
    group: "Overlays",
    path: "library-overlays-popover--docs",
    Preview: composeStories(PopoverStories).Default,
  },
  {
    name: "Tooltip",
    group: "Overlays",
    path: "library-overlays-tooltip--docs",
    Preview: composeStories(TooltipStories).Default,
  },
  {
    name: "Accordion",
    group: "Layout",
    path: "library-layout-accordion--docs",
    Preview: composeStories(AccordionStories).Default,
  },
  {
    name: "Table",
    group: "Data",
    path: "library-data-table--docs",
    aliases: ["DataTable", "EventLog", "Event log"],
    Preview: TablePreview,
  },
  {
    name: "Breadcrumb",
    group: "Navigation",
    path: "library-navigation-breadcrumb--docs",
    Preview: composeStories(BreadcrumbStories).Default,
  },
  {
    name: "Pagination",
    group: "Navigation",
    path: "library-navigation-pagination--docs",
    Preview: composeStories(PaginationStories).Default,
  },
  {
    name: "Avatar",
    group: "Data",
    path: "library-data-avatar--docs",
    Preview: composeStories(AvatarStories).Default,
  },
  {
    name: "Toast",
    group: "Feedback",
    path: "library-feedback-toast--docs",
    Preview: composeStories(ToastStories).Default,
  },
  {
    name: "ToggleGroup",
    group: "Actions",
    path: "library-actions-togglegroup--docs",
    Preview: composeStories(ToggleGroupStories).Default,
  },
];

export function Catalog() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = entries.filter(
    (entry) =>
      (category === "All" || category === entry.group) &&
      [entry.name, ...(entry.aliases ?? [])].some(name => name.toLowerCase().includes(query.trim().toLowerCase())),
  );
  return (
    <div className="asteria-catalog">
      <div className="catalog-tools">
        <Label htmlFor="component-search">Find a component</Label>
        <Input
          id="component-search"
          type="search"
          placeholder="Button, Tabs, Card…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div role="group" aria-label="Component category" className="catalog-filters">
          {["All", "Actions", "Forms", "Layout", "Navigation", "Overlays", "Feedback", "Data"].map(
            (group) => (
              <Button
                type="button"
                size="sm"
                variant={category === group ? "default" : "outline"}
                key={group}
                aria-pressed={category === group}
                onClick={() => setCategory(group)}
              >
                {group}
              </Button>
            ),
          )}
        </div>
      </div>
      <div className="catalog-grid">
        {filtered.map((entry) => (
          <section className="catalog-sample" key={entry.name}>
            <a className="catalog-name" target="_top" href={"./?path=/docs/" + entry.path}>
              {entry.name}
              <span aria-hidden="true">↗</span>
            </a>
            <div className="catalog-preview">
              <entry.Preview />
            </div>
          </section>
        ))}
      </div>
      {!filtered.length && (
        <p role="status">No matching components. Try another name or category.</p>
      )}
    </div>
  );
}
