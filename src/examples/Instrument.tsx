"use client";

import { Instrument, LcarsSurface } from "../components/lcars-classic";
import { drawDorsal } from "../instruments";
import "../components/lcars-classic/lcars.css";

const paint = drawDorsal("propulsion");

export default function DrivePlan() {
  return <LcarsSurface appearance="bridge">
    <Instrument label="Dorsal plan highlighting propulsion" draw={paint} />
  </LcarsSurface>;
}
