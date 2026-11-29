"use client";

import { useState } from "react";
import { InstrumentMap, LcarsSurface } from "../components/lcars-classic";
import { drawDeckPlan } from "../instruments";
import "../components/lcars-classic/lcars.css";

const paint = drawDeckPlan("bridge");
const points = [
  { id: "command", label: "Command well", x: 50, y: 50 },
  { id: "lift", label: "Starboard lift", x: 74.3, y: 60 },
];

export default function BridgeMap() {
  const [active, setActive] = useState("command");
  return <LcarsSurface appearance="bridge">
    <InstrumentMap label="Bridge floor plan" draw={paint} points={points}
      value={active} onSelect={setActive} />
    <p role="status">{points.find(point => point.id === active)?.label}</p>
  </LcarsSurface>;
}
