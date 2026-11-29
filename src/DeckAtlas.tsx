import { useMemo, useState } from "react";
import { ControlBank, SystemTile, InstrumentInspector, InstrumentMap, LcarsButton } from "./components/lcars-classic";
import { drawDeckLocator } from "./schematic";
import { Instrument } from "./components/lcars-classic";
import { drawDeckPlan } from "./deck-atlas";
import type { DeckPlan } from "./deck-atlas";

type Compartment = { id: string; label: string; x: number; y: number; detail: string };
const decks: Record<DeckPlan, { number: string; label: string; points: Compartment[] }> = {
  bridge: {
    number: "01", label: "Main bridge", points: [
      { id: "command", label: "Command well", x: 50, y: 50, detail: "Three command seats overlook the forward conn and operations consoles." },
      { id: "tactical", label: "Tactical rail", x: 49, y: 72, detail: "The aft horseshoe console monitors deflectors and shipwide alerts." },
      { id: "lift", label: "Starboard lift", x: 74.3, y: 60, detail: "The starboard turbolift connects the bridge to science and engineering." },
    ]
  },
  science: {
    number: "04", label: "Astrometrics", points: [
      { id: "astrolab", label: "Projection well", x: 49, y: 48, detail: "The central projector combines survey returns into the Delos IV orbital plot." },
      { id: "lab", label: "Sensor lab", x: 75, y: 38, detail: "Analysts resolve long-range contacts at the starboard sensor consoles." },
      { id: "data", label: "Analysis bank", x: 47, y: 76, detail: "The aft analysis bank correlates gravity readings with the flight plan." },
    ]
  },
  reactor: {
    number: "12", label: "Engineering", points: [
      { id: "intermix", label: "Intermix chamber", x: 50, y: 49, detail: "The reaction chamber supplies the port and starboard plasma conduits." },
      { id: "eps", label: "EPS manifold", x: 72, y: 36, detail: "The starboard manifold distributes reactor output to the primary bus." },
      { id: "coolant", label: "Coolant bank", x: 28, y: 73, detail: "The aft heat exchangers maintain the reactor coolant loop." },
    ]
  },
};
export function DeckAtlas({ deck, setDeck, onStation }: { deck: DeckPlan; setDeck: (deck: DeckPlan) => void; onStation: (station: string) => void }) {
  const [index, setIndex] = useState(0);
  const current = decks[deck], selected = current.points[index];
  const paint = useMemo(() => drawDeckPlan(deck), [deck]);
  return <div className="deck-atlas">
    <div className="atlas-identity"><div><small>DECK {current.number}</small><h3>{current.label}</h3></div>
      <InstrumentInspector appearance="bridge" title={current.label + " plan"} description={"Deck " + current.number + " · " + current.points.map(point => point.label).join(", ")} draw={paint} /></div>
    <InstrumentMap label={current.label + " architectural plan"} draw={paint} points={current.points}
      value={selected.id} onSelect={id => setIndex(current.points.findIndex(point => point.id === id))} />
    <div className="atlas-detail" aria-live="polite"><span aria-hidden="true">0{index + 1}</span><div><strong>{selected.label}</strong><p>{selected.detail}</p></div></div>
    <ControlBank label="Deck directory">
      {(Object.keys(decks) as DeckPlan[]).map(id => <SystemTile key={id} active={deck === id}
        code={"Deck " + decks[id].number} label={decks[id].label}
        tone={id === "bridge" ? "amber" : id === "science" ? "cyan" : "violet"}
        onSelect={() => { setDeck(id); setIndex(0); }} />)}
    </ControlBank>
    {deck !== "bridge" && <LcarsButton className="atlas-station" variant="outline" onClick={() => onStation(deck === "science" ? "astrometrics" : "engineering")}>Open {current.label} station</LcarsButton>}
  </div>;
}


export function DeckLocator({ deck }: { deck: DeckPlan }) {
  const current = decks[deck];
  const paint = useMemo(() => drawDeckLocator(deck === "bridge" ? 1 : deck === "science" ? 4 : 12), [deck]);
  return <div className="deck-locator">
    <Instrument label={"Starboard elevation, Deck " + current.number + " highlighted"} draw={paint} />
    <div><b>{current.number}</b><span>{current.label}<small>Starboard section</small></span></div>
  </div>;
}
