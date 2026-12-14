/**
 * Types for the snow blower troubleshooting engine.
 *
 * The engine is deterministic: given a machine type, a symptom and the
 * visitor's answers, it returns an ordered list of causes. There are no
 * probabilities anywhere. Order means "cheapest and safest to check first,
 * moved up when the visitor's observations point at it", and the interface
 * says so.
 *
 * Files in this folder import each other with explicit `.ts` extensions
 * so the unit tests can run them directly under Node's type stripping.
 */

export type Power = "gas" | "battery" | "corded";
export type Stage = "single" | "two" | "three";

export type MachineType =
  | "gas-single"
  | "gas-two"
  | "gas-three"
  | "battery-single"
  | "battery-two"
  | "corded";

export type MachineInfo = {
  id: MachineType;
  label: string;
  power: Power;
  stage: Stage;
  /** One line that helps a visitor recognise the type. */
  recognise: string;
};

export type SourceId =
  | "cpsc-alert"
  | "cpsc-2023"
  | "cpsc-archive-co"
  | "cr-2013"
  | "husqvarna-wont-start"
  | "husqvarna-shear-pins"
  | "toro-manual-38600"
  | "toro-manual-38606"
  | "ego-snt2400-manual"
  | "snowjoe-support"
  | "ariens-shear-pins"
  | "cubcadet-shear-pins"
  | "fix-one-auger"
  | "fix-auger-no-turn"
  | "sears-shear-pin"
  | "farmfleet-wont-start";

export type Source = { id: SourceId; label: string; url: string };

export type SafetyId =
  | "service-gas"
  | "service-battery"
  | "service-corded"
  | "clog"
  | "fuel"
  | "co"
  | "shear-pin-parts"
  | "lithium"
  | "cord";

export type Difficulty = "easy" | "moderate" | "hard";
export type Who = "diy" | "diy-with-care" | "pro";

/** One inspection step. When `power` is set the step is shown only for those powers. */
export type Step = { text: string; power?: Power[] };

export type Cause = {
  id: string;
  title: string;
  /** Why this cause fits the symptom. Plain language, no probabilities. */
  why: string;
  /** Ordered inspection steps. Each is one action. */
  steps: Step[];
  tools: string[];
  difficulty: Difficulty;
  /** Human-readable time estimate, e.g. "5 to 10 minutes". */
  minutes: string;
  who: Who;
  safety: SafetyId[];
  /** How the visitor confirms the fix worked. */
  verify: string;
  /** What to do next if the fix did not work. */
  ifNotFixed: string;
  sources: SourceId[];
  /** Powers this cause applies to. */
  power: Power[];
  /** Stages it applies to. Omit for all stages. */
  stage?: Stage[];
};

export type Option = {
  id: string;
  label: string;
  /** Show this option only for these stages. Omit for all. */
  stages?: Stage[];
};

export type Question = {
  id: string;
  prompt: string;
  help?: string;
  options: Option[];
};

export type CauseRef = {
  causeId: string;
  /** Lower comes first. Editorial: cheapest and safest to check first. */
  baseRank: number;
  /**
   * Question id mapped to the option ids that keep this cause in play.
   * A cause is dropped only when the visitor chose an option NOT listed,
   * and never when they answered "unsure".
   */
  requires?: Record<string, string[]>;
  /** Question id mapped to option ids that move this cause up. */
  prefers?: Record<string, string[]>;
};

export type Symptom = {
  id: string;
  label: string;
  /** Short line shown under the label. */
  hint: string;
  power: Power[];
  questions: Question[];
  causes: CauseRef[];
  /** Symptom to switch to when an answer shows the problem is a different one. */
  redirects?: Array<{ question: string; option: string; to: string; message: string }>;
};

export type Answers = Record<string, string>;

export type RankedCause = {
  cause: Cause;
  /** 1-based position. */
  position: number;
  /** True when one of the visitor's answers moved this cause up. */
  matchedObservation: boolean;
};

export type Brand = {
  id: string;
  label: string;
  /** Machine types this brand is confirmed to sell. Empty means unknown. */
  machines: MachineType[];
  /** Official page for finding support or manuals. Omitted when no official page was confirmed. */
  supportUrl?: string;
  /** True only when the URL was loaded and confirmed to be a manuals page. */
  manualUrlVerified: boolean;
  /** Short brand notes that matter for specific causes. Each cites a source. */
  notes?: Array<{ symptom?: string; text: string; source: SourceId }>;
};
