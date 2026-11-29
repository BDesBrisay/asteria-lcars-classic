import { useId } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardContent, CardHeader, CardTitle, Field, Input, Label, Select, Textarea } from "../../src/components/ui";

function FieldVariants() {
  const id = useId();
  return (
    <div className="field-variants">
      {(["rail", "filled", "outline"] as const).map((variant) => (
        <Card key={variant} role="group" aria-labelledby={id + variant}>
          <CardHeader><CardTitle id={id + variant}>{variant}</CardTitle></CardHeader>
          <CardContent className="specimen-stack">
            <Field>
              <Label htmlFor={id + variant + "-station"}>Station</Label>
              <Input id={id + variant + "-station"} variant={variant} defaultValue="Engineering" />
            </Field>
            <Field>
              <Label htmlFor={id + variant + "-watch"}>Watch</Label>
              <Select id={id + variant + "-watch"} variant={variant} defaultValue="Alpha">
                <option>Alpha</option><option>Beta</option><option>Gamma</option>
              </Select>
            </Field>
            <Field>
              <Label htmlFor={id + variant + "-log"}>Log entry</Label>
              <Textarea id={id + variant + "-log"} variant={variant} defaultValue="Sensors calibrated." rows={3} />
            </Field>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

const meta = {
  title: "Library/Examples/Field variants",
  component: FieldVariants,
  parameters: { docs: { description: { component: "Compare the three field variants. Edit a station name, change the watch, or tab between entries to see each treatment in use." } } },
} satisfies Meta<typeof FieldVariants>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
