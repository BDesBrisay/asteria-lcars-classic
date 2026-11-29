import type { Meta, StoryObj } from "@storybook/react-vite";
import StationForm from "../src/components/station-form";

const meta = {
  title: "Blocks/StationForm",
  component: StationForm,
  parameters: { docs: { description: { component: "Edit the station profile, add a handover note and apply the form. Submitting an empty callsign focuses the invalid input." } } },
} satisfies Meta<typeof StationForm>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
