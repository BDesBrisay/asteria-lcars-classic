import type { DeckPlan } from "./deck-atlas";
import { drawPowerGrid } from "./power-grid";
import { DeckAtlas, DeckLocator } from "./DeckAtlas";
import exterior from "./assets/asteria.webp";
import { useMemo, useState } from "react";
import { Activity, Aperture, AudioLines, Compass, Cpu, Crosshair, Orbit, Radio, Shield, Zap } from "lucide-react";
import { ControlBank, ReadoutGrid, StatusBand, ConsoleTab, ConsoleTabContent, ConsoleTabList, ConsoleTabs, DataTable, EventLog, ImagingDisplay, Instrument, InstrumentMap, InstrumentInspector, LcarsButton, LcarsStrip, Meter, Panel, PulseMatrix, Readout, StatusBadge, SystemTile } from "./components/lcars-classic";
import type { ConsoleEvent, Tone } from "./components/lcars-classic";
import { drawDeckDisplay, drawSignalTrace, drawWaveform } from "./schematic";
import type { ShipSystem } from "./schematic";
import { drawDorsal } from "./dorsal";
import { drawOrbit } from "./orbit-painter";

const systems: { id: ShipSystem; label: string; code: string; tone: Tone; signal: string; percent: number }[] = [
  { id: "overview", label: "All systems", code: "SYS / 00", tone: "amber", signal: "Computer core", percent: 99 },
  { id: "propulsion", label: "Propulsion", code: "ENG / 01", tone: "violet", signal: "Field stability", percent: 96 },
  { id: "habitation", label: "Life support", code: "ENV / 02", tone: "cyan", signal: "Atmosphere regulation", percent: 98 },
  { id: "defense", label: "Deflectors", code: "FLD / 03", tone: "coral", signal: "Emitter integrity", percent: 91 },
];

const defaultChannels: { label: string; level: number; tone: Tone }[] = [
  { label: "EPS A", level: 87, tone: "amber" },
  { label: "EPS B", level: 71, tone: "violet" },
  { label: "OPS", level: 94, tone: "cyan" },
  { label: "ENV", level: 98, tone: "coral" },
  { label: "AUX", level: 64, tone: "amber" },
];

function AlertLevel({ alert }: { alert: boolean }) {
  return <StatusBand label="Ship condition" tone={alert ? "coral" : "green"}>
    {alert ? "Red alert" : "Condition green"}
  </StatusBand>;
}

