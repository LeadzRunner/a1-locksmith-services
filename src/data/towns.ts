// Town pages (/service-areas/[town]/). Each page is built around a DIFFERENT
// main angle for that town, with its own section mix, so no two pages are a
// name-swapped template (Google doorway/scaled-content policy).
// Facts: research/town-facts.md (Census ACS 2020-2024, official pages) and the
// neighborhood list verified for the Bethesda client (research copied facts only).
// Never claim a specific job in a town (we don't know where photos were taken).
// Lock tie-ins are common-sense advice, never presented as a legal rule.
import { SRC, type Source } from "./sources";

export type { Source };

export type TownSection =
  | { kind: "text"; heading: string; paragraphs: string[]; sources?: Source[] }
  | { kind: "list"; heading: string; intro?: string; items: string[]; sources?: Source[] }
  | { kind: "steps"; heading: string; intro?: string; steps: { title: string; body: string }[]; sources?: Source[] }
  | { kind: "compare"; heading: string; intro?: string; rows: { label: string; value: string }[]; sources?: Source[] }
  | { kind: "qa"; heading: string; items: { q: string; a: string }[]; sources?: Source[] };

export type Town = {
  slug: string;
  name: string;
  title: string; // <= ~60 chars
  description: string; // <= ~155 chars
  eyebrow: string;
  h1: string;
  intro: string;
  stats: { value: string; label: string }[];
  neighborhoods: string[];
  sections: TownSection[];
  services: string[]; // featured service slugs ("Popular in" box)
  nearby: string[];
};

