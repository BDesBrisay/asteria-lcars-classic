import { useState } from "react";
import { Copy, Download } from "lucide-react";
import { ConsoleTabs, ConsoleTabList, ConsoleTab, ConsoleTabContent, ControlBank, LcarsButton, LcarsSwitch, Panel, SystemTile } from "./components/lcars-classic";
import type { Tone } from "./components/lcars-classic";
import OutputPanel from "./components/output-panel";
import outputSource from "./components/output-panel.tsx?raw";
import BridgeMap from "./examples/Map";
import mapSource from "./examples/Map.tsx?raw";
import StationFrame from "./examples/Frame";
import PowerMonitor from "./examples/Telemetry";
import BridgeControl from "./examples/Controls";
import DrivePlan from "./examples/Instrument";
import frame from "./examples/Frame.tsx?raw";
import telemetry from "./examples/Telemetry.tsx?raw";
import controls from "./examples/Controls.tsx?raw";
import diagram from "./examples/Instrument.tsx?raw";
import manifest from "../package.json";
import WorkspaceSettings from "./examples/WorkspaceSettings";
import workspaceSource from "./examples/WorkspaceSettings.tsx?raw";
import "./components/ui/ui.css";

import StationForm from "./components/station-form";
import formSource from "./components/station-form.tsx?raw";

const archive = manifest.name + "-" + manifest.version + ".tgz";
const github = "https://github.com/BDesBrisay/asteria-lcars-classic";
const registryUrl = manifest.homepage + "r/lcars-classic.json";
const installMethods = [
  { label: "shadcn", command: "npx shadcn@latest add " + registryUrl },
  { label: "Design system", command: "npx shadcn@latest init " + manifest.homepage + "r/asteria.json" },
  { label: "npm", command: "npm install " + github + "/releases/download/npm-v" + manifest.version + "/" + archive },
  { label: "npm tarball", command: "npm install ./" + archive },
];
const families = [
  { label: "Site components", tone: "amber", source: workspaceSource, Component: WorkspaceSettings },
  { label: "Control panel", tone: "violet", source: outputSource, Component: OutputPanel },
  { label: "Deck map", tone: "amber", source: mapSource, Component: BridgeMap },
  { label: "Frame & strip", tone: "amber", source: frame, Component: StationFrame },
  { label: "Telemetry", tone: "violet", source: telemetry, Component: PowerMonitor },
  { label: "Controls", tone: "cyan", source: controls, Component: BridgeControl },
  { label: "Station form", tone: "green", source: formSource, Component: StationForm },
  { label: "Instrument", tone: "coral", source: diagram, Component: DrivePlan },
] as const;

function CopyButton({ value, label, tone }: { value: string; label: string; tone: Tone }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied");
    } catch {
      setMessage("Select the code to copy.");
    }
  }
  return <div className="copy-action">
    <LcarsButton tone={tone} onClick={() => void copy()}><Copy />{label}</LcarsButton>
    <span role="status">{message}</span>
  </div>;
}

export function Kit() {
  const [narrow, setNarrow] = useState(false);
  const [active, setActive] = useState(0);
  const { label, tone, source, Component } = families[active];
  const example = source
    .replace(/(?:\.\.\/components|\.)\/lcars-classic\/lcars\.css/g, manifest.name + "/styles.css")
    .replace(/(?:\.\.\/components|\.)\/lcars-classic/g, manifest.name)
    .replaceAll("../components/ui", manifest.name + "/ui")
    .replaceAll("../instruments", manifest.name + "/instruments");
  return <div className="kit-page">
    <ControlBank label="Component family">
      {families.map((item, index) => <SystemTile key={item.label} code={"UI / 0" + (index + 1)} label={item.label} tone={item.tone} active={active === index} onSelect={() => setActive(index)} />)}
    </ControlBank>
    <div className="kit-grid">
      <Panel title={label} code="LIVE" tone={tone} actions={<LcarsSwitch label="Narrow preview" checked={narrow} onCheckedChange={setNarrow} />}>
        <div className="kit-live" data-narrow={narrow}><div className="kit-sample"><Component /></div></div>
      </Panel>
      <Panel title="React example" tone="violet" actions={<CopyButton key={label} value={example} label="Copy JSX" tone="violet" />}>
        <pre className="kit-code" tabIndex={0} aria-label={label + " source code"}><code>{example}</code></pre>
      </Panel>
    </div>
    <Panel title="Install the component pack" code={"v" + manifest.version} tone="amber">
      <ConsoleTabs defaultValue="shadcn" className="kit-install-methods">
        <ConsoleTabList aria-label="Installation method">
          {installMethods.map(({ label }) => <ConsoleTab key={label} value={label}>{label}</ConsoleTab>)}
        </ConsoleTabList>
        {installMethods.map(({ label, command }) => <ConsoleTabContent key={label} value={label}>
          <div className="install-command"><code>{command}</code><CopyButton value={command} label="Copy command" tone="violet" /></div>
          {label !== "npm tarball"
            ? <a className="registry-link" href={github + "#copy-source-with-shadcn"}>Browse registry items</a>
            : <a className="registry-link" href={"./downloads/" + archive} download><Download size={16} /> Download v{manifest.version}</a>}
        </ConsoleTabContent>)}
      </ConsoleTabs>
    </Panel>
  </div>;
}
