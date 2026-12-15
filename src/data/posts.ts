// Blog posts. Written from verified research (research/*.md); every legal or
// numeric fact has a source listed on the post. No invented first-person
// experience, no prices, no response-time claims. Byline = business name.
// datePublished = draft date; set it to the real go-live date at launch and
// change dateModified only when facts or advice materially change.
import { SITE } from "./site";
import { SRC, type Source } from "./sources";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] }
  | { type: "callout"; text: string };

export type Post = {
  slug: string;
  title: string; // <= ~60 chars
  description: string; // <= ~155 chars
  h1: string;
  excerpt: string;
  datePublished: string;
  dateModified?: string;
  photo: string; // real job photo file name in /photos/jobs/
  service: string; // related service slug
  towns: string[]; // related town slugs
  blocks: Block[];
  sources: Source[];
};

const DRAFT_DATE = "2026-12-11";

export const POSTS: Post[] = [
  {
    slug: "rekey-or-replace-locks-after-moving",
    title: "Rekey or Replace Your Locks After Moving In?",
    description:
      "Just moved into a house, condo or apartment in Montgomery County? When rekeying is enough, when to replace the lock, and what to ask your landlord first.",
    h1: "Rekey or replace your locks after you move in?",
    excerpt: "Rekeying makes every old key useless and keeps your hardware. Here's when that's enough, and when a new lock makes more sense.",
    datePublished: DRAFT_DATE,
    photo: "technician-drilling-apartment-door-lock",
    service: "rekeying",
    towns: ["silver-spring", "college-park", "rockville", "gaithersburg"],
    blocks: [
      { type: "p", text: "When you move in, you have no idea how many keys to your front door are out there: previous owners, tenants, cleaners, contractors, a neighbor who watered the plants. You have two ways to fix that: rekey the locks you have, or replace them." },
      { type: "h2", text: "What rekeying does" },
      { type: "p", text: "Rekeying changes the pins inside the lock cylinder so it works with a new key. Old keys stop working. The lock body, handle and finish stay on the door, and every lock in the house can be set to the same key." },
      { type: "h2", text: "When rekeying is enough" },
      { type: "ul", items: ["The locks work smoothly and you like how they look", "You just want old keys to stop working", "You want one key for the front, back and garage doors"] },
      { type: "h2", text: "When to replace instead" },
      { type: "ul", items: ["The lock is loose, sticky or damaged", "There's no deadbolt on an exterior door", "You want a different style, a keypad, or a smart lock", "You want higher-security cylinders with restricted keys"] },
      { type: "h2", text: "Renting? Ask first" },
      { type: "p", text: "In Silver Spring, College Park, Rockville and Gaithersburg, roughly half or more of homes are rented. Many leases say who may change or rekey the locks, and landlords often need a key. Ask your landlord or property manager before you change anything; a rekey with a copy for the landlord is often the easy answer." },
      { type: "h2", text: "A note on DIY rekeying" },
      { type: "p", text: "Some locks are built for owner rekeying. Kwikset says its SmartKey locks can be rekeyed with a working key and the SmartKey tool, as many times as you like. That works only for SmartKey locks; other locks are rekeyed by taking the cylinder apart and changing the pins." },
      { type: "callout", text: "Tip: after a rekey, have copies cut for everyone in the household at the same time, so nobody is tempted to hide an old key under the mat." },
    ],
    sources: [SRC.smartKey, SRC.acs],
  },
  {
    slug: "change-locks-protective-order-maryland",
    title: "Changing Locks With a Protective Order in Maryland",
    description:
      "Maryland tenants with a protective or peace order can require a lock change. What Real Property §8-5A-05 says, the landlord's deadline, and who pays.",
    h1: "Changing your locks with a protective order in Maryland",
    excerpt: "Maryland law gives tenants with a protective or peace order a fast path to new locks. Here's what it says.",
    datePublished: DRAFT_DATE,
    photo: "technician-replacing-apartment-lock",
    service: "rekeying",
    towns: ["college-park", "silver-spring", "rockville"],
    blocks: [
      { type: "callout", text: "If you are in danger right now, call 911. This post explains the lock-change law; it isn't legal advice. Maryland courts and domestic violence programs can help with orders and safety planning." },
      { type: "p", text: "If someone who has a key to your rental is the person you need protection from, Maryland law lets you get the locks changed quickly. The rule is in the Real Property Article, §8-5A-05." },
      { type: "h2", text: "What the law says" },
      { type: "ol", items: [
        "A tenant with a protective order or peace order can ask the landlord, in writing, to change the locks.",
        "The landlord must change the locks on the leased premises by the close of the next business day.",
        "If the landlord doesn't, the tenant may have the locks changed by a certified locksmith without the landlord's permission.",
        "The landlord may charge the tenant no more than the reasonable cost of changing the locks.",
      ] },
      { type: "h2", text: "Practical steps" },
      { type: "ul", items: [
        "Keep a copy of your written request and the order",
        "If you have the locks changed yourself, give the landlord a key as your lease requires",
        "Ask for rekeying of every lock the other person had a key to, including back and patio doors",
        "Keep the locksmith's itemized invoice; Maryland requires it to list the address, the lock type and the price",
      ] },
      { type: "p", text: "Rekeying is usually enough: it makes the old keys useless and leaves the hardware in place. If a door was damaged, the frame and strike need repair so the new lock holds." },
    ],
    sources: [SRC.dvLocks, SRC.mdLaw],
  },
  {
    slug: "check-maryland-locksmith-license",
    title: "How to Check a Maryland Locksmith's License",
    description:
      "Maryland requires locksmiths to be licensed. How to look up a license, what to ask on the phone, what ID to expect, and what your invoice must show.",
    h1: "How to check a Maryland locksmith's license before you call",
    excerpt: "Maryland licenses locksmiths, and you can look one up for free. Here's how, plus what to ask and what your invoice must show.",
    datePublished: "2026-12-15",
    photo: "mobile-locksmith-van-workbench",
    service: "house-lockout",
    towns: ["bethesda", "rockville", "silver-spring", "gaithersburg"],
    blocks: [
      { type: "p", text: "Before you let someone work on your locks, you can check that they're licensed. Maryland licenses locksmiths under Title 12.5 of the Business Regulation Article, and the state has a free online search." },
      { type: "h2", text: "How to look up a license" },
      { type: "ol", items: [
        "Ask for the business name and Maryland locksmith license number.",
        "Open the Maryland Department of Labor's locksmith license search, linked under Sources on this page.",
        "Search by license number, business name, the licensee's last name, or city or ZIP code.",
        "Check that the name in the result matches the name you were given. The search covers active licensees.",
      ] },
      { type: "callout", text: `You can check us the same way: ${SITE.legalName}, doing business as ${SITE.name}, Maryland locksmith license #${SITE.licenseNumber}.` },
      { type: "p", text: "A business may be licensed under a company name that differs from the name it advertises. If the names don't match, ask which name is on the license." },
      { type: "h2", text: "What Maryland requires" },
      { type: "ul", items: [
        "Locksmith businesses must be licensed, and employees who do the work must be registered",
        "Locksmiths and their employees must carry an ID card, which you may ask to see",
        "Licensees must keep at least $300,000 in general liability insurance",
        "Ads and business cards must show the licensed locksmith's name and license number",
      ] },
      { type: "p", text: "Some work is exempt from the licensing law, including key duplication." },
      { type: "h2", text: "Questions to ask on the phone" },
      { type: "ol", items: [
        "What is the business name and Maryland license number?",
        "What will this job cost, including the service call?",
        "Will I get an itemized invoice?",
      ] },
      { type: "h2", text: "What your invoice must show" },
      { type: "p", text: "Maryland requires an itemized invoice. It should list the service address, the type of lock, the vehicle identification number for car work, the price quoted before the job and the amount you paid. The state's consumer advisory says it should also show your name and the locksmith's license number." },
      { type: "h2", text: "Expect to show ID" },
      { type: "p", text: "The same advisory tells customers to expect to show identification confirming their right to enter the property. It's a normal part of the job." },
      { type: "h2", text: "If something goes wrong" },
      { type: "p", text: "The state suggests trying to resolve a dispute with the company first. If that doesn't work, you can file a complaint with the Maryland Locksmith Licensing Program at 410-230-6159." },
    ],
    sources: [SRC.mdLookup, SRC.mdAdvisory, SRC.mdLicensing, SRC.mdFaq, SRC.mdAds, SRC.mdLaw, SRC.mdExempt],
  },
  {
    slug: "push-to-start-car-wont-start-key-fob",
    title: "Push-to-Start Car Won't Start? Check the Key Fob",
    description:
      "Push-button car not responding? A weak fob battery is a common cause. What to try first, where the emergency key is, and when to call for a new fob.",
    h1: "Push-to-start car won't start? Check the key fob first",
    excerpt: "Before you call a tow truck, check the fob. A low battery is a common reason a push-button car won't respond.",
    datePublished: DRAFT_DATE,
    photo: "ram-key-fob-steering-wheel",
    service: "key-fob-programming",
    towns: ["olney", "north-potomac", "germantown"],
    blocks: [
      { type: "p", text: "You press START and nothing happens, or the dash says no key detected. Before assuming the worst, check the simplest thing: the fob." },
      { type: "h2", text: "Why the fob matters" },
      { type: "p", text: "A push-to-start car has to detect the fob inside the cabin before it will start. Ram's owner's manual for 2022 2500 and 3500 trucks says that if the ignition doesn't respond to the button, the fob battery may be low or depleted." },
      { type: "h2", text: "What to try" },
      { type: "ol", items: [
        "Replace the fob battery (the type is printed on the old one)",
        "Try your spare fob, if you have one",
        "Check your owner's manual for a backup start method for a weak fob",
        "Use the emergency key inside the fob to open the door if the remote won't unlock it",
      ] },
      { type: "h2", text: "When it's not the battery" },
      { type: "ul", items: [
        "The fob was dropped in water or cracked",
        "A new battery didn't help, and the spare works",
        "The fob is lost and you're down to one",
      ] },
      { type: "p", text: "Then the fob needs replacing and programming to your car. Call with the year, make and model for a quote." },
    ],
    sources: [SRC.ramFob],
  },
  {
    slug: "lost-car-key-what-to-have-ready",
    title: "Lost Your Car Key? What to Have Ready",
    description:
      "Lost your only car key in Montgomery County? What a locksmith needs from you (VIN, ID, proof of ownership) and how to avoid it happening again.",
    h1: "Lost your car key? What to have ready",
    excerpt: "A new car key goes faster when you have the VIN, your ID and proof the car is yours.",
    datePublished: DRAFT_DATE,
    photo: "bmw-key-fob-and-key",
    service: "car-key-replacement",
    towns: ["north-potomac", "gaithersburg", "rockville"],
    blocks: [
      { type: "p", text: "Losing your only car key is stressful, but replacing it is routine work for an automotive locksmith. Having a few things ready keeps it simple." },
      { type: "h2", text: "What to have ready" },
      { type: "ul", items: [
        "The vehicle identification number (VIN), visible through the windshield on the driver's side or on your registration",
        "Your driver's license",
        "Registration or title showing the car is yours",
        "The year, make and model, and whether the car is push-to-start",
        "Where the car is parked",
      ] },
      { type: "p", text: "Maryland requires a locksmith's invoice for vehicle work to include the VIN, so you'll be asked for it either way." },
      { type: "h2", text: "Types of car keys" },
      { type: "table", head: ["Key type", "What it is"], rows: [
        ["Metal key", "A cut key with no chip, on older vehicles"],
        ["Transponder key", "A cut key with a chip the car must recognize before it starts"],
        ["Remote-head key", "Transponder key with lock and unlock buttons built in"],
        ["Smart key / fob", "Proximity fob for push-to-start cars, usually with an emergency key inside"],
      ] },
      { type: "h2", text: "Don't wait for the last key" },
      { type: "p", text: "If you're down to one key or fob, getting a spare made now is simpler than replacing the last one after it's gone." },
    ],
    sources: [SRC.mdLaw, SRC.mdAdvisory],
  },
  {
    slug: "which-doors-need-panic-bars",
    title: "Which Business Doors Need Panic Bars?",
    description:
      "When does a business door need panic hardware? The building code basics for assembly, school and high-hazard spaces, and what to do when a bar fails.",
    h1: "Which business doors need panic bars?",
    excerpt: "Panic hardware is required on some doors by the building code. Here's the general rule and what to do when a bar stops working.",
    datePublished: DRAFT_DATE,
    photo: "storefront-door-exit-device",
    service: "panic-bars-exit-devices",
    towns: ["rockville", "bethesda", "gaithersburg"],
    blocks: [
      { type: "p", text: "A panic bar (also called panic hardware or an exit device) lets people leave by pushing anywhere on the bar, without knowing how the lock works. Whether a door must have one depends on the building code." },
      { type: "h2", text: "The general rule" },
      { type: "p", text: "Under the International Building Code, as summarized by Allegion's door hardware experts, panic hardware is required on doors that have a lock or latch when they serve assembly or educational spaces with an occupant load of 50 or more, and on doors in high-hazard occupancies." },
      { type: "callout", text: "Your local building official or fire marshal decides what a specific door needs. Use this as background, not a compliance check." },
      { type: "h2", text: "Types of exit devices" },
      { type: "ul", items: [
        "Rim devices: the latch mounts on the door's surface and catches a strike on the frame",
        "Mortise devices: the latch sits in a mortise lock inside the door",
        "Vertical rod devices: rods latch at the top and bottom, common on double doors",
      ] },
      { type: "h2", text: "When a bar stops working" },
      { type: "ul", items: [
        "The door doesn't latch after closing: often the door has dropped or the closer needs adjustment",
        "The bar sticks or takes too much force",
        "The outside key or trim no longer works",
        "The device was damaged",
      ] },
      { type: "p", text: "Don't chain, block or lock an exit door that's meant to open with a push. Get the device repaired or replaced." },
    ],
    sources: [SRC.panicHardware],
  },
  {
    slug: "interchangeable-cores-master-keys-explained",
    title: "Interchangeable Cores and Master Keys, Explained",
    description:
      "How interchangeable core (SFIC) locks and master key systems work, why businesses use them, and what happens when a key goes missing.",
    h1: "Interchangeable cores and master key systems, explained",
    excerpt: "With interchangeable cores, a lost key means swapping a core, not replacing a lock.",
    datePublished: DRAFT_DATE,
    photo: "interchangeable-core-removed",
    service: "interchangeable-cores-master-keys",
    towns: ["gaithersburg", "germantown", "rockville"],
    blocks: [
      { type: "p", text: "If your business has more than a handful of doors and people come and go, two things make keys manageable: a master key system and interchangeable cores." },
      { type: "h2", text: "Master key systems" },
      { type: "p", text: "In a master key system, each lock opens with its own key and with one or more higher-level keys. An employee's key opens their office and the front door; a manager's key opens every office; the owner's opens everything." },
      { type: "h2", text: "Interchangeable cores" },
      { type: "p", text: "An interchangeable core is the keyed part of the lock, built to be removed with a special control key. Schlage describes its small-format interchangeable cores (SFIC) as removable with a control key for fast rekeying without taking the lock apart, available in 6-pin and 7-pin versions that can be master keyed." },
      { type: "h2", text: "When a key goes missing" },
      { type: "ol", items: ["Use the control key to pull the core from the affected lock", "Insert a core set to a new key", "Issue new keys only to the people who need them"] },
      { type: "h2", text: "Keep records" },
      { type: "ul", items: ["Who holds which key", "Which doors each key level opens", "Where the control key is kept (not on anyone's everyday ring)"] },
    ],
    sources: [SRC.schlageSfic],
  },
  {
    slug: "what-makes-a-lock-high-security",
    title: "What Makes a Lock \"High Security\"?",
    description:
      "What the ANSI/BHMA A156.30 high-security cylinder standard rates, what drill-resistance levels mean, and why restricted keys matter.",
    h1: "What makes a lock \"high security\"?",
    excerpt: "\"High security\" has a real standard behind it. Here's what it rates.",
    datePublished: DRAFT_DATE,
    photo: "office-door-cylinder-and-pull",
    service: "high-security-mortise-locks",
    towns: ["bethesda", "potomac"],
    blocks: [
      { type: "p", text: "Any lock can be sold as \"secure\". High-security cylinders are different because they're rated to a published standard: ANSI/BHMA A156.30." },
      { type: "h2", text: "What the standard rates" },
      { type: "p", text: "According to the Builders Hardware Manufacturers Association, A156.30 rates cylinders in three areas, each at levels A to C, with C the highest:" },
      { type: "ul", items: ["Key control: how hard it is to get unauthorized copies", "Physical attack: resistance to drilling and forcing", "Covert entry: resistance to picking and other methods that leave little trace"] },
      { type: "p", text: "Drill resistance, for example, is 5 minutes at level B and 10 minutes at level C." },
      { type: "h2", text: "Why key control matters most for many owners" },
      { type: "p", text: "Most homes and businesses worry less about drilling than about who has keys. A restricted key can't be copied at a hardware store; copies require the system owner's authorization. That's what lets you know how many keys exist." },
      { type: "h2", text: "Where high-security cylinders make sense" },
      { type: "ul", items: ["Offices where staff change", "Homes with many people holding keys", "Doors where a rekey would be expensive or frequent"] },
    ],
    sources: [SRC.bhma156_30],
  },
  {
    slug: "door-frame-damage-after-break-in",
    title: "Door Frame Damage After a Break-In: What to Fix",
    description:
      "After a kicked or forced door, check the frame and strike, not just the lock. What to check, what to secure first, and what a proper repair includes.",
    h1: "Door frame damage after a break-in: what to fix first",
    excerpt: "When a door is forced, check the frame, not just the lock.",
    datePublished: DRAFT_DATE,
    photo: "damaged-strike-plate-mobile-home-door",
    service: "door-frame-strike-repair",
    towns: ["wheaton", "silver-spring", "college-park"],
    blocks: [
      { type: "callout", text: "If you find a door forced open, don't go inside. Call 911 and wait for police to clear the house." },
      { type: "p", text: "When a door is kicked or pried, check the wood around the lock as well as the lock itself. A torn-out strike plate or a jamb split along the grain leaves the bolt nothing solid to hold." },
      { type: "h2", text: "What to check" },
      { type: "ul", items: [
        "Is the strike plate still attached, and is the wood behind it solid?",
        "Is the jamb split above or below the strike?",
        "Is the door edge cracked around the lock?",
        "Does the door still close and latch without force?",
        "Do the hinges still hold tight?",
      ] },
      { type: "h2", text: "What a proper repair includes" },
      { type: "ol", items: [
        "Rebuild or reinforce the damaged part of the jamb",
        "Set a new strike so the bolt goes fully in",
        "Repair or replace the lock if it was damaged",
        "Rekey if keys may have been taken",
      ] },
      { type: "h2", text: "Older doors" },
      { type: "p", text: "Older homes, like Wheaton's 1950s houses (median year built 1960), often have frames that were already worn before any damage. It's worth checking the other exterior doors at the same time." },
      { type: "p", text: "Keep photos and the itemized invoice for your insurance claim." },
    ],
    sources: [SRC.acs, SRC.mdLaw],
  },
  {
    slug: "french-door-multipoint-lock-handle",
    title: "French Door Locks: Why the Handle Has to Lift",
    description:
      "How multipoint locks on French and patio doors work, why you lift the handle before locking, and what a stiff handle is telling you.",
    h1: "French door locks: why the handle has to lift",
    excerpt: "On many French and patio doors, lifting the handle is what locks the top and bottom. A stiff lift means trouble ahead.",
    datePublished: DRAFT_DATE,
    photo: "french-door-mortise-handleset",
    service: "french-door-multipoint-locks",
    towns: ["potomac", "bethesda"],
    blocks: [
      { type: "p", text: "French doors and many patio doors use a multipoint lock: one mechanism that locks the door at several points along its edge, not just at the handle." },
      { type: "h2", text: "How it works" },
      { type: "ol", items: [
        "Close the door fully",
        "Lift the handle: this drives bolts or hooks into the frame at the top and bottom",
        "Turn the key or thumb-turn to lock it in that position",
      ] },
      { type: "p", text: "If you only turn the key without lifting the handle, the extra points may not engage." },
      { type: "h2", text: "Why the handle gets stiff" },
      { type: "ul", items: [
        "The door has dropped slightly on its hinges",
        "Seasonal swelling of wood doors",
        "Strikes on the frame have shifted",
        "Worn parts in the gearbox inside the door",
      ] },
      { type: "callout", text: "Don't force a stiff handle; forcing it can damage the gearbox inside the door." },
      { type: "h2", text: "Double French doors" },
      { type: "p", text: "On a pair, the inactive door is held by bolts at the top and bottom, and the active door locks into it. If the inactive door's bolts aren't fully engaged, neither door is really locked." },
    ],
    sources: [],
  },
];

export function relatedPosts(opts: { service?: string; town?: string; towns?: string[]; exclude?: string; limit?: number }) {
  const { service, town, exclude, limit = 3 } = opts;
  const towns = opts.towns ?? (town ? [town] : []);
  const score = (p: Post) => (service && p.service === service ? 2 : 0) + p.towns.filter((t) => towns.includes(t)).length;
  return POSTS.filter((p) => p.slug !== exclude && score(p) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