export const TOWNS: Town[] = [
  {
    slug: "silver-spring",
    name: "Silver Spring",
    title: "Locksmith in Silver Spring, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in Silver Spring, MD: lockouts, rekeying, lock changes and commercial locks in apartments, homes and downtown businesses. Quoted first.",
    eyebrow: "Apartments, older homes, downtown",
    h1: "Locksmith in Silver Spring, MD",
    intro:
      "Most Silver Spring households rent, and most homes are in buildings with two or more units. When a unit changes hands, rekeying at move-in means the old keys stop working. We also handle lockouts and commercial locks downtown.",
    stats: [
      { value: "~62%", label: "of homes are renter-occupied" },
      { value: "65%", label: "of homes are in 2+ unit buildings" },
      { value: "1964", label: "median year homes were built" },
    ],
    neighborhoods: ["Woodside", "Woodside Park", "East Silver Spring", "Long Branch", "Indian Spring", "Franklin Knolls", "Woodmoor", "Forest Glen"],
    sections: [
      {
        kind: "steps",
        heading: "Moving into a Silver Spring apartment or rental",
        intro: "You don't know how many keys to your door are still out there. A short checklist for the first week:",
        steps: [
          { title: "Ask what your lease allows", body: "Many leases say who may change or rekey the locks. Ask the landlord or manager before you change hardware." },
          { title: "Rekey, don't necessarily replace", body: "If the locks work, rekeying makes every old key useless and leaves the hardware on the door." },
          { title: "Get keys for everyone", body: "Copies can be cut on site from our van so each person in the household has one." },
        ],
        sources: [SRC.acs],
      },
      {
        kind: "text",
        heading: "Older houses, older hardware",
        paragraphs: [
          "A quarter of Silver Spring homes were built before 1950. On older doors, a worn frame can keep a lock from latching. We repair or replace the hardware and fix the strike side so the door locks properly.",
        ],
        sources: [SRC.acs],
      },
      {
        kind: "text",
        heading: "Downtown businesses",
        paragraphs: [
          "Downtown Silver Spring is a county Urban District with offices, shops and restaurants around Georgia Avenue and Colesville Road. For storefronts and offices we handle lockouts, rekeying after staff changes, panic bars and master key systems.",
        ],
        sources: [SRC.ssUrbanDistrict],
      },
    ],
    services: ["rekeying", "house-lockout", "commercial-locksmith"],
    nearby: ["wheaton", "college-park", "bethesda"],
  },
  {
    slug: "bethesda",
    name: "Bethesda",
    title: "Locksmith in Bethesda, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in Bethesda, MD: office and storefront locks, high-security cylinders, rekeying and lockouts for homes and businesses. Quoted first.",
    eyebrow: "Offices, condos and homes",
    h1: "Locksmith in Bethesda, MD",
    intro:
      "Downtown Bethesda mixes office buildings, shops and condo towers with older single-family streets. We work on both: commercial doors and key systems downtown, and locks, deadbolts and rekeys in homes.",
    stats: [
      { value: "43%", label: "of homes are in 2+ unit buildings" },
      { value: "~36%", label: "of homes are renter-occupied" },
      { value: "1970", label: "median year homes were built" },
    ],
    neighborhoods: ["Edgemoor", "Battery Park", "Drummond", "Bradley Hills"],
    sections: [
      {
        kind: "list",
        heading: "For offices and shops downtown",
        intro: "Bethesda Row and the Woodmont Triangle are packed with small offices and storefronts. For businesses we handle:",
        items: [
          "Rekeying or swapping cores when an employee leaves with a key",
          "Master key systems so managers carry one key",
          "Storefront door cylinders and exit devices that stop latching",
          "High-security cylinders with restricted keys",
          "Office lockouts",
        ],
      },
      {
        kind: "qa",
        heading: "Questions Bethesda condo owners ask",
        items: [
          { q: "Can I change the lock on my condo door?", a: "Check your condo rules first. Some buildings control the entry door hardware or keep a key for emergencies, so ask management what is allowed before you rekey or replace the lock." },
          { q: "What is a restricted key?", a: "A key from a high-security system that can't be copied at a hardware store. Copies need the owner's authorization, which gives you control over who has one." },
        ],
      },
    ],
    services: ["commercial-locksmith", "high-security-mortise-locks", "rekeying"],
    nearby: ["potomac", "rockville", "silver-spring"],
  },
  {
    slug: "potomac",
    name: "Potomac",
    title: "Locksmith in Potomac, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in Potomac, MD: French door and multipoint locks, high-security locks, deadbolts, safes and rekeying for larger homes. Quoted first.",
    eyebrow: "Larger single-family homes",
    h1: "Locksmith in Potomac, MD",
    intro:
      "Potomac is mostly owner-occupied, detached homes, many built between 1950 and 1979. Larger houses mean more exterior doors, French and patio doors, and often a safe, so key control and good hardware on every door matter.",
    stats: [
      { value: "85%", label: "of homes are owner-occupied" },
      { value: "71%", label: "are detached houses" },
      { value: "57%", label: "built between 1950 and 1979" },
    ],
    neighborhoods: ["Avenel", "Potomac Village"],
    sections: [
      {
        kind: "compare",
        heading: "Doors in a larger home, and what each needs",
        rows: [
          { label: "Front entry", value: "A solid deadbolt into a sound frame; a handleset or mortise lock on custom doors" },
          { label: "French and patio doors", value: "Handlesets, mortise or multipoint locks that engage fully when the handle lifts" },
          { label: "Garage entry door", value: "Often forgotten: worth a deadbolt keyed like the front door" },
          { label: "Safe", value: "Know the combination or keep the key somewhere other than the safe" },
        ],
      },
      {
        kind: "text",
        heading: "One key for the whole house",
        paragraphs: [
          "With several exterior doors, a ring of different keys gets old fast. Rekeying the locks to one key, or adding high-security cylinders with restricted keys, means fewer keys to carry and control over who can copy them.",
        ],
      },
    ],
    services: ["french-door-multipoint-locks", "high-security-mortise-locks", "safe-opening"],
    nearby: ["bethesda", "north-potomac", "rockville"],
  },
  {
    slug: "north-potomac",
    name: "North Potomac",
    title: "Locksmith in North Potomac, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in North Potomac, MD (ZIP 20878): home lockouts, deadbolts, rekeying, car keys and key fobs. Price given before we start.",
    eyebrow: "1980s-90s subdivisions",
    h1: "Locksmith in North Potomac, MD",
    intro:
      "Most North Potomac homes went up in the 1980s and 1990s, and most are owner-occupied. The original builder locks on those doors are now 25 to 45 years old, and households with two or three cars need spare keys and fobs.",
    stats: [
      { value: "83%", label: "of homes are owner-occupied" },
      { value: "67%", label: "built 1980-1999" },
      { value: "22%", label: "are townhouses" },
    ],
    neighborhoods: ["DuFief", "Potomac Crossing", "Stonebridge", "Flints Grove"],
    sections: [
      {
        kind: "list",
        heading: "Signs your original locks need attention",
        items: [
          "The key has to be jiggled or pulled out slightly to turn",
          "The deadbolt drags or won't fully extend",
          "The knob or lever feels loose on the door",
          "You've lost track of who has copies",
        ],
      },
      {
        kind: "text",
        heading: "Car keys and fobs for the household",
        paragraphs: [
          "If one of your cars is down to a single key or fob, a spare is cheaper than replacing the last one after it's lost. Call with the year, make and model and we'll quote a spare key or fob.",
          "North Potomac isn't a mailing city of its own: most homes use ZIP 20878 with a Gaithersburg or Rockville address. We cover all of it.",
        ],
      },
    ],
    services: ["car-key-replacement", "key-fob-programming", "deadbolt-installation"],
    nearby: ["gaithersburg", "potomac", "rockville"],
  },
  {
    slug: "rockville",
    name: "Rockville",
    title: "Locksmith in Rockville, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in Rockville, MD: business locks and panic bars along Rockville Pike, rekeying, lockouts and car keys. Quoted before we start.",
    eyebrow: "County seat, offices and homes",
    h1: "Locksmith in Rockville, MD",
    intro:
      "Rockville is the county seat, with offices, shops and apartment buildings along Rockville Pike and around Town Center, and neighborhoods such as Twinbrook and King Farm. About half of homes are rented.",
    stats: [
      { value: "~47%", label: "of homes are renter-occupied" },
      { value: "45%", label: "of homes are in 2+ unit buildings" },
      { value: "1979", label: "median year homes were built" },
    ],
    neighborhoods: ["King Farm", "Town Center", "West Rockville", "East Rockville", "Fallsgrove", "Hungerford", "Lincoln Park", "New Mark Commons", "Twinbrook", "Woodmont"],
    sections: [
      {
        kind: "list",
        heading: "Commercial doors along Rockville Pike",
        intro: "For offices, medical suites and stores we work on:",
        items: [
          "Panic bars that stick or doors that don't latch",
          "Storefront cylinders that wear out",
          "Keys that walk out the door with former staff",
          "Steel back doors with failing lever locks",
        ],
      },
      {
        kind: "text",
        heading: "Historic districts",
        paragraphs: [
          "Rockville has city historic districts, such as West Montgomery Avenue, where the Historic District Commission reviews exterior changes. If you're replacing hardware on a historic front door, check with the city first; rekeying or repairing the existing lock leaves the door as it is.",
        ],
        sources: [SRC.rockvilleHistoric],
      },
    ],
    services: ["panic-bars-exit-devices", "commercial-locksmith", "rekeying"],
    nearby: ["north-potomac", "gaithersburg", "bethesda"],
  },
  {
    slug: "gaithersburg",
    name: "Gaithersburg",
    title: "Locksmith in Gaithersburg, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in Gaithersburg, MD: master key systems and IC cores for businesses, townhouse deadbolts, rekeying and car keys. Quoted first.",
    eyebrow: "Office parks, townhouses, Kentlands",
    h1: "Locksmith in Gaithersburg, MD",
    intro:
      "Gaithersburg has large employers and office parks along I-270, neighborhoods like Kentlands, and plenty of townhouses. About half of homes are rented.",
    stats: [
      { value: "~49%", label: "of homes are renter-occupied" },
      { value: "29%", label: "are townhouses" },
      { value: "1989", label: "median year homes were built" },
    ],
    neighborhoods: ["Kentlands", "Lakelands", "Quince Orchard", "Olde Towne"],
    sections: [
      {
        kind: "steps",
        heading: "Setting up keys for a business with many doors",
        steps: [
          { title: "List the doors and who needs each", body: "Front entry, suites, storage, server or supply rooms." },
          { title: "Choose a master key system", body: "Each person gets one key that opens only what they need; managers carry a master." },
          { title: "Consider interchangeable cores", body: "When a key goes missing, a control key swaps the core without removing the lock." },
        ],
        sources: [SRC.schlageSfic],
      },
      {
        kind: "text",
        heading: "Townhouse locks",
        paragraphs: [
          "Most Gaithersburg homes were built from the 1980s on. On townhouses that still have the original builder locks, a rekey at move-in or a deadbolt upgrade is a common first step.",
        ],
        sources: [SRC.acs],
      },
    ],
    services: ["interchangeable-cores-master-keys", "deadbolt-installation", "car-key-replacement"],
    nearby: ["germantown", "north-potomac", "olney"],
  },
  {
    slug: "germantown",
    name: "Germantown",
    title: "Locksmith in Germantown, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in Germantown, MD: townhouse deadbolts and lock changes, rekeying, lockouts and business locks near I-270. Quoted before we start.",
    eyebrow: "Townhouse neighborhoods",
    h1: "Locksmith in Germantown, MD",
    intro:
      "About four in ten Germantown homes are townhouses, most built in the 1980s and 90s. Many still have their original deadbolts and knob locks.",
    stats: [
      { value: "41%", label: "of homes are townhouses" },
      { value: "60%", label: "built 1980-1999" },
      { value: "21,404", label: "owner-occupied homes" },
    ],
    neighborhoods: ["Gunners Lake", "Kingsview", "Churchill", "Middlebrook", "Clopper's Mill", "Neelsville"],
    sections: [
      {
        kind: "compare",
        heading: "Upgrading a townhouse front door",
        rows: [
          { label: "Keep it, rekey it", value: "Locks work fine but you don't know who has keys" },
          { label: "New deadbolt", value: "The deadbolt is worn, loose, or you want a stronger grade" },
          { label: "Keypad or smart deadbolt", value: "You want keyless entry for kids, guests or dog walkers" },
          { label: "Frame repair first", value: "The strike plate is loose or the jamb is split" },
        ],
      },
      {
        kind: "text",
        heading: "Businesses near I-270",
        paragraphs: [
          "Germantown's plan area includes retail centers and office parks along I-270. For businesses we handle lockouts, rekeying, exit devices and master key systems.",
        ],
        sources: [SRC.germantownPlan],
      },
    ],
    services: ["deadbolt-installation", "rekeying", "house-lockout"],
    nearby: ["gaithersburg", "north-potomac", "olney"],
  },
  {
    slug: "college-park",
    name: "College Park",
    title: "Locksmith in College Park, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in College Park, MD: apartment and house lockouts, rekeying between renters, car lockouts and key copies near UMD. Quoted first.",
    eyebrow: "Renters, students, Old Town",
    h1: "Locksmith in College Park, MD",
    intro:
      "College Park has the highest share of renters of any town we serve, with the University of Maryland, large apartment buildings near the Metro, and Old Town's early-1900s houses. We handle apartment lockouts and rekeys between tenants.",
    stats: [
      { value: "~66%", label: "of homes are renter-occupied" },
      { value: "55%", label: "of homes are in 2+ unit buildings" },
      { value: "9,601", label: "UMD residence hall beds" },
    ],
    neighborhoods: ["Old Town", "Calvert Hills", "Hollywood", "Daniels Park", "Sunnyside", "Cherry Hill"],
    sections: [
      {
        kind: "qa",
        heading: "Renter questions",
        items: [
          { q: "I'm locked out of my apartment. Should I call the building first?", a: "If your building has a manager on site or an after-hours line, they may be able to let you in. If not, call us with the address and the type of lock." },
          { q: "Can my landlord rekey between tenants?", a: "Landlords and property managers can have locks rekeyed at turnover; it's a common step. Ask your landlord whether it was done before you moved in." },
          { q: "What if I need the locks changed because of a protective order?", a: "Maryland law (Real Property §8-5A-05) lets a tenant with a protective or peace order ask the landlord in writing to change the locks; the landlord must do it by the close of the next business day, or the tenant may have a locksmith do it." },
        ],
        sources: [SRC.dvLocks],
      },
      {
        kind: "text",
        heading: "Old Town houses",
        paragraphs: [
          "Old Town College Park was built mostly between 1889 and 1950. On doors that old, the frame and strike sometimes need repair before a new lock will hold.",
        ],
      },
    ],
    services: ["house-lockout", "rekeying", "car-lockout"],
    nearby: ["silver-spring", "wheaton"],
  },
  {
    slug: "wheaton",
    name: "Wheaton",
    title: "Locksmith in Wheaton, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in Wheaton, MD (20902): door frame and strike repair, deadbolts and lock changes for 1950s homes, plus lockouts. Quoted first.",
    eyebrow: "1950s Cape Cods and ranches",
    h1: "Locksmith in Wheaton, MD",
    intro:
      "Wheaton has the oldest homes of the towns we serve: the median house was built in 1960, many of them 1950s Cape Cods, ranches and split-levels. After 60-plus years, doors, frames and locks show it.",
    stats: [
      { value: "1960", label: "median year homes were built" },
      { value: "55%", label: "built 1950-1979" },
      { value: "20902", label: "main ZIP code" },
    ],
    neighborhoods: ["Monterey Village", "Wheaton Hills", "Wheaton Crest", "Kemp Mill Estates"],
    sections: [
      {
        kind: "list",
        heading: "Common problems on older doors",
        items: [
          "Strike plates screwed into wood that's split or soft",
          "Doors that have sagged so the latch misses",
          "Old knob locks with no deadbolt at all",
          "Deadbolts added later that never lined up right",
        ],
      },
      {
        kind: "steps",
        heading: "How we fix a door that won't lock",
        steps: [
          { title: "Check the door and hinges", body: "A sagging door is often the real reason the bolt won't go in." },
          { title: "Repair the frame and strike", body: "Solid wood behind the strike so the bolt has something to hold." },
          { title: "Then the lock", body: "Repair, rekey or replace the lock once the door closes and lines up properly." },
        ],
      },
      {
        kind: "text",
        heading: "Shops and offices",
        paragraphs: [
          "Around Westfield Wheaton on Veirs Mill Road and the county office building by the Wheaton Metro, we also handle business lockouts, rekeying and commercial locks.",
        ],
        sources: [SRC.westfieldWheaton, SRC.wheatonHq],
      },
    ],
    services: ["door-frame-strike-repair", "deadbolt-installation", "lock-installation-repair"],
    nearby: ["silver-spring", "olney", "rockville"],
  },
  {
    slug: "olney",
    name: "Olney",
    title: "Locksmith in Olney, MD | A1 Locksmith Services",
    description:
      "Mobile locksmith in Olney, MD (20832): car lockouts, car keys and fobs, home lockouts, deadbolts and rekeying for owner-occupied homes. Quoted first.",
    eyebrow: "Owner-occupied homes",
    h1: "Locksmith in Olney, MD",
    intro:
      "Nearly nine in ten Olney homes are lived in by their owners, mostly detached houses and townhouses, with a median build year of 1986. We handle both the house locks and the family's car keys and fobs.",
    stats: [
      { value: "89%", label: "of homes are owner-occupied" },
      { value: "67%", label: "are detached houses" },
      { value: "1986", label: "median year homes were built" },
    ],
    neighborhoods: ["Lake Hallowell", "Arden Woods"],
    sections: [
      {
        kind: "qa",
        heading: "Car questions",
        items: [
          { q: "My keys are locked in the car in a parking lot. What do you need?", a: "Where the car is, the year, make and model, and proof it's yours once it's open. Maryland requires the VIN on the invoice for vehicle work." },
          { q: "My push-start car won't start. Is it the fob?", a: "Often it's the fob battery. Try a new battery first; if that doesn't work, or the fob is lost, call for a replacement quote." },
          { q: "A child or pet is locked in the car.", a: "Call 911 first." },
        ],
        sources: [SRC.mdLaw, SRC.ramFob],
      },
      {
        kind: "text",
        heading: "Homes",
        paragraphs: [
          "For houses around the Georgia Avenue and Route 108 town center, we handle lockouts, rekeying, new deadbolts and lock repairs. Owners who have lived in a house for years often don't know how many copies of the key are out there; a rekey resets that.",
        ],
      },
    ],
    services: ["car-lockout", "key-fob-programming", "rekeying"],
    nearby: ["wheaton", "gaithersburg", "germantown"],
  },
];

export function getTown(slug: string) {
  return TOWNS.find((t) => t.slug === slug);
}
