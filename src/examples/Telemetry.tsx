"use client";

import { useState } from "react";
import { LcarsRange, LcarsSurface, Meter, Readout } from "../components/lcars-classic";
import "../components/lcars-classic/lcars.css";

export default function PowerMonitor() {
  const [load, setLoad] = useState(79);
  return <LcarsSurface appearance="bridge">
    <Readout label="Reactor output" value={load} unit="%" tone="violet" />
    <Meter label="Bus load" value={load} tone="cyan" />
    <LcarsRange label="Power allocation" value={load} unit="%" tone="violet" onValueChange={setLoad} />
  </LcarsSurface>;
}
