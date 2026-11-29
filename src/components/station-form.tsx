"use client";

import { useState } from "react";
import { LcarsButton, LcarsDisclosure, LcarsInput, LcarsSelect, LcarsSurface, LcarsTextarea, StatusBand } from "./lcars-classic";
import "./lcars-classic/lcars.css";

export default function StationForm() {
  const [saved, setSaved] = useState<{ profile: string; note: string } | null>(null);
  const [error, setError] = useState("");
  return <LcarsSurface appearance="bridge">
    <form className="lcars-classic-form" noValidate onSubmit={event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const name = String(data.get("name")).trim();
      if (!name) {
        setError("Enter a profile name.");
        form.querySelector<HTMLInputElement>("input")?.focus();
        return;
      }
      setError("");
      setSaved({ profile: name + " · " + data.get("station"), note: String(data.get("note")).trim() });
    }}>
      <LcarsInput label="Profile name" name="name" required maxLength={48} defaultValue="Night watch"
        error={error} onChange={() => setError("")} />
      <LcarsSelect label="Station" name="station">
        <option>Engineering</option><option>Astrometrics</option><option>Ship systems</option>
      </LcarsSelect>
      <LcarsDisclosure summary="Watch notes">
        <LcarsTextarea label="Handover note" name="note" rows={2} hint="Optional" />
      </LcarsDisclosure>
      <LcarsButton type="submit" variant="solid">Apply profile</LcarsButton>
      <StatusBand label="Active profile" tone={saved ? "green" : "violet"}>{saved?.profile ?? "Standard watch"}</StatusBand>
      {saved?.note && <p>{saved.note}</p>}
    </form>
  </LcarsSurface>;
}
