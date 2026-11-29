"use client";

import { useState } from "react";
import { ConsoleDialog, LcarsButton, LcarsSurface } from "../components/lcars-classic";
import "../components/lcars-classic/lcars.css";

export default function BridgeControl() {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  return <LcarsSurface appearance="bridge">
    <LcarsButton variant="solid" onClick={() => setOpen(true)}>Open dialog</LcarsButton>
    <p role="status">{confirmed ? "Handoff acknowledged." : "Awaiting handoff."}</p>
    <ConsoleDialog appearance="bridge" open={open} onOpenChange={setOpen}
      title="Bridge confirmation" description="Acknowledge the station handoff.">
      <LcarsButton onClick={() => { setConfirmed(true); setOpen(false); }}>Confirm</LcarsButton>
    </ConsoleDialog>
  </LcarsSurface>;
}
