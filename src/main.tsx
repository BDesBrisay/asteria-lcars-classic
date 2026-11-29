import { useEffect, useReducer, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Activity, Aperture, Layers3, Orbit } from "lucide-react";
import { ConsoleDialog, EventLog, LcarsStrip, LcarsSurface, RegisterHeader, StationRail } from "./components/lcars-classic";
import type { Station } from "./components/lcars-classic";
import { Astrometrics, MainSystems, WarpEngineering } from "./Displays";
import { initialWatch, updateWatch } from "./watch";
import type { DeckPlan } from "./deck-atlas";
import { Kit } from "./Kit";
import "./components/lcars-classic/lcars.css";
import "./classic.css";

const pages = {
  systems: { title: "Master Systems Display", label: "COMMAND", station: "BRIDGE", tone: "amber" },
  engineering: { title: "Warp Engineering", label: "USS ASTERIA", station: "ENGINEERING / EPS", tone: "violet" },
  astrometrics: { title: "Astrometrics", label: "USS ASTERIA", station: "SENSOR ARRAY / NAV", tone: "cyan" },
  kit: { title: "Component Kit", label: "LCARS CLASSIC", station: "REACT / SHADCN", tone: "coral" },
} as const;
type Display = keyof typeof pages;
const stations: Station[] = [
  { id: "systems", label: "Ship systems", icon: <Activity />, tone: "amber" },
  { id: "engineering", label: "Engineering", icon: <Aperture />, tone: "violet" },
  { id: "astrometrics", label: "Astrometrics", icon: <Orbit />, tone: "cyan" },
];

function currentDisplay(): Display {
  const view = new URLSearchParams(window.location.search).get("station");
  return view && Object.hasOwn(pages, view) ? view as Display : "systems";
}

function App() {
  const [view, setView] = useState<Display>(currentDisplay);
  const [watch, command] = useReducer(updateWatch, initialWatch);
  const [logOpen, setLogOpen] = useState(false);
  const latest = watch.events[0];
  const alert = watch.drill;
  const [deck, setDeck] = useState<DeckPlan>("bridge");
  const heading = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);
  const page = pages[view];

  useEffect(() => {
    function update() { shouldFocus.current = true; setView(currentDisplay()); }
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);

  useEffect(() => {
    document.title = pages[view].title + " · USS Asteria";
    if (shouldFocus.current) {
      heading.current?.focus({ preventScroll: true });
      shouldFocus.current = false;
    }
  }, [view]);

  function select(value: string) {
    if (!Object.hasOwn(pages, value) || value === view) return;
    const url = new URL(window.location.href);
    if (value === "systems") url.searchParams.delete("station");
    else url.searchParams.set("station", value);
    window.history.pushState(null, "", url);
    shouldFocus.current = true;
    setView(value as Display);
    window.scrollTo(0, 0);
  }

  return <LcarsSurface className="classic-console" appearance="bridge" data-alert={alert}>
    <a className="skip-control" href="#station-title">Skip station navigation</a>
    <RegisterHeader identifier="LCARS" title="USS ASTERIA" entries={[
      { label: "Registry", value: "NX–92704" },
      { label: "Stardate", value: "80642.7" },
      { label: "Ship status", value: alert ? "Drill active" : "Operational" },
    ]} />
    <div className="classic-frame">
      <StationRail stations={stations} active={view} onSelect={select} utility={
        <><button type="button" className="classic-kit-link" aria-current={view === "kit" ? "page" : undefined} onClick={() => select("kit")}><Layers3 /><span>Component kit</span></button>
          <button type="button" className="watch-recall" aria-haspopup="dialog" onClick={() => setLogOpen(true)}>
            <span>Watch log</span><time>{latest.time}</time><strong>{latest.title}</strong><small>Recall entries</small>
          </button></>
      } footer={
        <>
          <dl className="watch-register"><div><dt>Reactor feed</dt><dd>{watch.auxiliary ? "Auxiliary" : "Primary"}</dd></div><div><dt>Course</dt><dd>{watch.course ? "Locked" : "Plotted"}</dd></div></dl>
          <div className="rail-vessel"><small>DATA LINK</small><strong>ONLINE</strong></div>
          <div className="classic-bottom-elbow" aria-hidden="true" />
        </>
      } />
      <main className="classic-main">
        <LcarsStrip className="perimeter-strip top-strip" segments={[
          { tone: alert ? "coral" : "amber", weight: 13 },
          { label: alert ? "Condition red" : "Command", tone: alert ? "coral" : "violet", weight: 3 },
          { label: alert ? "Simulation" : "LCARS / 47", tone: alert ? "amber" : "coral", weight: 2 },
          { tone: "cyan", weight: .55 },
        ]} />
        <div className="classic-heading" data-tone={page.tone}>
          {view === "kit"
            ? <a className="kit-docs" href="./storybook/">Storybook &amp; docs</a>
            : <div className="classic-kicker"><span>{page.label}</span><i />{page.station}</div>}
          <h1 id="station-title" ref={heading} tabIndex={-1}>{page.title}</h1>
        </div>
        {view === "systems" && <MainSystems deck={deck} setDeck={setDeck} onStation={select} alert={alert} boosted={watch.auxiliary} events={watch.events} onDrill={() => command("drill")} />}
        {view === "engineering" && <WarpEngineering alert={alert} boosted={watch.auxiliary} onRoute={() => command("auxiliary")} />}
        {view === "astrometrics" && <Astrometrics lock={watch.course} onLock={() => command("course")} />}
        {view === "kit" && <Kit />}
        <button className="mobile-watch-log lcars-classic-button" type="button" aria-haspopup="dialog" onClick={() => setLogOpen(true)}>Open watch log</button>
        <LcarsStrip className="perimeter-strip bottom-strip" segments={[
          { tone: "violet", weight: 9 },
          { tone: "cyan", weight: 2.5 },
          { tone: "amber", weight: 1.5 },
          { tone: alert ? "coral" : "violet", weight: .4 },
        ]} />
      </main>
    </div>
    <ConsoleDialog appearance="bridge" open={logOpen} onOpenChange={setLogOpen}
      title="Watch log" description="Latest entries from the current bridge watch.">
      <EventLog events={watch.events} />
    </ConsoleDialog>
  </LcarsSurface>;
}
createRoot(document.getElementById("root")!).render(<App />);
