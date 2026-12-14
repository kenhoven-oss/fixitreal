import type { Brand, MachineInfo, MachineType, Source, SourceId } from "./types.ts";

/**
 * Machine types and the brand compatibility matrix.
 *
 * RULE: a brand is listed for a machine type only when the manufacturer's
 * own product pages, or a major retailer's listing of that manufacturer's
 * product, showed that combination. Where a pairing could not be confirmed
 * it is left out. Every brand picker also offers "Other / not listed", so an
 * omission never blocks a visitor, it only keeps us from claiming a
 * combination exists when we could not see one.
 *
 * Checked 2026-12-14 against: EGO (egopowerplus.com, Lowe's), Toro
 * (toro.com), Cub Cadet (cubcadet.com), Honda (powerequipment.honda.com),
 * Ariens (ariens.com, Consumer Reports test listing), Snow Joe (Lowe's,
 * Tractor Supply, Best Buy), Troy-Bilt (troybilt.com), Craftsman
 * (craftsman.com, Lowe's), Husqvarna (husqvarna.com), Greenworks (Lowe's,
 * Best Buy), PowerSmart (Lowe's), Ryobi (press coverage), Yard Machines
 * (Rona listing).
 */

export const MACHINES: MachineInfo[] = [
  {
    id: "gas-single",
    label: "Gas, single-stage",
    power: "gas",
    stage: "single",
    recognise:
      "Small gas engine. One rubber-edged auger scoops the snow and throws it out the chute. The auger touches the ground. Usually pushed, with wheels that are not driven (some are auger-assisted).",
  },
  {
    id: "gas-two",
    label: "Gas, two-stage",
    power: "gas",
    stage: "two",
    recognise:
      "Gas engine. Steel augers gather the snow and a separate fan (the impeller) throws it. Driven wheels or tracks. The auger sits just above the ground.",
  },
  {
    id: "gas-three",
    label: "Gas, three-stage",
    power: "gas",
    stage: "three",
    recognise:
      "Gas engine and a two-stage layout with an extra accelerator between the augers and the fan. Usually the largest, with driven wheels or tracks.",
  },
  {
    id: "battery-single",
    label: "Battery, single-stage",
    power: "battery",
    stage: "single",
    recognise: "Cordless. One or two battery packs. A rubber-edged auger scoops and throws the snow.",
  },
  {
    id: "battery-two",
    label: "Battery, two-stage",
    power: "battery",
    stage: "two",
    recognise: "Cordless, with two battery packs. Steel augers plus an impeller, and usually driven wheels.",
  },
  {
    id: "corded",
    label: "Corded electric",
    power: "corded",
    stage: "single",
    recognise: "Plugs into an outdoor outlet with an extension cord. Light, with a rubber-edged auger.",
  },
];

export function getMachine(id: MachineType): MachineInfo {
  const m = MACHINES.find((x) => x.id === id);
  if (!m) throw new Error(`Unknown machine type: ${id}`);
  return m;
}

export function isMachineType(value: string): value is MachineType {
  return MACHINES.some((m) => m.id === value);
}