export function MainSystems({ alert, boosted, events, onDrill, onStation, deck, setDeck }: { deck: DeckPlan; setDeck: (deck: DeckPlan) => void; onStation: (station: string) => void; alert: boolean; boosted: boolean; events: ConsoleEvent[]; onDrill: () => void }) {
  const [system, setSystem] = useState<ShipSystem>("overview");
  const [projection, setProjection] = useState("atlas");
  const [logMode, setLogMode] = useState("events");
  const selected = systems.find(item => item.id === system) ?? systems[0];
  const diagramMode = alert && system === "overview" ? "defense" : system;
  const draw = useMemo(() => drawDeckDisplay(diagramMode), [diagramMode]);
  const dorsal = useMemo(() => drawDorsal(diagramMode), [diagramMode]);
  const projectHull = () => { if (projection === "exterior" || projection === "atlas") setProjection("dorsal"); };
  return <div className="station-grid">
    <div className="diagram-group">
      <ConsoleTabs value={projection} onValueChange={setProjection}>
        <Panel title="Vessel analysis" tone={selected.tone} icon={<Crosshair />} actions={
          <ConsoleTabList aria-label="Vessel projection"><ConsoleTab value="atlas">Deck atlas</ConsoleTab><ConsoleTab value="dorsal">Dorsal</ConsoleTab><ConsoleTab value="decks">Deck plan</ConsoleTab><ConsoleTab value="exterior">Exterior</ConsoleTab></ConsoleTabList>
        }>
          <ConsoleTabContent value="atlas"><DeckAtlas deck={deck} setDeck={setDeck} onStation={onStation} /></ConsoleTabContent>
          <ConsoleTabContent value="dorsal">
            <div className="plate">
              <div className="plate-caption"><span>Dorsal projection</span><b>NX–92704</b></div>
              <Instrument label={`Dorsal plan of the USS Asteria, highlighting ${diagramMode}`} draw={dorsal} />
              <div className="plate-key"><span>312.8 m</span><i /><span>14 decks</span><i /><span>146 crew</span>
                <InstrumentInspector appearance="bridge" title="Dorsal projection" description={`USS Asteria · ${selected.label}`} draw={dorsal} />
              </div>
            </div>
          </ConsoleTabContent>
          <ConsoleTabContent value="exterior">
            <ImagingDisplay src={exterior} alt="Copper-lit Asteria seen from above, with paired violet warp nacelles" title="USS Asteria" designation="NX–92704"
              caption="Dorsal oblique view" readings={[{ label: "Length", value: "312.8 m" }, { label: "Decks", value: "14" }, { label: "Crew", value: "146" }]} />
          </ConsoleTabContent>
          <ConsoleTabContent value="decks">
            <Instrument label={`Starboard and forward elevation of the USS Asteria, highlighting ${diagramMode}`} draw={draw} />
            <div className="plate-key"><span>Starboard section</span><InstrumentInspector appearance="bridge" title="Deck plan" description={`USS Asteria · ${selected.label}`} draw={draw} /></div>
          </ConsoleTabContent>
        </Panel>
      </ConsoleTabs>
      {projection !== "atlas" && <ControlBank label="Schematic subsystem">
        {systems.map(item => <SystemTile key={item.id} label={item.label} code={item.code} tone={item.tone} active={item.id === system} onSelect={() => { setSystem(item.id); projectHull(); }} />)}
      </ControlBank>}
    </div>
    <aside className="side-column" aria-label="Ship health">
      <AlertLevel alert={alert} />
      <Panel title="Systems telemetry" code="SYS–01" tone="violet">
        <ReadoutGrid>
          <Readout label="Warp factor" value="5.20" tone="violet" icon={<Orbit />} />
          <Readout label="Hull stress" value="0.34" unit="%" icon={<Activity />} />
          <Readout label="Deflectors" value={alert ? "100" : "78"} unit="%" tone="coral" icon={<Shield />} />
          <Readout label="Core temp." value={boosted ? "342" : "328"} unit="K" tone="cyan" icon={<Cpu />} />
        </ReadoutGrid>
      </Panel>
      <Panel title="Power distribution" code="EPS" tone="coral">
        <div className="metrics"><PulseMatrix label="Current power load" channels={defaultChannels.map(channel => channel.label === "AUX" ? { ...channel, level: boosted ? 50 : alert ? 82 : channel.level } : channel)} /></div>
      </Panel>
      {projection === "atlas" ? <Panel title="Deck locator" tone="cyan"><DeckLocator deck={deck} /></Panel> : <div className="focused-system" data-tone={selected.tone}>
        <span>{selected.code} · {selected.label}</span>
        <Meter label={selected.signal} value={selected.percent} tone={selected.tone} />
      </div>}
    </aside>
    <ConsoleTabs value={logMode} onValueChange={setLogMode}>
      <Panel title="Operations log" code="BRIDGE" tone="cyan" icon={<Radio />} actions={
        <ConsoleTabList aria-label="Operations log view"><ConsoleTab value="events">Events</ConsoleTab><ConsoleTab value="decks">Deck register</ConsoleTab></ConsoleTabList>
      }>
        <ConsoleTabContent value="events"><div className="watch-events" tabIndex={events.length > 4 ? 0 : undefined} role="region" aria-label="Recent operations"><EventLog events={events} /></div></ConsoleTabContent>
        <ConsoleTabContent value="decks"><DataTable columns={[{ key: "deck", label: "Decks" }, { key: "section", label: "Section" }, { key: "state", label: "Status" }]}
          rows={[
            { id: "01", cells: { deck: "01–03", section: "Command and labs", state: <StatusBadge>Nominal</StatusBadge> } },
            { id: "04", cells: { deck: "04–09", section: "Habitation and support", state: <StatusBadge>Nominal</StatusBadge> } },
            { id: "10", cells: { deck: "10–14", section: "Warp reaction and services", state: <StatusBadge tone="violet">Monitored</StatusBadge> } },
          ]} /></ConsoleTabContent>
      </Panel>
    </ConsoleTabs>
    <Panel className="station-command" title="Bridge control" code="CMD" tone="amber">
      <div className="bridge-controls">
        <p>{alert ? "Condition red simulation active." : "Run a red alert simulation."}</p>
        <LcarsButton tone="coral" variant="solid" aria-pressed={alert} onClick={() => { projectHull(); onDrill(); }}><Shield />{alert ? "End drill" : "Alert drill"}</LcarsButton>
        <LcarsStrip segments={[{ tone: "amber", weight: 3 }, { tone: "coral", weight: 2 }, { tone: "violet" }, { tone: "cyan" }]} />
      </div>
    </Panel>
  </div>;
}

