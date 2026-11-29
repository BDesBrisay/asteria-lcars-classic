# Asteria LCARS Classic

Build React sites with LCARS-themed buttons, form fields, cards, tabs, overlays and feedback. The console components add station rails, meters and interactive instruments. This independent Star Trek fan project includes original USS Asteria displays.

[Open the live component kit](https://bdesbrisay.github.io/asteria-lcars-classic/?station=kit) · [Explore the bridge](https://bdesbrisay.github.io/asteria-lcars-classic/) · [Storybook and API docs](https://bdesbrisay.github.io/asteria-lcars-classic/storybook/)

![Workspace settings and editable React source in the component kit](docs/component-kit.png)

## Install

For editable React source, use the [shadcn registry](#copy-source-with-shadcn). For compiled components and TypeScript declarations, install the versioned package archive. It supports React and React DOM 18.2+ or 19.

```sh
npm install https://github.com/BDesBrisay/asteria-lcars-classic/releases/download/npm-v0.8.1/asteria-lcars-classic-0.8.1.tgz
```

The [versioned release archive](https://github.com/BDesBrisay/asteria-lcars-classic/releases/tag/npm-v0.8.1) also contains the installable tarball.

Import the stylesheet once in your application entry or root layout. It brings in the color tokens, component styles and self-hosted fonts through Fontsource. The components work with plain CSS and do not require Tailwind or a shadcn setup.

## Use the general-purpose UI

The `/ui` entry point exports 28 component families. Import its CSS once. Each control works standalone in a React site, with forwarded refs, native form props where applicable, and scoped styles. The full package entry also exports the UI components.

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle, Field, Input, Label } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function SiteSearch() {
  return <Card>
    <CardHeader><CardTitle>Search projects</CardTitle></CardHeader>
    <CardContent>
      <form action="/search">
        <Field><Label htmlFor="query">Project name</Label><Input id="query" name="q" required /></Field>
        <Button type="submit">Search</Button>
      </form>
    </CardContent>
  </Card>;
}
```

## Card headers and field variants

A `CardTitle` inside a `CardHeader` sits on the colored upper rail of the default `Card`. Its lettering and elbow draw on the [TNG Main Engineering panel](https://images.propstore.com/909829.jpg). Choose `<Card variant="outline">` for a quieter frame.

`Input`, `Textarea`, `Select`, and their `Lcars` counterparts accept the same `variant` prop. The default `rail` has a dark face, angled leading edge and rounded cap. Use `variant="filled"` for dark lettering on a colored face, or `variant="outline"` for a thin border around a dark editing area. [Compare all three live](https://bdesbrisay.github.io/asteria-lcars-classic/storybook/?path=/story/library-examples-field-variants--default).

| Family | Components |
| --- | --- |
| Actions | Button, ToggleGroup |
| Forms | Input, Textarea, Label, Field, Select, Checkbox, RadioGroup, Switch, Slider |
| Layout | Card, Accordion, Separator |
| Navigation | Tabs, Breadcrumb, Pagination |
| Overlays | DropdownMenu, Dialog, Popover, Tooltip |
| Feedback | Badge, Alert, Progress, Skeleton, Toast |
| Data | Avatar, Table |

Browse the [component catalog](https://bdesbrisay.github.io/asteria-lcars-classic/storybook/?path=/docs/library-component-catalog--docs) for live states, compound parts, examples, and props. Change the palette with `--au-accent`, `--au-secondary`, `--au-surface`, and `--au-text`. Use a page-level scope for overlays or supply a locally themed DOM element to their `container` prop.

To copy a single family into a shadcn project:

```sh
npx shadcn@latest add https://bdesbrisay.github.io/asteria-lcars-classic/r/button.json
```

Import `Button` from `@/components/asteria-ui/button` and the stylesheet from `@/components/asteria-ui/ui.css`. Adapt the alias to your project. Use `r/ui.json` for all 28 families.

## Explore the components

[Open Storybook](https://bdesbrisay.github.io/asteria-lcars-classic/storybook/) to try the component library with live controls, examples and API docs. Start with the Guide or choose a component by name. Run `npm run storybook` to edit stories locally. The static documentation builds alongside the showcase.

## Use the bridge layout

Choose the flat bridge palette and register header for a TNG-era console:

```tsx
import "asteria-lcars-classic/styles.css";
import { LcarsSurface, RegisterHeader } from "asteria-lcars-classic";

export function BridgeHeader() {
  return <LcarsSurface appearance="bridge">
    <RegisterHeader identifier="LCARS" title="USS ASTERIA"
      entries={[{ label: "Registry", value: "NX–92704" }]} />
  </LcarsSurface>;
}
```

The bridge appearance applies to panels, station controls, meters and tables inside the surface. Use `drawDorsal(system)` for the saucer and drive plan or `drawDeckDisplay(system)` for the compartment cutaway. Both come from `asteria-lcars-classic/instruments` and accept `"overview"`, `"habitation"`, `"propulsion"` or `"defense"`. Open a keyboard-accessible fit or magnified view with the same painter:

```tsx
import { InstrumentInspector } from "asteria-lcars-classic";
import { drawDorsal } from "asteria-lcars-classic/instruments";

const paint = drawDorsal("propulsion");
export function DriveInspector() {
  return <InstrumentInspector appearance="bridge" title="Drive plan"
    description="Asteria dorsal projection, propulsion selected" draw={paint} />;
}
```

## Map an instrument

`InstrumentMap` places keyboard-accessible buttons over a canvas. Give each point an ID, a label and coordinates expressed as percentages of the drawing width and height. The component accepts a controlled selection and an aspect ratio (default 2:1). The included deck painter shares that aspect ratio.

```tsx
"use client";

import { useState } from "react";
import { InstrumentMap, LcarsSurface } from "asteria-lcars-classic";
import { drawDeckPlan } from "asteria-lcars-classic/instruments";
import "asteria-lcars-classic/styles.css";

const draw = drawDeckPlan("bridge");
const points = [
  { id: "command", label: "Command well", x: 50, y: 50 },
  { id: "lift", label: "Starboard lift", x: 74.3, y: 60 },
];

export function BridgePlan() {
  const [value, setValue] = useState("command");
  return <LcarsSurface appearance="bridge">
    <InstrumentMap label="Bridge plan" draw={draw} points={points}
      value={value} onSelect={setValue} />
  </LcarsSurface>;
}
```

`drawDeckPlan` accepts `"bridge"`, `"science"` or `"reactor"`. Pair it with `drawDeckLocator(1 | 4 | 12)` to show the floor in a ship elevation. `drawPowerGrid(auxiliary)` shows the current feed routing.

## A working systems panel

```tsx
"use client";

import { useState } from "react";
import "asteria-lcars-classic/styles.css";
import {
  LcarsButton, LcarsSurface, Meter, Panel, StatusBadge,
} from "asteria-lcars-classic";

export default function PowerControl() {
  const [auxiliary, setAuxiliary] = useState(false);

  return (
    <LcarsSurface style={{ background: "var(--lc-bg)", padding: 16 }}>
      <Panel
        title="Power distribution"
        tone="violet"
        actions={<StatusBadge>{auxiliary ? "Auxiliary" : "Primary"}</StatusBadge>}
      >
        <div style={{ display: "grid", gap: 16, padding: 16 }}>
          <Meter label="Core load" value={auxiliary ? 94 : 79} tone="amber" />
          <LcarsButton
            variant="solid"
            aria-pressed={auxiliary}
            onClick={() => setAuxiliary(!auxiliary)}
          >
            {auxiliary ? "Restore primary" : "Divert auxiliary"}
          </LcarsButton>
        </div>
      </Panel>
    </LcarsSurface>
  );
}
```

## Add an exterior view

The optional ship portrait is a WebP asset. With an asset-aware bundler such as Vite, import it as a URL. You can also supply your own image URL.

```tsx
import { ImagingDisplay, LcarsSurface } from "asteria-lcars-classic";
import ship from "asteria-lcars-classic/asteria.webp";

export function ExteriorView() {
  return (
    <LcarsSurface>
      <ImagingDisplay src={ship} alt="USS Asteria seen from above"
        designation="NX–92704" title="USS Asteria"
        readings={[{ label: "Crew", value: "146" }]} />
    </LcarsSurface>
  );
}
```

Set `--lc-imaging-height` to size the optical display. Its optional readings and caption are real text.

## Use the Asteria schematic

```tsx
"use client";

import { Instrument, LcarsSurface, Panel } from "asteria-lcars-classic";
import { drawSchematic } from "asteria-lcars-classic/instruments";

const paint = drawSchematic("overview");

export function VesselDisplay() {
  return (
    <LcarsSurface>
      <Panel title="Vessel schematic" tone="amber">
        <Instrument label="Asteria starboard and forward elevations" draw={paint} />
      </Panel>
    </LcarsSurface>
  );
}
```

Import the stylesheet as in the first example. The instruments entry also exports `drawWaveform(boosted)`, `drawSignalTrace(mode, emphasis)` and `drawOrbit(layer, plotted)`. Supply your own `InstrumentPainter` to draw with a canvas context and dimensions in CSS pixels. A stable painter reference avoids repainting on unrelated React updates.

## Components

| Group | Exports |
| --- | --- |
| Layout | LcarsSurface, RegisterHeader, StationRail, LcarsStrip, Panel |
| Controls | LcarsButton, LcarsRange, LcarsSwitch, ControlBank, SystemTile, ConsoleTabs, ConsoleTabList, ConsoleTab, ConsoleTabContent, ConsoleDialog |
| Telemetry | StatusBadge, StatusBand, ReadoutGrid, Readout, Meter, PulseMatrix |
| Data and graphics | DataTable, EventLog, Instrument, InstrumentMap, InstrumentInspector, ImagingDisplay |

TypeScript declarations cover all exports. The package includes the public types `Tone`, `Station`, `ConsoleEvent` and `InstrumentPainter`, plus `MapPoint`. Import `ShipSystem` from the instruments entry.

### Build a control panel

Use `ControlBank` with a visible label on each `SystemTile` and an accessible name on the group. Use `ReadoutGrid` to keep related readings together. Both adapt to the width of their parent. Set `--lc-key-width` or `--lc-readout-min` on the surrounding surface to tune when the controls wrap.

```tsx
"use client";

import { useState } from "react";
import { LcarsRange, LcarsSurface, LcarsSwitch, Panel, StatusBand } from "asteria-lcars-classic";
import "asteria-lcars-classic/styles.css";

export function OutputControl() {
  const [enabled, setEnabled] = useState(true);
  const [level, setLevel] = useState(64);
  return <LcarsSurface appearance="bridge">
    <Panel title="Output control">
      <LcarsSwitch label="Enable output" checked={enabled} onCheckedChange={setEnabled} />
      <LcarsRange label="Target level" value={level} unit="%" disabled={!enabled} onValueChange={setLevel} />
      <StatusBand label="Output status" tone={enabled ? "green" : "amber"}>
        {enabled ? "Online" : "Standby"}
      </StatusBand>
    </Panel>
  </LcarsSurface>;
}
```

The range uses a native input with `min`, `max`, and `step`. Arrow keys change it by one step. Home and End move to the extremes. The switch supports Space when focused. Both take a `name` for use in forms.

## Theme and integration

Apply a class to `LcarsSurface` and override variables on that element. Five accent tones are available: amber, violet, cyan, green and coral. Use `--lc-instrument-height` to size canvas displays.

```css
[data-lcars-classic].my-console {
  --lc-amber: #ffc680;
  --lc-violet: #b5a0ff;
  --lc-instrument-height: 420px;
}
```

The dialog renders in a portal with its own Classic surface. For shared dialog colors, set the overrides on `[data-lcars-classic]` globally. Declare interactive examples as client components in frameworks that use React Server Components.

## Copy source with shadcn

To initialize an existing Vite + Tailwind v4 app with the Asteria base, run the following command.

```sh
npx shadcn@latest init https://bdesbrisay.github.io/asteria-lcars-classic/r/asteria.json
```

This installs the shared palette, both starter blocks and the `@asteria` namespace. Import `StationForm` from `@/components/station-form` or `OutputPanel` from `@/components/output-panel` to render a working station.

In an initialized shadcn project, add all the console primitives with one command. The CLI respects your configured components directory.

```sh
npx shadcn@latest add https://bdesbrisay.github.io/asteria-lcars-classic/r/lcars-classic.json
```

Import from your components alias, for example `@/components/lcars-classic`. The bundle entry loads its stylesheet. To install items by name, merge this registry into your existing `components.json`.

```json
{
  "registries": {
    "@asteria": "https://bdesbrisay.github.io/asteria-lcars-classic/r/{name}.json"
  }
}
```

```sh
npx shadcn@latest add @asteria/station-form
```

| Item | What it installs |
| --- | --- |
| `asteria` | Design system base with bridge tokens, the component library and both starter blocks |
| `lcars-classic` | All console components with scoped styles |
| `lcars-primitives` | Panels, buttons, readouts, badges, meters, logs and tables |
| `lcars-controls` | Keyboard-operated tabs, dialogs, switches and sliders |
| `lcars-navigation` | Station rails, register headers, segmented strips and key banks |
| `lcars-forms` | Labelled input, native select, textarea and disclosure |
| `lcars-instruments` | Canvas display, inspector, selectable map and imaging display |
| `output-panel` | Working setpoint, meter, apply and revert example |
| `station-form` | Working form with validation, a station selector and watch notes |
| `bridge-theme` | Global semantic tokens for stock shadcn components, charts and sidebars in both color modes |

A single-family install exposes its module directly. Import the CSS once and wrap it in a surface. With the default alias, the standalone forms family works like this.

```tsx
import "@/components/lcars-classic/lcars.css";
import { LcarsInput } from "@/components/lcars-classic/forms";

export function CallsignField() {
  return <div data-lcars-classic="" data-appearance="bridge">
    <LcarsInput label="Callsign" name="callsign" hint="Use the ship's registered callsign." />
  </div>;
}
```

The two starter blocks are default exports in your configured components directory. The optional canvas painters ship in the npm package's `/instruments` entry. To install offline from a downloaded package, point the CLI at `./node_modules/asteria-lcars-classic/public/r/lcars-classic.json` after caching its dependencies.

## Develop and release

The source distribution includes the complete Vite showcase with Ship Systems, Warp Engineering and Astrometrics. Use Node.js 22 or newer for development.

```sh
npm ci
npm run dev
```

Run `npm run build:showcase` to type-check and build the example. Run `npm pack` to rebuild and create the npm tarball. The published payload contains compiled ESM, type declarations, the stylesheet, registry item, README and license. See PUBLISHING.md in the source distribution for release steps.

## Run the browser checks

From the source folder, build the showcase and run the Chromium checks. The suite exercises the production bundle at five viewport widths and writes the station renders to `qa/artifacts`.

```sh
npm run build:showcase
cd qa
npm ci
npx playwright install chromium
npm test
```

## License

MIT for the project's original code. Dependency packages and fonts retain their own licenses.
