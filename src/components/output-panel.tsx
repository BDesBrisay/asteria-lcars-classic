"use client";

import { useState } from "react";
import {
  LcarsButton, LcarsRange, LcarsSurface, Meter, Panel, Readout,
  ReadoutGrid, StatusBadge, StatusBand,
} from "./lcars-classic";
import "./lcars-classic/lcars.css";

export default function OutputPanel() {
  const [applied, setApplied] = useState(64);
  const [target, setTarget] = useState(72);
  const pending = target !== applied;
  return <LcarsSurface appearance="bridge">
    <Panel title="Output control" tone="violet" actions={<StatusBadge>Online</StatusBadge>}>
      <div style={{ display: "grid", gap: 14 }}>
        <ReadoutGrid>
          <Readout label="Current output" value={applied} unit="%" tone="cyan" />
          <Readout label="Setpoint" value={target} unit="%" tone="amber" />
        </ReadoutGrid>
        <Meter label="Applied level" value={applied} tone="cyan" />
        <LcarsRange label="Target level" value={target} unit="%" onValueChange={setTarget} />
        <StatusBand label="Output status" tone={pending ? "amber" : "green"}>
          {pending ? "Unapplied change" : "Synchronized"}
        </StatusBand>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <LcarsButton variant="solid" disabled={!pending} onClick={() => setApplied(target)}>Apply level</LcarsButton>
          <LcarsButton tone="violet" disabled={!pending} onClick={() => setTarget(applied)}>Revert</LcarsButton>
        </div>
      </div>
    </Panel>
  </LcarsSurface>;
}
