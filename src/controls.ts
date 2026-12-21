// What the knob changes: the display mode and the units. Knob choices last until the app quits; every launch
// starts from the bar's settings. Apps can't write their settings, and a setting saved again with the same
// value can't be told from one left alone, so a remembered choice could hide the settings for good.

import type { Config } from "./config";

export type View = Config["displayMode"];

/** The views in knob order, with the names shown while switching. */
export const VIEWS: { view: View; label: string }[] = [
  { view: "delta", label: "Number + delta" },
  { view: "number", label: "Number only" },
  { view: "arrow", label: "Arrow only" },
  { view: "iob", label: "Number + IOB" },
  { view: "iob_cob", label: "COB + IOB" },
];

/** The views the knob cycles through: the IOB views need Nightscout. */
export function availableViews(cfg: Config): View[] {
  return VIEWS.map((v) => v.view).filter((v) => cfg.nsUrl || (v !== "iob" && v !== "iob_cob"));
}

export function viewLabel(view: View): string {
  return VIEWS.find((v) => v.view === view)?.label ?? view;
}

/** Knob choices saved by versions before 1.8.1, which could hide a setting saved with the same value: cleared once. */
const SAVED_KEYS = ["knob.view", "knob.units", "knob2.view", "knob2.units"];

/** Removes knob choices older versions saved. Only writes when one is there: each write rewrites flash. */
export function clearSavedKnob(): void {
  try {
    for (const key of SAVED_KEYS) if (localStorage.getItem(key) !== null) localStorage.removeItem(key);
  } catch {
    // Nothing to clean up.
  }
}
