"use client";

import { useId, useState } from "react";
import {
  Button,
  Card,
  type CardProps,
  type FieldVariant,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Field,
  Label,
  Input,
  Textarea,
  Select,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Alert,
  AlertTitle,
  AlertDescription,
} from "../components/ui";

type WorkspaceSettingsProps = {
  cardVariant?: CardProps["variant"];
  fieldVariant?: FieldVariant | "mixed";
};

export default function WorkspaceSettings({ cardVariant = "rail", fieldVariant = "mixed" }: WorkspaceSettingsProps) {
  const variant = fieldVariant === "mixed" ? undefined : fieldVariant;
  const id = useId();
  const [saved, setSaved] = useState("");
  return (
    <Card variant={cardVariant}>
      <CardHeader>
        <CardTitle>Workspace settings</CardTitle>
        <CardDescription>Profile and notification preferences</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="profile">
          <TabsList aria-label="Settings sections">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>
          <TabsContent value="profile" forceMount>
            <form
              style={{ display: "grid", gap: "1rem" }}
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                setSaved(String(data.get("workspace")) + " profile saved");
              }}
            >
              <Field>
                <Label htmlFor={id + "-workspace"}>Workspace name</Label>
                <Input
                  variant={variant ?? "rail"}
                  id={id + "-workspace"}
                  name="workspace"
                  defaultValue="Observatory"
                  required
                />
              </Field>
              <Field>
                <Label htmlFor={id + "-description"}>Description</Label>
                <Textarea
                  variant={variant ?? "outline"}
                  id={id + "-description"}
                  name="description"
                  defaultValue="Shared research and planning."
                  rows={2}
                />
              </Field>
              <Field>
                <Label htmlFor={id + "-visibility"}>Visibility</Label>
                <Select variant={variant ?? "filled"} id={id + "-visibility"} name="visibility" defaultValue="team">
                  <option value="team">Team only</option>
                  <option value="public">Public</option>
                </Select>
              </Field>
              <Button type="submit" style={{ justifySelf: "start" }}>
                Save profile
              </Button>
            </form>
          </TabsContent>
          <TabsContent value="notifications" forceMount>
            <form
              style={{ display: "grid", gap: "1rem" }}
              onSubmit={(event) => {
                event.preventDefault();
                setSaved(
                  new FormData(event.currentTarget).has("digest")
                    ? "Weekly digest enabled"
                    : "Weekly digest disabled",
                );
              }}
            >
              <Label>
                <Switch name="digest" defaultChecked /> Weekly digest
              </Label>
              <Button type="submit" style={{ justifySelf: "start" }}>
                Save notifications
              </Button>
            </form>
          </TabsContent>
        </Tabs>
        {saved && (
          <Alert role="status" variant="success">
            <AlertTitle>Preferences updated</AlertTitle>
            <AlertDescription>{saved}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
