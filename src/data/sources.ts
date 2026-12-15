// Verified sources (research/*.md, all fetched 2026-12-11 unless noted).
// URL path not given in full by the researcher, CHECK before launch: seneca,
// germantownPlan, medstarOlney.
export type Source = { label: string; url: string };

export const SRC = {
  mdAdvisory: { label: "Maryland Department of Labor: Locksmith consumer advisory", url: "https://dllr.state.md.us/license/locksmiths/lockadvisory.shtml" },
  mdLookup: { label: "Maryland Department of Labor: Locksmith license search", url: "https://www.dllr.state.md.us/cgi-bin/ElectronicLicensing/OP_search/OP_search.cgi?calling_app=LOCKSMITH::LOCKSMITH_qselect" },
  mdFaq: { label: "Maryland Department of Labor: Locksmith licensing FAQs", url: "https://www.labor.maryland.gov/License/locksmiths/locklicfaqs.shtml" },
  mdAds: { label: "Maryland Department of Labor: Locksmith advertising rules", url: "https://www.labor.maryland.gov/license/locksmiths/lockad.shtml" },
  mdLicensing: { label: "Maryland Department of Labor: Locksmith licensing", url: "https://www.labor.maryland.gov/license/locksmiths/" },
  mdLaw: { label: "Maryland Department of Labor: Locksmith law (Business Regulation Title 12.5)", url: "https://www.labor.maryland.gov/License/law/locksmithlaw.shtml" },
  mdExempt: { label: "Maryland Department of Labor: Locksmith licensing exemptions", url: "https://www.labor.maryland.gov/License/locksmiths/lockexempt.shtml" },
  dvLocks: { label: "Maryland Code, Real Property §8-5A-05", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=grp&section=8-5A-05" },
  smartKey: { label: "Kwikset: SmartKey security", url: "https://www.kwikset.com/smartkey" },
  ramFob: { label: "Ram 2022 2500/3500 owner's manual: keyless ignition", url: "https://vehicleinfo.mopar.com/assets/publications/en-us/Ram/2022/2500_3500/om_html/GUID-B2EB1BC4-DB6A-4382-A092-CD86034A20EE.html" },
  panicHardware: { label: "Allegion I Dig Hardware: Which doors need panic hardware", url: "https://idighardware.com/2026/01/decoded-which-doors-need-panic-hardware/" },
  schlageSfic: { label: "Schlage: Small format interchangeable cores", url: "https://commercial.schlage.com/en/products/key-systems/small-format-interchangeable-cores.html" },
  bhma156_30: { label: "Builders Hardware Manufacturers Association: ANSI/BHMA A156.30 high-security cylinders", url: "https://buildershardware.com/ANSI-BHMA-Standards/Hardware-Highlights/A15630-2025-High-Security-Cylinders" },
  schlageEncode: { label: "Schlage: Encode smart deadbolt (BE489)", url: "https://www.schlage.com/en/home/products/BE489WBCAMFFF.html" },
  ulSafes: { label: "UL: Fire testing of safes (2015)", url: "https://www.ul.com/news/turning-heat-sneak-peek-ul%27s-fire-testing-safes" },
  acs: { label: "U.S. Census Bureau, American Community Survey 2020-2024 (via Census Reporter)", url: "https://censusreporter.org/" },
  umdHousing: { label: "University of Maryland Residential Facilities: Residence halls", url: "https://reslife.umd.edu/residence-halls" },
  rockvilleHistoric: { label: "City of Rockville: Historic districts", url: "https://www.rockvillemd.gov/2177/Historic-Districts" },
  ssUrbanDistrict: { label: "Montgomery County: Silver Spring Urban District", url: "https://www.montgomerycountymd.gov/silverspring/ss-urban-district.html" },
  seneca: { label: "Montgomery Planning: Great Seneca Science Corridor", url: "https://montgomeryplanning.org/planning/communities/upcounty/great-seneca-science-corridor/" },
  germantownPlan: { label: "Montgomery Planning: Germantown Sector Plan amendment", url: "https://montgomeryplanning.org/planning/communities/upcounty/germantown-sector-plan-amendment/" },
  wheatonHq: { label: "Montgomery Parks: Wheaton Headquarters", url: "https://www.montgomeryparks.org/about/wheaton-headquarters/" },
  westfieldWheaton: { label: "Westfield Wheaton", url: "https://www.westfield.com/en/united-states/wheaton" },
  medstarOlney: { label: "MedStar Montgomery Medical Center", url: "https://www.medstarhealth.org/locations/medstar-montgomery-medical-center" },
  umdToday: { label: "Maryland Today: The latest on greater College Park (Nov 2023)", url: "https://today.umd.edu/the-latest-on-greater-college-park" },
} satisfies Record<string, Source>;
