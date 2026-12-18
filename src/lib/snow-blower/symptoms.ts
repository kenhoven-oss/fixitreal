import type { Option, Symptom } from "./types.ts";

/**
 * Symptoms, their observation questions and the causes each one draws on.
 *
 * Every question ends with a "Not sure" option, and "Not sure" never removes
 * a cause. `baseRank` is editorial: cheapest and safest to check first.
 * `prefers` moves a cause up when an answer points at it. Nothing here is a
 * probability or a measured frequency.
 */

export const UNSURE = "unsure";
const unsure: Option = { id: UNSURE, label: "Not sure" };

export const SYMPTOMS: Symptom[] = [
  {
    id: "wont-start-gas",
    label: "It won't start",
    hint: "The engine does not run, or the electric starter does nothing.",
    power: ["gas"],
    questions: [
      {
        id: "q-sound",
        prompt: "What happens when you try to start it?",
        options: [
          { id: "no-crank", label: "Nothing. The engine does not turn over, or the electric starter does nothing." },
          { id: "cranks", label: "It turns over, or the cord pulls normally, but it never fires." },
          { id: "fires-dies", label: "It fires or runs for a moment, then dies." },
          unsure,
        ],
      },
      {
        id: "q-fuel",
        prompt: "What fuel is in the tank?",
        options: [
          { id: "fresh", label: "Fuel I bought this season, about a month old or less." },
          { id: "old", label: "Fuel left over from last winter, or I don't know how old it is." },
          unsure,
        ],
      },
      {
        id: "q-flood",
        prompt: "Did you prime or choke it many times, or does the spark plug smell strongly of fuel?",
        options: [
          { id: "yes", label: "Yes, I primed or choked several times." },
          { id: "no", label: "No." },
          unsure,
        ],
      },
      {
        id: "q-start",
        prompt: "How do you start it?",
        options: [
          { id: "pull", label: "Pull cord only." },
          { id: "electric", label: "It also has an electric start (a button, with a cord to a wall outlet)." },
          unsure,
        ],
      },
    ],
    redirects: [
      {
        question: "q-sound",
        option: "fires-dies",
        to: "runs-rough-gas",
        message: "An engine that fires and then dies is covered under 'runs rough, surges or dies'. We moved you there.",
      },
    ],
    causes: [
      { causeId: "start-controls", baseRank: 1, prefers: { "q-sound": ["no-crank"] } },
      { causeId: "stale-fuel", baseRank: 2, prefers: { "q-fuel": ["old"] } },
      {
        causeId: "electric-start",
        baseRank: 3,
        requires: { "q-start": ["electric"] },
        prefers: { "q-sound": ["no-crank"] },
      },
      { causeId: "flooded", baseRank: 4, prefers: { "q-flood": ["yes"] } },
      { causeId: "spark-plug", baseRank: 5, prefers: { "q-sound": ["cranks"] } },
      { causeId: "fuel-cap-vent", baseRank: 6 },
      { causeId: "carb-deposits", baseRank: 7, prefers: { "q-fuel": ["old"], "q-sound": ["cranks"] } },
      { causeId: "see-dealer-gas", baseRank: 9 },
    ],
  },
  {
    id: "runs-rough-gas",
    label: "It runs rough, surges or dies",
    hint: "It starts but sputters, hunts up and down, or stalls.",
    power: ["gas"],
    questions: [
      {
        id: "q-when",
        prompt: "How does it run?",
        options: [
          { id: "dies-fast", label: "It starts, then dies within seconds." },
          { id: "dies-load", label: "It runs until I start moving snow, then stalls." },
          { id: "surges", label: "The engine speed rises and falls (surging), or it sputters." },
          unsure,
        ],
      },
      {
        id: "q-fuel",
        prompt: "What fuel is in the tank?",
        options: [
          { id: "fresh", label: "Fuel I bought this season, about a month old or less." },
          { id: "old", label: "Fuel left over from last winter, or I don't know how old it is." },
          unsure,
        ],
      },
      {
        id: "q-choke",
        prompt: "Once it warmed up, did you move the choke to OFF?",
        options: [
          { id: "off", label: "Yes, the choke is off." },
          { id: "on", label: "No, or I'm not sure it is off." },
          unsure,
        ],
      },
    ],
    causes: [
      { causeId: "choke-position", baseRank: 1, prefers: { "q-choke": ["on"] } },
      { causeId: "stale-fuel", baseRank: 2, prefers: { "q-fuel": ["old"] } },
      { causeId: "fuel-valve-partial", baseRank: 3, prefers: { "q-when": ["dies-fast", "dies-load"] } },
      { causeId: "plug-wire-loose", baseRank: 4, prefers: { "q-when": ["surges"] } },
      { causeId: "fuel-cap-vent", baseRank: 5, prefers: { "q-when": ["dies-fast"] } },
      { causeId: "carb-deposits", baseRank: 6, prefers: { "q-when": ["surges"], "q-fuel": ["old"] } },
      { causeId: "see-dealer-gas", baseRank: 8 },
    ],
  },
  {
    id: "wont-turn-on-battery",
    label: "It won't turn on",
    hint: "Nothing happens, or the lights come on but the auger does not run.",
    power: ["battery"],
    questions: [
      {
        id: "q-lights",
        prompt: "What do the battery and machine lights show?",
        options: [
          { id: "none", label: "No lights at all." },
          { id: "green", label: "A green light, solid or blinking, but nothing runs." },
          { id: "red-orange", label: "A red or orange light, or a fault light." },
          unsure,
        ],
      },
      {
        id: "q-temp",
        prompt: "Where have the batteries been?",
        options: [
          { id: "cold", label: "Outside or in a cold garage." },
          { id: "warm", label: "Indoors, at room temperature." },
          { id: "hot", label: "I just used it hard and the battery feels hot." },
          unsure,
        ],
      },
    ],
    causes: [
      { causeId: "battery-seat-charge", baseRank: 1, prefers: { "q-lights": ["none"] } },
      { causeId: "start-sequence", baseRank: 2, prefers: { "q-lights": ["green"] } },
      {
        causeId: "battery-temperature",
        baseRank: 3,
        prefers: { "q-lights": ["red-orange"], "q-temp": ["cold", "hot"] },
      },
      { causeId: "frozen-auger", baseRank: 4, prefers: { "q-temp": ["cold"] } },
      { causeId: "damage-stop", baseRank: 6 },
    ],
  },
  {
    id: "shuts-off-battery",
    label: "It shuts off or the battery doesn't last",
    hint: "It cuts out mid-pass, or run time is much shorter than it used to be.",
    power: ["battery"],
    questions: [
      {
        id: "q-when",
        prompt: "When does it stop?",
        options: [
          { id: "overload", label: "When I push into deep or heavy snow." },
          { id: "soon", label: "Soon after starting, even in light snow." },
          { id: "cold-day", label: "Mostly on very cold days." },
          { id: "old", label: "It used to run much longer than it does now." },
          unsure,
        ],
      },
    ],
    causes: [
      { causeId: "battery-overload", baseRank: 1, prefers: { "q-when": ["overload"] } },
      { causeId: "clog", baseRank: 2, prefers: { "q-when": ["overload"] } },
      { causeId: "battery-temperature", baseRank: 3, prefers: { "q-when": ["cold-day"] } },
      { causeId: "battery-seat-charge", baseRank: 4, prefers: { "q-when": ["soon"] } },
      { causeId: "battery-age", baseRank: 5, prefers: { "q-when": ["old"] } },
    ],
  },
  {
    id: "not-charging-battery",
    label: "The battery won't charge",
    hint: "The charger shows nothing, shows 'ready', or the battery never fills.",
    power: ["battery"],
    questions: [
      {
        id: "q-charger",
        prompt: "What does the charger show with the battery in it?",
        options: [
          { id: "no-lights", label: "No lights at all." },
          { id: "ready", label: "It shows 'ready' or green, but the battery is not full." },
          { id: "short", label: "It charges, but the battery is empty again quickly." },
          unsure,
        ],
      },
    ],
    causes: [
      { causeId: "charger-outlet", baseRank: 1, prefers: { "q-charger": ["no-lights"] } },
      { causeId: "charge-temperature", baseRank: 2, prefers: { "q-charger": ["ready"] } },
      { causeId: "battery-age", baseRank: 3, prefers: { "q-charger": ["short"] } },
      { causeId: "damage-stop", baseRank: 4 },
    ],
  },
  {
    id: "wont-turn-on-corded",
    label: "It won't turn on",
    hint: "Nothing happens, it hums, or it trips the breaker.",
    power: ["corded"],
    questions: [
      {
        id: "q-power",
        prompt: "What happens when you try to start it?",
        options: [
          { id: "nothing", label: "Nothing. No sound at all." },
          { id: "hum", label: "It hums, or the motor tries but the auger does not turn." },
          { id: "trips", label: "It trips the breaker or the GFCI outlet." },
          unsure,
        ],
      },
    ],
    causes: [
      { causeId: "corded-power", baseRank: 1, prefers: { "q-power": ["nothing"] } },
      { causeId: "start-sequence", baseRank: 2, prefers: { "q-power": ["nothing"] } },
      { causeId: "gfci-breaker", baseRank: 3, prefers: { "q-power": ["trips"] } },
      { causeId: "clog", baseRank: 4, prefers: { "q-power": ["hum"] } },
      { causeId: "drive-belt", baseRank: 5, prefers: { "q-power": ["hum"] } },
      { causeId: "damage-stop", baseRank: 6 },
    ],
  },
  {
    id: "shuts-off-corded",
    label: "It shuts off while I'm using it",
    hint: "The power cuts out in the middle of a pass.",
    power: ["corded"],
    questions: [
      {
        id: "q-when",
        prompt: "When does it cut out?",
        options: [
          { id: "overload", label: "When I push into deep or heavy snow." },
          { id: "random", label: "At random, even in light snow." },
          { id: "trips", label: "The breaker or GFCI trips." },
          unsure,
        ],
      },
    ],
    causes: [
      { causeId: "gfci-breaker", baseRank: 1, prefers: { "q-when": ["trips"] } },
      { causeId: "cord-gauge", baseRank: 2, prefers: { "q-when": ["random"] } },
      { causeId: "clog", baseRank: 3, prefers: { "q-when": ["overload"] } },
      { causeId: "damage-stop", baseRank: 4 },
    ],
  },
  {
    id: "not-throwing",
    label: "It runs but throws little or no snow",
    hint: "The engine or motor runs, but snow barely leaves the chute.",
    power: ["gas", "battery", "corded"],
    questions: [
      {
        id: "q-feel",
        prompt: "What do you see?",
        options: [
          { id: "nothing", label: "The motor runs and the augers turn, but little or nothing comes out." },
          { id: "weak", label: "It throws snow, but not far." },
          { id: "chute", label: "The chute will not turn or aim." },
          { id: "one-auger", label: "Only one auger turns.", stages: ["two", "three"] },
          { id: "no-turn", label: "The augers do not turn at all." },
          unsure,
        ],
      },
      {
        id: "q-snow",
        prompt: "What kind of snow?",
        options: [
          { id: "wet", label: "Wet, heavy or slushy." },
          { id: "packed", label: "Packed or icy, such as a plow berm." },
          { id: "light", label: "Light and dry." },
          unsure,
        ],
      },
    ],
    redirects: [
      {
        question: "q-feel",
        option: "one-auger",
        to: "auger-not-turning",
        message: "One auger turning points at the auger drive. We moved you to 'an auger is not turning'.",
      },
      {
        question: "q-feel",
        option: "no-turn",
        to: "auger-not-turning",
        message: "Augers that do not turn are covered under 'an auger is not turning'. We moved you there.",
      },
    ],
    causes: [
      { causeId: "clog", baseRank: 1, prefers: { "q-feel": ["nothing"], "q-snow": ["wet", "packed"] } },
      { causeId: "technique-wet-snow", baseRank: 2, prefers: { "q-feel": ["weak"], "q-snow": ["wet"] } },
      { causeId: "shear-pin", baseRank: 3 },
      { causeId: "worn-paddles", baseRank: 4, prefers: { "q-feel": ["weak"] } },
      { causeId: "chute-stuck", baseRank: 5, prefers: { "q-feel": ["chute"] } },
      { causeId: "drive-belt", baseRank: 6 },
      { causeId: "gearbox", baseRank: 7 },
    ],
  },
  {
    id: "auger-not-turning",
    label: "An auger is not turning",
    hint: "The engine or motor runs, but the auger does not turn, or only one does.",
    power: ["gas", "battery", "corded"],
    questions: [
      {
        id: "q-which",
        prompt: "What does it do?",
        options: [
          { id: "none", label: "No auger turns." },
          { id: "one", label: "Only one auger turns.", stages: ["two", "three"] },
          { id: "bang", label: "It made a bang or grinding noise, then stopped." },
          { id: "impeller", label: "The impeller (fan) spins, but the augers do not.", stages: ["two", "three"] },
          unsure,
        ],
      },
    ],
    causes: [
      { causeId: "clog", baseRank: 1, prefers: { "q-which": ["none", "bang", "impeller"] } },
      { causeId: "frozen-auger", baseRank: 2, prefers: { "q-which": ["none"] } },
      { causeId: "shear-pin", baseRank: 3, prefers: { "q-which": ["one", "bang", "impeller"] } },
      { causeId: "drive-belt", baseRank: 4, prefers: { "q-which": ["none"] } },
      { causeId: "gearbox", baseRank: 5, prefers: { "q-which": ["impeller"] } },
    ],
  },
];

export function getSymptom(id: string): Symptom | undefined {
  return SYMPTOMS.find((s) => s.id === id);
}
