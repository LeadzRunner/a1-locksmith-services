// Page copy for the 17 service pages.
// Rules: no prices ("quoted before we start"), no response-time or all-hours
// claims, no invented procedures or job stories.
// Facts: research/licensing.md, research/competitors-and-blog.md, town-facts.md.
import type { Source } from "./sources";
import { SRC } from "./sources";

export type ServiceCopy = {
  title: string; // absolute <title>, <= ~60 chars
  description: string; // meta, <= ~155 chars
  h1: string;
  intro: string;
  jobsHeading: string;
  jobs: string[];
  localHeading: string;
  local: string[];
  sources?: Source[];
  cardSummary: string;
};

export const SERVICE_COPY: Record<string, ServiceCopy> = {
  "house-lockout": {
    title: "House Lockout Help in Montgomery County, MD",
    description:
      "Locked out of your house, apartment or condo in Silver Spring, Rockville, Bethesda or nearby? Call A1 Locksmith Services. Quoted before we start.",
    h1: "Locked out of your home?",
    intro:
      "Keys inside, a lock that won't turn, or a key that snapped in the cylinder: call and tell us where you are and what kind of lock is on the door. You get the price before any work starts.",
    jobsHeading: "Home lockouts we handle",
    jobs: [
      "Front, back and side doors on houses and townhomes",
      "Apartment and condo entry doors",
      "Knob locks, deadbolts and keyed lever handles",
      "Keys broken off inside the lock",
      "Locks that jam or won't turn with the right key",
      "New keys or a rekey after you're back inside",
    ],
    localHeading: "What to have ready when we arrive",
    local: [
      "Maryland's locksmith consumer advisory tells residents to expect to identify themselves so the locksmith can confirm they have the right to enter. Have an ID nearby, or a way to show the address is yours once the door is open.",
      "The same advisory says to ask for an estimate first and to get an itemized invoice. Under Maryland law that invoice lists the address, the type of lock, the price quoted before the job and the amount you paid.",
    ],
    sources: [SRC.mdAdvisory, SRC.mdLaw],
    cardSummary: "Houses, apartments and condos. Price given before we start.",
  },
  rekeying: {
    title: "Lock Rekeying in Montgomery County, MD",
    description:
      "Rekey your locks after a move, a lost key or a tenant change in Silver Spring, Bethesda, Rockville and nearby. New keys cut on site. Quoted first.",
    h1: "Lock rekeying for homes, rentals and offices",
    intro:
      "Rekeying changes the pins inside your existing locks so old keys stop working and a new key opens them. Your hardware stays on the door, and you can have every lock in the house set to one key.",
    jobsHeading: "When to rekey",
    jobs: [
      "Moving into a house, condo or apartment",
      "A lost or stolen key",
      "A former tenant, roommate or contractor kept a key",
      "One key for the front, back and garage doors",
      "Rental turnovers for landlords and property managers",
      "Office locks after an employee leaves",
    ],
    localHeading: "Rekey or replace?",
    local: [
      "If the locks work well and you like them, rekeying is usually all you need. Replacing makes more sense when a lock is worn, damaged or you want a stronger or different style.",
      "Some locks, such as Kwikset SmartKey, let the owner reset them with a working key and the maker's tool. For other locks, we rekey the cylinder on site.",
      "In Silver Spring, College Park, Gaithersburg and Rockville, roughly half or more of homes are rented, so many households there move in to locks someone else had keys to.",
    ],
    sources: [SRC.smartKey, SRC.acs],
    cardSummary: "New keys for your existing locks. One key for every door.",
  },
  "lock-installation-repair": {
    title: "Lock Installation & Repair in Montgomery County, MD",
    description:
      "New door locks installed and sticky or broken locks repaired in Rockville, Gaithersburg, Bethesda and nearby. Knobs, levers and handlesets. Quoted first.",
    h1: "Lock installation and repair",
    intro:
      "A loose knob, a latch that won't catch, or a lock you simply want to replace: we repair what can be fixed and install new hardware when it can't.",
    jobsHeading: "Lock work we do",
    jobs: [
      "New knob and lever locks on entry and interior doors",
      "Replacing worn or broken lock sets",
      "Fixing latches that stick or don't catch the strike",
      "Adjusting doors and strikes so the lock lines up",
      "Smart locks and keypad deadbolts",
      "Matching new locks to one key",
    ],
    localHeading: "Choosing a lock",
    local: [
      "Door hardware is graded under ANSI/BHMA standards, so ask for the grade when you compare locks.",
      "For smart locks, look at the published rating and battery details. Schlage, for example, rates its Encode deadbolt Grade AAA under ANSI/BHMA A156.40, lists about six months of battery life, and includes a backup key.",
    ],
    sources: [SRC.schlageEncode],
    cardSummary: "New locks installed, worn or sticking locks repaired.",
  },
  "deadbolt-installation": {
    title: "Deadbolt Installation in Montgomery County, MD",
    description:
      "Deadbolts installed, replaced and repaired on houses, townhomes and apartments in Germantown, Gaithersburg, Wheaton and nearby. Quoted before we start.",
    h1: "Deadbolt installation and replacement",
    intro:
      "A deadbolt is the lock that does most of the work on an exterior door. We add one where there isn't one, replace old or damaged deadbolts, and key them to your other locks.",
    jobsHeading: "Deadbolt jobs",
    jobs: [
      "New deadbolts on doors that only have a knob lock",
      "Replacing old, loose or damaged deadbolts",
      "Single- and double-cylinder deadbolts",
      "Surface-mounted deadlocks on doors that can't take a bored lock",
      "Keypad and smart deadbolts",
      "Keying new deadbolts to match your other locks",
    ],
    localHeading: "Townhomes, older homes and mobile homes",
    local: [
      "About 41% of homes in Germantown and 29% in Gaithersburg are townhouses, many built in the 1980s and 90s. Original builder-grade deadbolts on those doors are common candidates for an upgrade.",
      "Older homes and mobile homes often have thin doors or worn frames. A deadbolt is only as strong as the frame it locks into, so we check the strike side too.",
    ],
    sources: [SRC.acs],
    cardSummary: "New, replacement and keypad deadbolts.",
  },
  "french-door-multipoint-locks": {
    title: "French Door & Multipoint Lock Repair, Montgomery County",
    description:
      "French door handlesets, mortise locks and multipoint locks repaired and replaced in Potomac, Bethesda and nearby. Quoted before we start.",
    h1: "French door and multipoint lock repair",
    intro:
      "French doors and patio doors often use a mortise lock or a multipoint system that locks the door at several points. When the handle stiffens, the key won't turn, or the bolts don't line up, we repair or replace the hardware.",
    jobsHeading: "What we work on",
    jobs: [
      "Handlesets and mortise locks on wood French doors",
      "Multipoint locks that bind or won't engage",
      "Double doors: the active and the inactive leaf",
      "Worn cylinders and keys that won't turn",
      "Realigning doors so the bolts meet their strikes",
      "Matching finishes on replacement hardware",
    ],
    localHeading: "Why the handle has to lift",
    local: [
      "On many multipoint doors you lift the handle to throw the extra bolts at the top and bottom, then turn the key or thumb-turn to lock. If the handle feels stiff when you lift it, the door may be out of line with its strikes, and forcing it wears out the gearbox.",
      "Keep the hinges tight and the door closing flush; a door that has dropped even slightly can make a multipoint lock bind.",
    ],
    sources: [SRC.acs],
    cardSummary: "Handlesets, mortise and multipoint locks on French doors.",
  },
  "door-frame-strike-repair": {
    title: "Door Frame & Strike Plate Repair in Montgomery County",
    description:
      "Kicked-in or split door frames and torn-out strike plates repaired in Wheaton, Silver Spring, Rockville and nearby so the lock holds again. Quoted first.",
    h1: "Door frame and strike plate repair",
    intro:
      "After a break-in, a forced entry or years of slamming, the wood behind the strike plate can split and the lock has nothing solid to hold. We repair the jamb and strike so the door locks properly again.",
    jobsHeading: "Damage we repair",
    jobs: [
      "Strike plates torn out of the frame",
      "Split or splintered jambs at the latch and deadbolt",
      "Cracked door edges around the lock",
      "Patio and metal door frames with the lock pocket broken out",
      "Doors that sag so the latch misses the strike",
      "New locks once the frame is solid again",
    ],
    localHeading: "Why the frame matters",
    local: [
      "A strong deadbolt bolted into a split jamb won't hold. The fix is to make the frame solid first, then set the strike so the bolt goes fully into it.",
      "Wheaton has the oldest housing of the towns we serve (median year built 1960), and older wood frames often take this kind of repair.",
    ],
    sources: [SRC.acs],
    cardSummary: "Split jambs, torn strike plates and damaged door edges.",
  },
  "safe-opening": {
    title: "Safe Opening & Service in Montgomery County, MD",
    description:
      "Locked out of your safe? Wall, floor and fire safes opened and serviced in Bethesda, Potomac, Rockville and nearby. Quoted before we start.",
    h1: "Safe opening and safe service",
    intro:
      "Lost combination, a dead keypad, or a key that's gone missing: we work on home and small-business safes, including wall safes and fire safes.",
    jobsHeading: "Safe jobs",
    jobs: [
      "Opening safes with a lost or forgotten combination",
      "Keypad safes that won't respond",
      "Key-locked safes and lockboxes with a missing key",
      "Wall safes and home safes",
      "Combination changes after you get in",
      "Safes that open but won't lock",
    ],
    localHeading: "Reading a safe's fire label",
    local: [
      "A UL fire label has two parts: the class, such as Class 350, is the highest temperature the inside reached in testing, and the time is how long it held that. A Class 350, one-hour safe kept its interior under 350°F for an hour.",
      "Tell us the brand, the lock type (dial, keypad or key) and roughly how big the safe is when you call, and we'll quote it.",
    ],
    sources: [SRC.ulSafes],
    cardSummary: "Lost combinations, dead keypads, wall and fire safes.",
  },
  "car-lockout": {
    title: "Car Lockout Help in Montgomery County, MD",
    description:
      "Keys locked in the car in Olney, Gaithersburg, Rockville or nearby? A1 Locksmith Services opens cars, trucks and SUVs. Price given before we start.",
    h1: "Locked your keys in the car?",
    intro:
      "Keys on the seat, a fob locked in the trunk, or a door lock that won't open: call with the year, make and model and where the car is parked. You get the price before we start.",
    jobsHeading: "Vehicle lockouts",
    jobs: [
      "Cars, trucks, vans and SUVs",
      "Keys locked in the cabin or the trunk",
      "Push-to-start cars with the fob inside",
      "Door locks that won't open with the key",
      "A new key if the old one is lost",
    ],
    localHeading: "Before you call",
    local: [
      "If a child or a pet is locked inside, call 911 first.",
      "Expect to show that the vehicle is yours. Maryland requires a locksmith's invoice for vehicle work to list the vehicle identification number (VIN).",
    ],
    sources: [SRC.mdLaw, SRC.mdAdvisory],
    cardSummary: "Cars, trucks and SUVs. Keys in the cabin or the trunk.",
  },
  "car-key-replacement": {
    title: "Car Key Replacement in Montgomery County, MD",
    description:
      "Lost car keys replaced and spare keys made for most makes, including transponder keys, in Rockville, Gaithersburg, North Potomac and nearby. Quoted first.",
    h1: "Car key replacement",
    intro:
      "Lost your only key, or want a spare before that happens? We cut and program replacement keys at your car, from basic metal keys to transponder keys and remote-head keys.",
    jobsHeading: "Keys we replace",
    jobs: [
      "Lost car keys, including when you have no key left",
      "Spare and duplicate car keys",
      "Transponder (chip) keys",
      "Remote-head and flip keys",
      "Keys for cars, trucks, vans and SUVs",
      "Worn keys that no longer turn smoothly",
    ],
    localHeading: "What to have ready",
    local: [
      "The vehicle's VIN (on the dashboard at the windshield or on the registration), your ID, and proof the car is yours. Maryland requires the VIN on the locksmith's invoice for vehicle work.",
      "Tell us the year, make and model when you call. Programming depends on the vehicle, so that's what sets the quote.",
    ],
    sources: [SRC.mdLaw],
    cardSummary: "Lost keys, spares, transponder and remote-head keys.",
  },
  "key-fob-programming": {
    title: "Key Fob & Push-Start Key Programming, Montgomery County",
    description:
      "Key fobs and push-to-start smart keys programmed and replaced in Rockville, Bethesda, Gaithersburg and nearby, at your car. Quoted before we start.",
    h1: "Key fob and push-to-start key programming",
    intro:
      "A smart key or remote that stopped working, a lost fob, or a spare you want programmed: we program fobs and proximity keys to your vehicle with professional programming equipment.",
    jobsHeading: "Fob and smart key work",
    jobs: [
      "Programming new and replacement key fobs",
      "Push-to-start (proximity) smart keys",
      "Spare fobs added to your car",
      "Remote-head keys with lock and unlock buttons",
    ],
    localHeading: "Fob not working? Check the battery first",
    local: [
      "If a push-to-start car doesn't respond to the button, the fob battery may be low or dead. Ram's owner's manual for 2022 2500 and 3500 trucks says exactly that, and notes the fob holds an emergency key for the doors.",
      "If a new battery doesn't fix it, or the fob is lost, call with the year, make and model for a quote.",
    ],
    sources: [SRC.ramFob],
    cardSummary: "Key fobs and push-to-start smart keys programmed.",
  },
  "ignition-repair": {
    title: "Ignition Repair & Replacement in Montgomery County, MD",
    description:
      "Car ignition that won't turn, a stuck key or a worn ignition cylinder? Repair and replacement in Rockville, Silver Spring and nearby. Quoted first.",
    h1: "Ignition repair and replacement",
    intro:
      "A key that won't turn, won't come out, or turns with no response often points to a worn key or ignition cylinder. We diagnose it, then repair or replace the ignition lock and match it to your key.",
    jobsHeading: "Ignition problems we fix",
    jobs: [
      "Key won't turn in the ignition",
      "Key stuck in the ignition",
      "Worn ignition cylinders",
      "Broken keys inside the ignition",
      "Replacing the ignition lock and keying it to your key",
    ],
    localHeading: "Worn key or worn ignition?",
    local: [
      "Try your spare key. If the spare turns smoothly, the old key is worn and a new key may be all you need. If neither turns, the problem is likely the cylinder.",
      "Don't force a key that won't turn. That can break the key off inside and turn a repair into a bigger job.",
    ],
    cardSummary: "Stuck, worn and broken ignitions repaired or replaced.",
  },
  "commercial-locksmith": {
    title: "Commercial Locksmith in Montgomery County, MD",
    description:
      "Locks, keys, panic bars and master key systems for offices, stores and buildings in Bethesda, Rockville, Gaithersburg and nearby. Quoted before we start.",
    h1: "Commercial locksmith for offices, stores and buildings",
    intro:
      "Storefront doors, office suites, steel back doors and exit devices: we install, repair and rekey commercial hardware, and set up key systems so the right people have the right keys.",
    jobsHeading: "Commercial work",
    jobs: [
      "Storefront and aluminum door locks",
      "Commercial lever locks on steel doors",
      "Panic bars and exit devices",
      "Interchangeable cores and master key systems",
      "Rekeying after staff changes",
      "Office door locks, deadlocks and cylinders",
    ],
    localHeading: "Commercial areas we cover",
    local: [
      "Downtown Bethesda (Bethesda Row and Woodmont Triangle), Rockville Pike, the downtown Silver Spring business district and the office parks along I-270 in Gaithersburg and Germantown are full of offices, shops and apartment buildings with commercial hardware.",
      "Maryland law requires a locksmith's invoice to be itemized, listing the address, the lock type, the price quoted before the job and the amount paid. Keep it for your records.",
    ],
    sources: [SRC.mdLaw, SRC.ssUrbanDistrict],
    cardSummary: "Storefronts, offices, steel doors and key systems.",
  },
  "business-lockout": {
    title: "Business & Office Lockout Help in Montgomery County",
    description:
      "Locked out of your office, store or building in Bethesda, Rockville, Gaithersburg or nearby? Call A1 Locksmith Services. Quoted before we start.",
    h1: "Locked out of your business?",
    intro:
      "A lost store key, an office door that won't unlock, or a storefront cylinder that's failed: call and tell us the door and lock type. You get the price before we start.",
    jobsHeading: "Business lockouts",
    jobs: [
      "Storefront and aluminum entry doors",
      "Office suites and interior office doors",
      "Steel back doors and service doors",
      "File cabinets and desk locks",
      "Rekeying or new cores after a lost key",
    ],
    localHeading: "Proving you're authorized",
    local: [
      "Expect to show you're authorized to open the space: a business ID, a lease, or someone from the property who can confirm it. Maryland's locksmith advisory tells customers to expect this.",
      "If a key was lost or taken, rekeying or swapping interchangeable cores afterward keeps that key from working.",
    ],
    sources: [SRC.mdAdvisory],
    cardSummary: "Offices, storefronts and back doors.",
  },
  "panic-bars-exit-devices": {
    title: "Panic Bar & Exit Device Repair in Montgomery County",
    description:
      "Panic bars and exit devices installed, repaired and adjusted on storefront and steel doors in Rockville, Gaithersburg, Bethesda and nearby. Quoted first.",
    h1: "Panic bar and exit device repair",
    intro:
      "A push bar that sticks, a door that won't latch, or a device that was damaged: we repair, adjust and replace exit devices on aluminum storefront doors and steel doors.",
    jobsHeading: "Exit device work",
    jobs: [
      "Rim, mortise and vertical-rod exit devices",
      "Storefront doors with narrow stiles",
      "Doors that don't latch after closing",
      "Bars that stick or need too much force",
      "Exterior trim and key cylinders for exit devices",
      "Replacing damaged or worn devices",
    ],
    localHeading: "Which doors need panic hardware",
    local: [
      "Under the International Building Code, panic hardware is generally required on doors that have a lock or latch in assembly and educational spaces with an occupant load of 50 or more, and on all high-hazard occupancies. Your building's code official or fire marshal makes the final call for a specific door.",
      "On a busy door, check the simple things first: a door that has dropped out of line or a closer that slams it can keep a good device from latching.",
    ],
    sources: [SRC.panicHardware],
    cardSummary: "Push bars on storefront and steel doors.",
  },
  "interchangeable-cores-master-keys": {
    title: "Interchangeable Cores & Master Key Systems, MD",
    description:
      "Interchangeable core (IC/SFIC) locks and master key systems for offices and commercial buildings in Gaithersburg, Rockville and nearby. Quoted first.",
    h1: "Interchangeable cores and master key systems",
    intro:
      "With interchangeable cores, a control key pulls the core out of the lock so it can be swapped without taking the lock apart. Combined with a master key system, each person carries only the keys they need.",
    jobsHeading: "What we set up",
    jobs: [
      "Small-format interchangeable cores (SFIC)",
      "Swapping cores after a lost or unreturned key",
      "Master key systems for offices and buildings",
      "Control keys and key records",
      "Keying new locks into an existing system",
    ],
    localHeading: "How core swapping works",
    local: [
      "Schlage describes its small-format interchangeable cores as removable with a special control key, for fast rekeying without disassembling the lock, in 6-pin and 7-pin versions that can be master keyed.",
      "Gaithersburg and Germantown have large office parks along I-270, where buildings with many doors and changing staff get the most out of a core system.",
    ],
    sources: [SRC.schlageSfic, SRC.germantownPlan],
    cardSummary: "IC cores and master keys for multi-door buildings.",
  },
  "high-security-mortise-locks": {
    title: "High-Security & Mortise Locks in Montgomery County",
    description:
      "High-security cylinders and mortise locks installed and serviced for homes and businesses in Bethesda, Potomac, Rockville and nearby. Quoted first.",
    h1: "High-security and mortise locks",
    intro:
      "High-security cylinders add protection against picking, drilling and unauthorized key copies. Mortise locks are the heavy-duty lock bodies set into the door edge, common on commercial and older or custom doors.",
    jobsHeading: "What we install and service",
    jobs: [
      "High-security cylinders for homes and businesses",
      "Restricted keys that can't be copied at a hardware store",
      "Mortise lock bodies, cylinders and trim",
      "Older mortise hardware on period doors",
      "Commercial lever locks",
    ],
    localHeading: "What \"high security\" means",
    local: [
      "ANSI/BHMA A156.30 rates high-security cylinders for key control, physical attack and covert entry, at levels A to C with C the highest. Drill resistance, for example, is 5 minutes at level B and 10 minutes at level C.",
      "If you want key control, ask whether the key is restricted. That's what keeps copies from being cut without authorization.",
    ],
    sources: [SRC.bhma156_30],
    cardSummary: "High-security cylinders, restricted keys, mortise locks.",
  },
  "key-cutting": {
    title: "Key Cutting & Duplication in Montgomery County, MD",
    description:
      "House, office and mailbox keys cut and duplicated at your door from our mobile workshop, in Silver Spring, Rockville, Gaithersburg and nearby.",
    h1: "Key cutting and duplication",
    intro:
      "Our van carries key-cutting machines and a stock of key blanks, so keys can be cut on site: copies of the keys you have, or new keys when you rekey.",
    jobsHeading: "Keys we cut",
    jobs: [
      "House and apartment keys",
      "Office and commercial keys",
      "Mailbox and cabinet keys",
      "Extra copies after a rekey",
      "Keys for interchangeable core systems",
    ],
    localHeading: "Copies of restricted keys",
    local: [
      "Some keys are restricted and can only be copied with authorization from the key system's owner. If your key says \"Do not duplicate\" or belongs to a restricted system, have the authorization ready.",
    ],
    cardSummary: "Copies and new keys cut on site from our van.",
  },
};

export const HOW_IT_WORKS = [
  {
    title: "Call and tell us what's going on",
    body: "Tell us where you are, the door or vehicle, and the type of lock. Photos help if you have them.",
  },
  {
    title: "Get the price before we start",
    body: "You hear the price first. Work starts only after you say yes.",
  },
  {
    title: "We do the job and give you an itemized invoice",
    body: "Your invoice lists the lock type, the price we quoted and what you paid.",
  },
  {
    title: "30 days on labor",
    body: "If something we did isn't right within 30 days, call us and we'll come back to fix it.",
  },
];
