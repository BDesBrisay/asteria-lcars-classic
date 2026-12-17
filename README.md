# Asteria LCARS Classic

React components for LCARS-inspired interfaces. Start with a button or form, or build a starship console with curved navigation rails, telemetry and interactive deck maps.

[**npm**](https://www.npmjs.com/package/asteria-lcars-classic) · [**Storybook**](https://bdesbrisay.github.io/asteria-lcars-classic/storybook/?path=/docs/library-component-catalog--docs) · [**Component directory**](https://github.com/BDesBrisay/asteria-lcars-classic/blob/main/docs/components.md) · [**Usage guide**](https://github.com/BDesBrisay/asteria-lcars-classic/blob/main/docs/README.md) · [**Live bridge**](https://bdesbrisay.github.io/asteria-lcars-classic/)

## Install

Use React and React DOM 18.2+ or 19. The package includes TypeScript declarations, scoped CSS and fonts.

```sh
npm install asteria-lcars-classic
```

```tsx
import { Button } from "asteria-lcars-classic/ui";
import "asteria-lcars-classic/ui.css";

export function SaveButton() {
  return <Button type="submit">Save settings</Button>;
}
```

For editable source, [add components with shadcn](https://github.com/BDesBrisay/asteria-lcars-classic/blob/main/docs/README.md#copy-source-with-shadcn).

## Screenshots

[![Bridge console with the main bridge deck plan, status panels and station rail](https://raw.githubusercontent.com/BDesBrisay/asteria-lcars-classic/main/docs/bridge.png)](https://bdesbrisay.github.io/asteria-lcars-classic/)

[![Workspace settings and the corresponding React code in the component kit](https://raw.githubusercontent.com/BDesBrisay/asteria-lcars-classic/main/docs/component-kit.png)](https://bdesbrisay.github.io/asteria-lcars-classic/?station=kit)

[Explore the component kit](https://bdesbrisay.github.io/asteria-lcars-classic/?station=kit) · [Browse the React source](https://github.com/BDesBrisay/asteria-lcars-classic/tree/main/src/components)

Independent Star Trek fan project. [MIT license](https://github.com/BDesBrisay/asteria-lcars-classic/blob/main/LICENSE) for original code. Fonts and dependencies retain their own licenses.
