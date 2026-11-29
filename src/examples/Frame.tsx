import { LcarsSurface, RegisterHeader, LcarsStrip } from "../components/lcars-classic";
import "../components/lcars-classic/lcars.css";

export default function StationFrame() {
  return <LcarsSurface appearance="bridge">
    <RegisterHeader identifier="LCARS" title="Stellar cartography"
      entries={[{ label: "Sector", value: "043" }]} />
    <LcarsStrip segments={[
      { label: "Delos system", tone: "amber", weight: 6 },
      { label: "Online", tone: "violet", weight: 2 },
      { tone: "cyan" },
    ]} />
  </LcarsSurface>;
}
