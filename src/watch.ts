import type { ConsoleEvent } from "./components/lcars-classic";

export const initialEvents: ConsoleEvent[] = [
  { id: "msd", time: "14:42:08", title: "Shipwide diagnostics complete", source: "MAIN COMPUTER", level: "success" },
  { id: "eps", time: "14:38:22", title: "EPS load balanced across primary relays", source: "ENGINEERING", level: "info" },
  { id: "link", time: "14:31:56", title: "Delos IV telemetry acquired", source: "ASTROMETRICS", level: "signal" },
];

export type WatchAction = "auxiliary" | "course" | "drill";
export const initialWatch = { auxiliary: false, course: false, drill: false, events: initialEvents, sequence: 0 };
const messages = {
  auxiliary: ["Primary feed restored", "Auxiliary power diverted to warp core"],
  course: ["Transfer course released", "Delos IV transfer course locked"],
  drill: ["Condition red drill ended", "Condition red drill initiated"],
};
const sources = { auxiliary: "ENGINEERING", course: "ASTROMETRICS", drill: "BRIDGE" };

export function updateWatch(state: typeof initialWatch, action: WatchAction) {
  const active = !state[action];
  const sequence = state.sequence + 1;
  const seconds = 14 * 3600 + 42 * 60 + 8 + sequence;
  const time = new Date(seconds * 1000).toISOString().slice(11, 19);
  const event: ConsoleEvent = {
    id: String(sequence), time, title: messages[action][Number(active)], source: sources[action],
    level: action === "drill" && active ? "warning" : "info",
  };
  return { ...state, [action]: active, sequence, events: [event, ...state.events].slice(0, 20) };
}
