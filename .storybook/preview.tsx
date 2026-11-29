import type { Preview } from "@storybook/react-vite";
import { LcarsSurface } from "../src/components/lcars-classic";
import { theme } from "./theme";
import "../src/components/lcars-classic/lcars.css";
import "../src/components/ui/ui.css";
import "./preview.css";

const preview: Preview = {
  tags: ["autodocs"],
  globalTypes: {
    appearance: { toolbar: { title: "Appearance", icon: "paintbrush", items: ["bridge", "classic"] } },
  },
  initialGlobals: { appearance: "bridge" },
  decorators: [(Story, context) => (
    <LcarsSurface appearance={context.globals.appearance} className="asteria-specimen">
      <Story />
    </LcarsSurface>
  )],
  parameters: {
    docs: { theme },
    backgrounds: { disable: true },
    options: { storySort: { order: ["Library", ["Component catalog", "Getting started", "Actions", "Forms", "Layout", "Navigation", "Overlays", "Feedback", "Data", "Examples"], "Guide", "Structure", "Navigation", "Controls", "Forms", "Telemetry", "Instruments", "Blocks"] } },
  },
};
export default preview;
