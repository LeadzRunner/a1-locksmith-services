// Services the client offers (owner confirmed "he offers all", 2026-12-11).
// Grouped for the nav and the /services/ hub. Copy lives in content.ts.

export type ServiceGroup = "Residential" | "Automotive" | "Commercial";

export type Service = {
  slug: string;
  name: string; // nav and card label
  shortName: string;
  group: ServiceGroup;
};

export const SERVICES: Service[] = [
  { slug: "house-lockout", name: "House Lockout", shortName: "House lockout", group: "Residential" },
  { slug: "rekeying", name: "Lock Rekeying", shortName: "Rekeying", group: "Residential" },
  { slug: "lock-installation-repair", name: "Lock Installation & Repair", shortName: "Lock installation", group: "Residential" },
  { slug: "deadbolt-installation", name: "Deadbolt Installation", shortName: "Deadbolts", group: "Residential" },
  { slug: "french-door-multipoint-locks", name: "French Door & Multipoint Locks", shortName: "French door locks", group: "Residential" },
  { slug: "door-frame-strike-repair", name: "Door Frame & Strike Plate Repair", shortName: "Door frame repair", group: "Residential" },
  { slug: "safe-opening", name: "Safe Opening & Service", shortName: "Safes", group: "Residential" },
  { slug: "car-lockout", name: "Car Lockout", shortName: "Car lockout", group: "Automotive" },
  { slug: "car-key-replacement", name: "Car Key Replacement", shortName: "Car keys", group: "Automotive" },
  { slug: "key-fob-programming", name: "Key Fob & Push-Start Key Programming", shortName: "Key fobs", group: "Automotive" },
  { slug: "ignition-repair", name: "Ignition Repair", shortName: "Ignition repair", group: "Automotive" },
  { slug: "commercial-locksmith", name: "Commercial Locksmith", shortName: "Commercial locks", group: "Commercial" },
  { slug: "business-lockout", name: "Business Lockout", shortName: "Business lockout", group: "Commercial" },
  { slug: "panic-bars-exit-devices", name: "Panic Bars & Exit Devices", shortName: "Panic bars", group: "Commercial" },
  { slug: "interchangeable-cores-master-keys", name: "Interchangeable Cores & Master Keys", shortName: "IC cores & master keys", group: "Commercial" },
  { slug: "high-security-mortise-locks", name: "High-Security & Mortise Locks", shortName: "High-security locks", group: "Commercial" },
  { slug: "key-cutting", name: "Key Cutting & Duplication", shortName: "Key cutting", group: "Commercial" },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