export function WarpEngineering({ alert, boosted, onRoute }: { alert: boolean; boosted: boolean; onRoute: () => void }) {
  const [projection, setProjection] = useState("chamber");
  const power = useMemo(() => drawPowerGrid(boosted), [boosted]);
  const draw = useMemo(() => drawWaveform(boosted, "bridge"), [boosted]);
  const trace = useMemo(() => drawSignalTrace("plasma", boosted), [boosted]);
  const channels: { label: string; level: number; tone: Tone }[] = [
    { label: "CORE", level: boosted ? 94 : 79, tone: "violet" },
    { label: "PORT", level: 83, tone: "cyan" },
    { label: "STBD", level: 86, tone: "cyan" },
    { label: "AUX", level: boosted ? 50 : 84, tone: "amber" },
    { label: "COOL", level: boosted ? 90 : 72, tone: "coral" },
  ];
  return <div className="station-grid">
    <ConsoleTabs value={projection} onValueChange={setProjection}>
      <Panel title="Warp engineering display" code="ENG–47" tone="violet" actions={
        <ConsoleTabList aria-label="Engineering projection"><ConsoleTab value="chamber">Chamber</ConsoleTab><ConsoleTab value="grid">Power grid</ConsoleTab></ConsoleTabList>
      }>
        <ConsoleTabContent value="chamber">
          <Instrument label={`Warp chamber containment field and harmonic waveforms, ${boosted ? "auxiliary" : "primary"} feed`} draw={draw} />
        </ConsoleTabContent>
        <ConsoleTabContent value="grid">
          <Instrument label={`EPS power grid, auxiliary feed ${boosted ? "online" : "in reserve"}`} draw={power} />
        </ConsoleTabContent>
        <div className="plot-tools">
          <LcarsStrip className="instrument-strip" segments={[{ label: boosted ? "Auxiliary feed" : "Primary feed", tone: boosted ? "amber" : "violet", weight: 5 }, { label: projection === "grid" ? "Bus distribution" : "Harmonic analysis", tone: "cyan", weight: 4 }]} />
          <InstrumentInspector appearance="bridge" title={projection === "grid" ? "Power grid" : "Reaction chamber"}
            description={boosted ? "Auxiliary feed · 11 active phase banks" : "Primary feed · 9 active phase banks"} draw={projection === "grid" ? power : draw} />
        </div>
      </Panel>
    </ConsoleTabs>
    <aside className="side-column" aria-label="Engineering readings">
      <AlertLevel alert={alert} />
      <Panel title="Reactor telemetry" code="CORE" tone="violet">
        <ReadoutGrid>
          <Readout label="Core output" value={boosted ? "1,418" : "1,284"} unit="TW" tone="violet" />
          <Readout label="Core temp." value={boosted ? "342" : "328"} unit="K" />
          <Readout label="Frequency" value={boosted ? "52.1" : "49.8"} unit="THz" tone="cyan" />
          <Readout label="Containment" value="98" unit="%" tone="coral" />
        </ReadoutGrid>
      </Panel>
      <Panel title="Bus loads" code="PLASMA" tone="coral"><div className="metrics"><PulseMatrix label="Warp power bus loads" channels={channels} /></div></Panel>
      <Panel title="Phase analysis" code="PLT–12" tone="violet" className="trace-panel"><Instrument label="Plasma phase trace" draw={trace} /></Panel>
    </aside>
    <Panel title="Energy distribution" tone="cyan" icon={<AudioLines />} actions={<StatusBadge tone="green">Field stable</StatusBadge>}>
      <DataTable columns={[{ key: "line", label: "Conduit" }, { key: "value", label: "Load" }, { key: "state", label: "State" }]}
        rows={[
          { id: "04", cells: { line: "04 · Main EPS", value: boosted ? "94%" : "79%", state: <StatusBadge>Online</StatusBadge> } },
          { id: "08", cells: { line: "08 · Auxiliary EPS", value: boosted ? "50%" : "84%", state: <StatusBadge tone={boosted ? "amber" : "violet"}>{boosted ? "Diverted" : "Reserve"}</StatusBadge> } },
          { id: "12", cells: { line: "12 · Coolant loop", value: boosted ? "90%" : "72%", state: <StatusBadge>Online</StatusBadge> } },
        ]} />
    </Panel>
    <Panel className="station-command" title="Power routing" tone="amber" icon={<Zap />}>
      <div className="bridge-controls">
        <p>{boosted ? "Auxiliary power diverted to the warp core." : "Transfer auxiliary power to the warp core."}</p>
        <LcarsButton variant="solid" tone="violet" aria-pressed={boosted} onClick={onRoute}>{boosted ? "Restore primary" : "Divert auxiliary"}</LcarsButton>
        <LcarsStrip segments={[{ tone: "violet", weight: 5 }, { tone: "cyan" }, { tone: "amber" }]} />
      </div>
    </Panel>
  </div>;
}

