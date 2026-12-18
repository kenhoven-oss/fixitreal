import type { SafetyId, SourceId } from "./types.ts";

/**
 * Safety blocks that causes reference by id. Wording follows the sources;
 * nothing here is softened for convenience. The rules the tests enforce:
 *   - never tell a visitor to clear an auger or chute by hand, even with the
 *     machine off;
 *   - never bypass a safety switch or interlock;
 *   - never use an ordinary bolt in place of a shear pin;
 *   - never run a gas engine in a garage or other enclosed space.
 */
export type SafetyBlock = {
  id: SafetyId;
  title: string;
  lines: string[];
  sources: SourceId[];
};

export const SAFETY: Record<SafetyId, SafetyBlock> = {
  "service-gas": {
    id: "service-gas",
    title: "Before you touch it: power it down",
    lines: [
      "Stop the engine, take out the key, and wait for every moving part to stop.",
      "Then pull the spark plug wire (the cap) off the spark plug so the engine cannot start while your hands are near it.",
    ],
    sources: ["ariens-shear-pins", "cr-2013"],
  },
  "service-battery": {
    id: "service-battery",
    title: "Before you touch it: remove the battery",
    lines: [
      "Release the controls, take out the safety key if there is one, and remove the battery pack or packs.",
      "Wait for the auger to stop before you go near the auger area.",
    ],
    sources: ["ego-snt2400-manual"],
  },
  "service-corded": {
    id: "service-corded",
    title: "Before you touch it: unplug it",
    lines: [
      "Release the controls and unplug the cord from the outlet or extension cord.",
      "Wait for the auger to stop before you go near the auger area.",
    ],
    sources: ["cpsc-alert", "cr-2013"],
  },
  clog: {
    id: "clog",
    title: "Clearing a clog: never use your hands or feet",
    lines: [
      "Never put a hand or foot into the auger or the chute. The U.S. Consumer Product Safety Commission says most snow thrower injuries happen when people try to clear the chute or auger by hand, and that they include finger amputations.",
      "Power the machine down first, wait for everything to stop, then use the clean-out tool that came with it or a long stick. A stopped auger can still be under belt tension, so even with the engine or motor off and with gloves on, hands and feet stay out.",
    ],
    sources: ["cpsc-alert", "cpsc-2023", "cr-2013"],
  },
  fuel: {
    id: "fuel",
    title: "Fuel safety",
    lines: [
      "Fuel outdoors with the engine off and cool. Open the cap slowly, fill only to the lower part of the neck, and wipe up spills before you start.",
      "Move the machine at least 10 feet away from where you fuelled it before starting the engine.",
    ],
    sources: ["husqvarna-wont-start"],
  },
  co: {
    id: "co",
    title: "Never run a gas engine in the garage",
    lines: [
      "Run a gas engine only outdoors. The exhaust contains carbon monoxide, and the U.S. Consumer Product Safety Commission has linked carbon monoxide poisoning to leaving a snow thrower engine running in an enclosed area.",
      "Roll the machine outside before you start it, and keep it running only outdoors.",
    ],
    sources: ["cpsc-alert"],
  },
  "shear-pin-parts": {
    id: "shear-pin-parts",
    title: "Shear pins: manufacturer part only",
    lines: [
      "Use only the shear pin made for your machine. Never substitute an ordinary bolt. A shear pin is built to break at a set load so the gearbox survives a jam, and a stronger pin or a hardware-store bolt moves the damage into the gearbox.",
    ],
    sources: ["cubcadet-shear-pins", "ariens-shear-pins"],
  },
  lithium: {
    id: "lithium",
    title: "If a battery or charger looks damaged",
    lines: [
      "Do not use or charge a battery, charger, compartment or cord that looks damaged, and stop and contact the manufacturer's customer care.",
      "This is our advice, not a manufacturer's statement. EGO's SNT2400E manual (European edition) says to use only the battery packs and chargers it lists and to have damaged parts repaired.",
    ],
    sources: ["ego-snt2400-manual"],
  },
  cord: {
    id: "cord",
    title: "Cords",
    lines: [
      "Use only the outdoor extension cord type and length your manual lists. Do not use a damaged, frayed or undersized cord.",
      "Toro's 38606 manual says to replace a worn or damaged power cord, and the U.S. Consumer Product Safety Commission says to be aware of where the power cord is at all times.",
    ],
    sources: ["toro-manual-38606", "cpsc-alert"],
  },
};