/** Sources registry. Every URL here was loaded or returned by a search on 2026-12-14. */
export const SOURCES: Source[] = [
  {
    id: "cpsc-alert",
    label: "U.S. CPSC: Snow Thrower Safety Alert",
    url: "https://www.cpsc.gov/s3fs-public/5117_Snowthower_Safety_Alert.pdf",
  },
  {
    id: "cpsc-2023",
    label: "U.S. CPSC: Cozy Up to Winter with These CPSC Safety Tips",
    url: "https://www.cpsc.gov/Newsroom/News-Releases/2023/Cozy-Up-to-Winter-with-These-CPSC-Safety-Tips-for-Outdoor-Activities",
  },
  {
    id: "cpsc-archive-co",
    label: "U.S. CPSC: Snow Thrower Safety Alert (archived copy, carbon monoxide note)",
    url: "https://webarchive.library.unt.edu/eot2008/20090826230313/http://www.cpsc.gov/cpscpub/pubs/5117.html",
  },
  {
    id: "cr-2013",
    label: "Consumer Reports: Common-sense tips for safer snow blowing",
    url: "https://www.consumerreports.org/cro/news/2013/12/common-sense-tips-for-safer-snow-blowing/index.htm",
  },
  {
    id: "husqvarna-wont-start",
    label: "Husqvarna: Snow blower won't start? Step-by-step troubleshooting guide",
    url: "https://www.husqvarna.com/us/support/articles/snow-blower-won-t-start-step-by-step-troubleshooting-guide-ka-70359/",
  },
  {
    id: "husqvarna-shear-pins",
    label: "Husqvarna: How to replace auger shear pins on a snow blower",
    url: "https://www.husqvarna.com/us/support/how-to-replace-auger-shear-pins-on-a-snow-blower-ka-70376/",
  },
  {
    id: "toro-manual-38600",
    label: "Toro operator's manual (model 38600), troubleshooting page",
    url: "https://www.manualslib.com/manual/2394580/Toro-38600.html?page=18",
  },
  {
    id: "toro-manual-38606",
    label: "Toro operator's manual (model 38606), troubleshooting page",
    url: "https://www.manualslib.com/manual/1155919/Toro-38606.html?page=24",
  },
  {
    id: "ego-snt2400-manual",
    label: "EGO POWER+ SNT2400 operator's manual, troubleshooting page",
    url: "https://manualslib.mx/manual/419247/Ego-Powerplus-Snt2400.html?page=34",
  },
  {
    id: "snowjoe-support",
    label: "Snow Joe support: Snow Blower Troubleshooting",
    url: "https://support.shopjoe.com/hc/en-us/articles/50125346748692-Snow-Blower-Troubleshooting",
  },
  {
    id: "ariens-shear-pins",
    label: "Ariens: What are shear pins and why do I need them?",
    url: "https://www.ariens.com/en-us/company/blog/277/what-are-shear-pins-and-why-do-i-need-them",
  },
  {
    id: "cubcadet-shear-pins",
    label: "Cub Cadet: Shear Pins FAQ",
    url: "https://www.cubcadet.com/en_US/popular-faqs/shear-pins-faq.html",
  },
  {
    id: "fix-one-auger",
    label: "Fix.com: Snow blower when only one auger turns",
    url: "https://fix.com/repair/lawn-and-garden/snow-blower/only-one-auger-turns",
  },
  {
    id: "fix-auger-no-turn",
    label: "Fix.com: Snow blower when the auger does not turn",
    url: "https://fix.com/repair/lawn-and-garden/snow-blower/impeller-turns-but-auger-does-not",
  },
  {
    id: "sears-shear-pin",
    label: "Sears PartsDirect: How to replace a snowblower shear pin",
    url: "https://www.searspartsdirect.com/diy/repair-guide/how-to-replace-a-snowblower-shear-pin",
  },
  {
    id: "farmfleet-wont-start",
    label: "Blain's Farm & Fleet: Why your snow blower won't start",
    url: "https://www.farmandfleet.com/blog/?p=18025",
  },
];