const contacts = [
  { id: "relay", label: "Relay 04", x: 33, y: 28, detail: "Navigation beacon", range: "18,420 km" },
  { id: "s19", label: "S-19", x: 84, y: 72, detail: "Survey probe", range: "31,780 km" },
  { id: "h12", label: "H-12", x: 38, y: 78, detail: "Ice fragment", range: "9,650 km" },
];
export function Astrometrics({ lock, onLock }: { lock: boolean; onLock: () => void }) {
  const [contactId, setContact] = useState("relay");
  const contact = contacts.find(item => item.id === contactId) ?? contacts[0];
  const [layer, setLayer] = useState("orbit");
  const draw = useMemo(() => drawOrbit(layer, lock, "bridge"), [layer, lock]);
  const trace = useMemo(() => drawSignalTrace("subspace", lock), [lock]);
  return <div className="station-grid">
    <ConsoleTabs value={layer} onValueChange={setLayer}>
      <Panel title="Delos IV orbital plot" code="SEC–043" tone="cyan" icon={<Orbit />} actions={
        <ConsoleTabList aria-label="Astrometrics layer"><ConsoleTab value="orbit">Orbit</ConsoleTab><ConsoleTab value="contacts">Contacts</ConsoleTab><ConsoleTab value="gravity">Gravity</ConsoleTab></ConsoleTabList>
      }>
        {["orbit", "contacts", "gravity"].map(mode => <ConsoleTabContent key={mode} value={mode}>
          {mode === "contacts" ? <>
            <InstrumentMap label="Delos IV sensor contacts" draw={draw} points={contacts} value={contactId} onSelect={setContact} />
            <div className="contact-return" aria-live="polite"><b>{contact.label}</b><span>{contact.detail}</span><strong>{contact.range}</strong></div>
          </> : <Instrument label={`Delos IV chart, ${mode} layer, ${lock ? "locked" : "proposed"} course`} draw={draw} overlay={
            <div className="diagram-overlay"><span>DELOS SYSTEM / 043</span><span>TACTICAL RANGE&nbsp; 42,610 KM</span></div>
          }/>}
        </ConsoleTabContent>)}
        <div className="plot-tools"><LcarsStrip className="instrument-strip" segments={[{ label: "Primary tracking", tone: "cyan", weight: 5 }, { label: "Transfer corridor", tone: "amber", weight: 4 }, { tone: "violet", weight: 1 }]} /><InstrumentInspector appearance="bridge" title="Delos IV survey" description={`Orbital plot · ${layer} layer`} draw={draw} /></div>
      </Panel>
    </ConsoleTabs>
    <aside className="side-column" aria-label="Astrometrics readings">
      <StatusBand label="Waypoint 07" tone={lock ? "green" : "cyan"}>{lock ? "Course locked" : "Transfer plotted"}</StatusBand>
      <Panel title="Orbital telemetry" code="NAV–02" tone="cyan">
        <ReadoutGrid>
          <Readout label="Approach" value="072.4" unit="°" tone="cyan" />
          <Readout label="ETA" value="08:24" unit="MIN" tone="violet" />
          <Readout label="Velocity" value="0.24" unit="C" />
          <Readout label="Pitch" value="+4.2" unit="°" tone="coral" />
        </ReadoutGrid>
      </Panel>
      <Panel title="Scanner health" tone="violet">
        <div className="metrics meter-stack"><Meter label="Aperture" value={96} /><Meter label="Synchronization" value={98} tone="violet" /><Meter label="Signal fidelity" value={82} tone="coral" /></div>
      </Panel>
      <Panel title="Subspace return" code="SIG–02" tone="coral" className="trace-panel"><Instrument label="Subspace return amplitude trace" draw={trace} /></Panel>
    </aside>
    <Panel title="Flight plan" code="DELOS IV" tone="amber" icon={<Compass />}>
      <DataTable columns={[{ key: "id", label: "Waypoint" }, { key: "label", label: "Operation" }, { key: "state", label: "Status" }]}
        rows={[
          { id: "06", cells: { id: "WP–06", label: "System entry", state: <StatusBadge>Passed</StatusBadge> } },
          { id: "07", cells: { id: "WP–07", label: "Delos IV transfer", state: <StatusBadge tone={lock ? "green" : "amber"}>{lock ? "Locked" : "Tracking"}</StatusBadge> } },
          { id: "08", cells: { id: "WP–08", label: "Survey orbit insertion", state: <StatusBadge tone="violet">Queued</StatusBadge> } },
        ]} />
    </Panel>
    <Panel className="station-command" title="Course control" tone="cyan">
      <div className="bridge-controls">
        <p>{lock ? "Transfer course locked to WP–07." : "Lock the plotted transfer to Delos IV."}</p>
        <LcarsButton variant="solid" tone="cyan" aria-pressed={lock} onClick={onLock}><Crosshair />{lock ? "Release course" : "Lock course"}</LcarsButton>
        <LcarsStrip segments={[{ tone: "cyan", weight: 3 }, { tone: "coral", weight: 2 }, { tone: "violet" }]} />
      </div>
    </Panel>
  </div>;
}