export function getSource(id: SourceId): Source {
  const s = SOURCES.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown source: ${id}`);
  return s;
}

/**
 * Brands. `manualUrlVerified` is true only for Honda, whose owner's manual
 * page was loaded and confirmed. Other manufacturers' manual pages refused
 * automated requests on 2026-12-14, so for them `supportUrl` is the brand's
 * own site and the interface says "search for your model there".
 */
export const BRANDS: Brand[] = [
  {
    id: "ariens",
    label: "Ariens",
    machines: ["gas-single", "gas-two", "battery-single"],
    supportUrl: "https://www.ariens.com/en-us/power-equipment/snow-products",
    manualUrlVerified: false,
    notes: [
      {
        symptom: "auger-not-turning",
        text: "Ariens says every two-stage snow blower has at least one shear pin on each side of the auger gear case, and that you should use the right size pin for your machine.",
        source: "ariens-shear-pins",
      },
    ],
  },
  {
    id: "cub-cadet",
    label: "Cub Cadet",
    machines: ["gas-single", "gas-two", "gas-three"],
    supportUrl: "https://www.cubcadet.com/en_US/snow-blowers-1",
    manualUrlVerified: false,
    notes: [
      {
        symptom: "auger-not-turning",
        text: "Cub Cadet two-stage and three-stage machines have four to six shear pins depending on width, one fastening each auger flight to the shaft. Cub Cadet says to use original equipment pins and never a standard bolt.",
        source: "cubcadet-shear-pins",
      },
    ],
  },
  {
    id: "craftsman",
    label: "Craftsman",
    machines: ["gas-single", "gas-two", "gas-three"],
    supportUrl: "https://craftsman.com/collections/snow-blowers",
    manualUrlVerified: false,
  },
  {
    id: "ego",
    label: "EGO",
    machines: ["battery-single", "battery-two"],
    supportUrl: "https://egopowerplus.com/snow",
    manualUrlVerified: false,
    notes: [
      {
        symptom: "wont-turn-on-battery",
        text: "EGO's manual says that on the SNT2400 the auger-switch trigger must be pressed while the battery LED is blinking green, and an orange or red LED means the battery is overheated.",
        source: "ego-snt2400-manual",
      },
    ],
  },
  {
    id: "greenworks",
    label: "Greenworks",
    machines: ["battery-single", "battery-two", "corded"],
    supportUrl: "https://www.greenworkstools.com/",
    manualUrlVerified: false,
  },
  {
    id: "honda",
    label: "Honda",
    machines: ["gas-two"],
    supportUrl: "https://powerequipment.honda.com/support/owners-manuals",
    manualUrlVerified: true,
  },
  {
    id: "husqvarna",
    label: "Husqvarna",
    machines: ["gas-two"],
    supportUrl: "https://www.husqvarna.com/us/support/",
    manualUrlVerified: false,
    notes: [
      {
        symptom: "wont-start-gas",
        text: "Husqvarna's fuel requirement: fresh, clean, unleaded fuel rated at least 87 octane with no more than 10% ethanol (E10). It says E85, E30 and E20 are not compatible with its engines.",
        source: "husqvarna-wont-start",
      },
    ],
  },
  {
    id: "powersmart",
    label: "PowerSmart",
    machines: ["gas-two", "battery-single", "battery-two", "corded"],
    manualUrlVerified: false,
  },
  {
    id: "ryobi",
    label: "Ryobi",
    machines: ["battery-single"],
    manualUrlVerified: false,
  },
  {
    id: "snow-joe",
    label: "Snow Joe",
    machines: ["battery-single", "corded"],
    supportUrl: "https://support.shopjoe.com/",
    manualUrlVerified: false,
    notes: [
      {
        symptom: "wont-turn-on-battery",
        text: "Snow Joe's start sequence for its cordless and corded models: hold the safety button, pull the ON/OFF trigger or squeeze the switch bar, release the safety button once the machine is running, and keep the trigger or lever held.",
        source: "snowjoe-support",
      },
    ],
  },
  {
    id: "toro",
    label: "Toro",
    machines: ["gas-single", "gas-two", "battery-single", "battery-two"],
    supportUrl: "https://www.toro.com/en/snowblowers",
    manualUrlVerified: false,
    notes: [
      {
        symptom: "wont-start-gas",
        text: "Toro's manuals call for fresh fuel, no more than 30 days old, and list a blocked fuel-cap vent among the causes of hard starting.",
        source: "toro-manual-38600",
      },
    ],
  },
  {
    id: "troy-bilt",
    label: "Troy-Bilt",
    machines: ["gas-single", "gas-two", "gas-three"],
    supportUrl: "https://www.troybilt.com/en_US/operatorsmanuals",
    manualUrlVerified: false,
  },
  {
    id: "yard-machines",
    label: "Yard Machines",
    machines: ["gas-two"],
    manualUrlVerified: false,
  },
];

export function brandsFor(machine: MachineType): Brand[] {
  return BRANDS.filter((b) => b.machines.includes(machine));
}

export function getBrand(id: string): Brand | undefined {
  return BRANDS.find((b) => b.id === id);
}
