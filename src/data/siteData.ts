export const SITE = {
  name: 'Iceland Refrigeration',
  shortName: 'Iceland Refrigeration',
  origin: 'https://icelandrefrigeration.in',
  phoneDisplay: '7042954877',
  phoneIntl: '+91 7042954877',
  phoneHref: 'tel:+917042954877',
  location: 'Delhi, India',
  year: new Date().getFullYear(),
} as const;

export const IMAGES = {
  logo: '/iceland-logo.jpg',
  heroFridgeRepair: '/src/assets/images/hero_fridge_repair_1797611970718.jpg',
  compressorRepair: '/src/assets/images/service_compressor_repair_1797611968521.jpg',
  gasFilling: '/src/assets/images/service_gas_filling_1797611971100.jpg',
  electricalRepair: '/src/assets/images/service_electrical_repair_1797611970896.jpg',
  doubleDoor: '/src/assets/images/service_double_door_1797611971315.jpg',
  aboutToolkit: '/src/assets/images/about_service_team_1797611973471.jpg',
} as const;

export type PagePath =
  | '/'
  | '/about-us/'
  | '/refrigerator-repair-services/'
  | '/refrigerator-brands-types/'
  | '/contact-us/';

export interface NavItem {
  label: string;
  path: PagePath;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us/' },
  { label: 'Repairs', path: '/refrigerator-repair-services/' },
  { label: 'Models', path: '/refrigerator-brands-types/' },
  { label: 'Contact Us', path: '/contact-us/' },
];

export interface RouteSeo {
  path: PagePath;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export const ROUTE_SEO: Record<PagePath, RouteSeo> = {
  '/': {
    path: '/',
    title: 'Refrigerator Repair in Delhi | Iceland Refrigeration',
    description:
      'Independent refrigerator repair in Delhi. Contact Iceland Refrigeration for cooling problems, gas filling, compressor repair, and maintenance. Call 7042954877.',
    breadcrumbLabel: 'Home',
  },
  '/about-us/': {
    path: '/about-us/',
    title: 'About Iceland Refrigeration | Delhi',
    description:
      'Learn about Iceland Refrigeration, an independent refrigerator repair and maintenance provider in Delhi. Call 7042954877.',
    breadcrumbLabel: 'About Us',
  },
  '/refrigerator-repair-services/': {
    path: '/refrigerator-repair-services/',
    title: 'Refrigerator Repairs in Delhi | Iceland Refrigeration',
    description:
      'Independent refrigerator repair in Delhi for cooling problems, compressor issues, gas filling, electrical faults, and maintenance. Call 7042954877.',
    breadcrumbLabel: 'Repairs',
  },
  '/refrigerator-brands-types/': {
    path: '/refrigerator-brands-types/',
    title: 'Refrigerator Types & Models We Repair in Delhi | Iceland Refrigeration',
    description:
      'Independent repair support in Delhi for all major brands, residential refrigerators, and commercial cooling units. Call 7042954877.',
    breadcrumbLabel: 'Models & Types',
  },
  '/contact-us/': {
    path: '/contact-us/',
    title: 'Contact Iceland Refrigeration in Delhi | 7042954877',
    description:
      'Contact Iceland Refrigeration for independent refrigerator repair and maintenance in Delhi. Call 7042954877 to discuss your refrigerator problem.',
    breadcrumbLabel: 'Contact Us',
  },
};

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  image: string;
  alt: string;
  summary: string;
  description: string;
  commonProblems: string[];
  homeFeatured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'cooling-repair',
    number: '01',
    title: 'Refrigerator Cooling Repair',
    shortTitle: 'Cooling Problems',
    image: IMAGES.heroFridgeRepair,
    alt: 'Technician checking cooling airflow inside a modern stainless steel refrigerator in Delhi',
    summary:
      'Targeted diagnostics when the fridge compartment stays warm, cools unevenly, or freezes fresh food unexpectedly.',
    description:
      'When a refrigerator stops maintaining a steady temperature, food spoils quickly and energy use rises. Cooling trouble can stem from blocked air vents, faulty temperature sensors, weak fan motors, frost buildup on the evaporator coil, or worn door gaskets. We inspect the cooling path step by step to identify the exact cause before recommending repair work.',
    commonProblems: [
      'Fridge compartment not cooling while freezer stays cold',
      'Weak or inconsistent cooling across shelves',
      'Excessive frost or ice blocking airflow vents',
      'Food freezing inside the fresh-food section',
    ],
    homeFeatured: true,
  },
  {
    id: 'gas-filling',
    number: '02',
    title: 'Refrigerator Gas Filling',
    shortTitle: 'Gas Filling',
    image: IMAGES.gasFilling,
    alt: 'Technician connecting manifold pressure gauges to a refrigerator copper charging line for refrigerant gas filling',
    summary:
      'Leak checking and refrigerant pressure inspection followed by appropriate gas refilling when refrigerant levels drop.',
    description:
      'Low refrigerant stops a refrigerator from absorbing heat properly, often causing the compressor to run continuously without producing adequate cooling. Simply adding gas without checking for leaks leads to repeat loss. Our repair process focuses on pressure testing, locating visible or joint leaks, and carefully recharging the system according to the unit specification.',
    commonProblems: [
      'Refrigerator running continuously with little cooling',
      'Hissing sound or oil residue near copper cooling lines',
      'Ice forming unevenly on only one part of the coil',
      'Warm condenser coils despite active compressor',
    ],
    homeFeatured: true,
  },
  {
    id: 'compressor-repair',
    number: '03',
    title: 'Refrigerator Compressor Repair',
    shortTitle: 'Compressor Repair',
    image: IMAGES.compressorRepair,
    alt: 'Close-up of a refrigerator compressor unit and copper coils being tested with a digital multimeter',
    summary:
      'Inspection and repair assistance for compressor start relays, overload protectors, overheating, and noisy operation.',
    description:
      'The compressor circulates refrigerant through your entire refrigerator. When it struggles to start, clicks repeatedly, trips the power supply, or makes loud rattling noises, the issue may involve the start relay, capacitor, overload protector, or the compressor itself. Accurate electrical and mechanical testing helps determine whether a component replacement or compressor repair is required.',
    commonProblems: [
      'Repeated clicking sound every few minutes',
      'Compressor failing to start or shutting off early',
      'Unusual humming, buzzing, or knocking noise',
      'Excessive heat near the lower rear panel',
    ],
    homeFeatured: true,
  },
  {
    id: 'single-door-repair',
    number: '04',
    title: 'Single Door Refrigerator Repair',
    shortTitle: 'Single Door Repair',
    image: IMAGES.aboutToolkit,
    alt: 'Organized refrigerator diagnostic tools and gauges prepared for single door fridge repair work',
    summary:
      'Practical repair and upkeep for compact direct-cool single door refrigerators used in homes, flats, and offices.',
    description:
      'Single door refrigerators rely on direct-cool systems with a manual or semi-auto defrost tray, thermostat dial, and compact freezer box. Over time, faulty thermostats, loose door seals, choked drain lines, or damaged defrost switches can reduce performance. We handle common mechanical, cooling, and seal faults clearly and efficiently.',
    commonProblems: [
      'Heavy frost buildup inside the freezer box',
      'Thermostat dial not regulating temperature properly',
      'Water leaking onto the floor beneath the fridge',
      'Door failing to close tightly due to worn rubber gasket',
    ],
  },
  {
    id: 'double-door-repair',
    number: '05',
    title: 'Double Door Refrigerator Repair',
    shortTitle: 'Double Door Repair',
    image: IMAGES.doubleDoor,
    alt: 'Modern double-door brushed stainless steel refrigerator inside a bright white and light blue kitchen',
    summary:
      'Troubleshooting for frost-free double door refrigerators including defrost heaters, fans, air dampers, and sensors.',
    description:
      'Double door frost-free models circulate chilled air between the freezer and lower compartment using evaporator fans, heaters, timers, and electronic dampers. When one of these components fails, the freezer may work normally while the lower section turns warm. We diagnose both cooling-airflow and defrost circuits to restore balanced cooling.',
    commonProblems: [
      'Freezer working properly but lower fridge staying warm',
      'Ice sheet forming behind the freezer back panel',
      'Noisy evaporator fan or fan stopping completely',
      'Water pooling inside the vegetable crisper drawer',
    ],
  },
  {
    id: 'side-by-side-repair',
    number: '06',
    title: 'Side-by-Side Refrigerator Repair',
    shortTitle: 'Side-by-Side Repair',
    image: IMAGES.doubleDoor,
    alt: 'Large side-by-side stainless steel refrigerator in a bright contemporary kitchen',
    summary:
      'Diagnostic care for larger side-by-side refrigerators with multi-flow vents, digital displays, and dual compartments.',
    description:
      'Side-by-side refrigerators combine high storage capacity with electronic sensors, dual airflow paths, and inverter controls. Because these systems are interconnected, a fault in a damper motor, display control board, or door switch can trigger uneven temperatures or error codes. Call to share your model details and symptom before a visit.',
    commonProblems: [
      'Error codes or blinking lights on the front display panel',
      'Temperature imbalance between left freezer and right fridge',
      'Door alarm sounding even when doors appear shut',
      'Slow cooling after power outages or voltage swings',
    ],
  },
  {
    id: 'electrical-repair',
    number: '07',
    title: 'Refrigerator Electrical Repair',
    shortTitle: 'Electrical Repair',
    image: IMAGES.electricalRepair,
    alt: 'Technician testing a refrigerator electronic PCB control board with a digital multimeter',
    summary:
      'Careful testing for PCB control boards, power cords, wiring faults, interior lighting, relays, and thermostats.',
    description:
      'Power fluctuations and everyday wear can affect a refrigerator’s internal wiring, relay switches, thermostats, and main PCB control board. Electrical issues can prevent the appliance from turning on at all or cause erratic cooling cycles. We test live voltage paths and control components systematically to keep repairs safe and accurate.',
    commonProblems: [
      'Refrigerator completely dead with no light or cooling',
      'Frequent tripping of power switch or circuit breaker',
      'Control board or inverter PCB showing no response',
      'Interior bulb, door switch, or sensors failing',
    ],
    homeFeatured: true,
  },
  {
    id: 'maintenance',
    number: '08',
    title: 'Refrigerator Maintenance',
    shortTitle: 'Preventive Maintenance',
    image: IMAGES.aboutToolkit,
    alt: 'Precision refrigerator maintenance equipment ready for routine cooling checkup',
    summary:
      'Routine coil cleaning, gasket inspection, drainage clearing, and performance checks to help avoid sudden breakdowns.',
    description:
      'Dust on condenser coils, partially clogged defrost drains, and weak door seals force refrigerators to work harder than necessary—especially during warm Delhi summers. Periodic maintenance checks help keep airflow open, catch minor wear early, and support steady daily cooling across residential refrigerators and commercial cooling units.',
    commonProblems: [
      'Dust-covered condenser coils reducing heat release',
      'Unpleasant odor from blocked drain tray or water pipe',
      'Minor door seal gaps letting warm room air enter',
      'Reduced cooling efficiency during peak summer heat',
    ],
  },
];

export interface BrandItem {
  name: string;
  tagline: string;
  note: string;
  commonFocus: string[];
}

export const SUPPORTED_BRANDS: BrandItem[] = [
  {
    name: 'All Major Brands',
    tagline: 'Independent Multi-Brand Repair',
    note: 'Independent inspection and repair work for residential refrigerators across all major brands in Delhi, without manufacturer affiliation.',
    commonFocus: ['Cooling imbalance', 'Frost-free defrost issues', 'Display / PCB diagnostics'],
  },
  {
    name: 'Inverter Refrigerators',
    tagline: 'Variable-Speed Compressor & PCB Units',
    note: 'Repair support for inverter residential refrigerators with cooling problems, gas pressure checks, door gasket wear, fan motors, and compressor starting faults.',
    commonFocus: ['Gas leak & refilling', 'Compressor relay faults', 'Evaporator fan noise'],
  },
  {
    name: 'Direct-Cool Units',
    tagline: 'Compact & Standard Household Fridges',
    note: 'Practical troubleshooting for direct-cool residential refrigerators experiencing weak cooling, excessive ice buildup, thermostat trouble, or water leakage.',
    commonFocus: ['Thermostat faults', 'Drain line blockage', 'Door seal inspection'],
  },
  {
    name: 'Frost-Free Multi-Door',
    tagline: 'Double Door & Triple Door Models',
    note: 'Inspection and repair assistance for frost-free residential refrigerators with cooling drops, electrical issues, loud operation, or defrost problems.',
    commonFocus: ['Defrost heater checks', 'Air damper faults', 'Cooling coil inspection'],
  },
  {
    name: 'Side-by-Side & Bottom-Mount',
    tagline: 'Large-Capacity Family Refrigerators',
    note: 'Help with high-capacity residential refrigerators facing airflow issues, sensor faults, compressor checks, refrigerant refilling, and routine maintenance.',
    commonFocus: ['Bottom freezer cooling', 'Sensor & damper checks', 'Low refrigerant diagnosis'],
  },
  {
    name: 'Commercial Cooling Units',
    tagline: 'Office, Shop & Light Commercial Fridges',
    note: 'Call to discuss cooling problems, power fluctuations, PCB inspection, gasket wear, and general upkeep for commercial cooling units in Delhi.',
    commonFocus: ['PCB / wiring inspection', 'Cooling fluctuation', 'Preventive maintenance'],
  },
];

export type FridgeTypeKey =
  | 'single-door'
  | 'double-door'
  | 'triple-door'
  | 'side-by-side'
  | 'frost-free'
  | 'direct-cool';

export interface FridgeTypeItem {
  key: FridgeTypeKey;
  title: string;
  summary: string;
  typicalIssues: string[];
}

export const FRIDGE_TYPES: FridgeTypeItem[] = [
  {
    key: 'single-door',
    title: 'Single Door Refrigerators',
    summary:
      'Compact upright units suited for smaller households, studios, and offices, typically using direct-cool airflow.',
    typicalIssues: ['Thick freezer frost layer', 'Loose door gasket', 'Faulty thermostat switch'],
  },
  {
    key: 'double-door',
    title: 'Double Door Refrigerators',
    summary:
      'Two-compartment units separating the freezer and fresh-food cabinet for everyday family storage.',
    typicalIssues: ['Warm lower compartment', 'Blocked air damper', 'Defrost heater failure'],
  },
  {
    key: 'triple-door',
    title: 'Triple Door Refrigerators',
    summary:
      'Three-zone layouts offering a separate vegetable or convertible compartment alongside freezer and main shelves.',
    typicalIssues: ['Uneven zone temperatures', 'Sensor calibration errors', 'Drainage tray overflow'],
  },
  {
    key: 'side-by-side',
    title: 'Side-by-Side Refrigerators',
    summary:
      'Wide twin-door models with vertical freezer and refrigerator sections and electronic display controls.',
    typicalIssues: ['Panel error codes', 'Dual-airflow imbalance', 'Door alignment & seal gaps'],
  },
  {
    key: 'frost-free',
    title: 'Frost-Free Refrigerators',
    summary:
      'Auto-defrost systems using fans, heaters, and timers to circulate cold air without manual ice clearing.',
    typicalIssues: ['Evaporator fan failure', 'Ice behind rear liner', 'Bimetal / defrost sensor fault'],
  },
  {
    key: 'direct-cool',
    title: 'Direct Cool Refrigerators',
    summary:
      'Simple natural-convection cooling models valued for lower power draw and straightforward controls.',
    typicalIssues: ['Manual defrost overflow', 'Choked drain pipe', 'Cooling gas leakage'],
  },
];

export interface CommonProblemItem {
  number: string;
  title: string;
  description: string;
}

export const COMMON_PROBLEMS: CommonProblemItem[] = [
  {
    number: '01',
    title: 'Refrigerator Not Cooling Properly',
    description:
      'Airflow blockages, dirty condenser coils, faulty fans, or low refrigerant can keep shelves warmer than safe storage levels.',
  },
  {
    number: '02',
    title: 'Excessive Frost or Ice Buildup',
    description:
      'A worn rubber gasket, open door alarm issue, or failed defrost heater quickly causes thick frost that restricts cold air.',
  },
  {
    number: '03',
    title: 'Water Leaking Inside or Underneath',
    description:
      'Blocked defrost drain tubes, cracked drain pans, or heavy condensation often lead to puddles below the vegetable drawer or floor.',
  },
  {
    number: '04',
    title: 'Unusual Clicking or Humming Noise',
    description:
      'Loud buzzing, clicking relays, or vibrating fan blades point to mounting, fan motor, or compressor start-circuit trouble.',
  },
  {
    number: '05',
    title: 'Fridge Not Switching On',
    description:
      'Tripped relays, damaged power cords, blown fuses, or PCB failures can stop lights and cooling altogether.',
  },
  {
    number: '06',
    title: 'Bad Odor or Spoiling Groceries',
    description:
      'Inconsistent temperatures and stagnant moisture inside blocked drainage channels affect freshness and hygiene.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Direct Phone Assistance',
    description:
      'Speak directly on 7042954877 to explain your refrigerator problem without going through confusing forms or automated queues.',
  },
  {
    number: '02',
    title: 'Clear Problem Explanation',
    description:
      'Issues are explained in straightforward language—cooling faults, gas leaks, relay parts, or electrical errors—so you know what needs attention before repair work begins.',
  },
  {
    number: '03',
    title: 'Support for All Major Fridge Types',
    description:
      'Independent repair assistance is available across single door, double door, triple door, side-by-side, frost-free, direct-cool, and commercial cooling units.',
  },
  {
    number: '04',
    title: 'Practical Maintenance Focus',
    description:
      'Along with breakdown repair, routine coil, seal, and cooling checks help keep your refrigerator running steadily.',
  },
];

export const BOOKING_STEPS = [
  {
    step: 'Step 1',
    title: 'Call 7042954877',
    description: 'Reach Iceland Refrigeration directly by phone and share your refrigerator model type and cooling system.',
  },
  {
    step: 'Step 2',
    title: 'Describe the Symptom',
    description: 'Tell us whether the fridge is not cooling, leaking water, making noise, icing up, or failing to turn on.',
  },
  {
    step: 'Step 3',
    title: 'Confirm Your Delhi Area',
    description: 'Share your locality in Delhi so we can confirm technician availability and arrange a convenient visit time.',
  },
  {
    step: 'Step 4',
    title: 'Inspection & Repair Guidance',
    description: 'Your appliance is checked on-site to identify the fault and discuss the repair work needed before proceeding.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  link?: {
    label: string;
    path: PagePath;
  };
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How much does refrigerator repair cost in Delhi?',
    answer:
      'Repair cost depends on the exact fault, your refrigerator model, and whether any replacement component or gas work is required. We do not quote blind fixed prices before inspection. Call 7042954877 to describe the issue and discuss inspection details clearly.',
    link: { label: 'Contact us by phone', path: '/contact-us/' },
  },
  {
    question: 'Why is my refrigerator not cooling?',
    answer:
      'Common reasons include blocked airflow vents, dirty condenser coils, a faulty thermostat or sensor, a worn door seal, a failing evaporator fan, electrical relay trouble, or low refrigerant due to a leak. An inspection identifies the exact cause before work starts.',
    link: { label: 'Explore cooling repair', path: '/refrigerator-repair-services/' },
  },
  {
    question: 'Why is my freezer not freezing?',
    answer:
      'When the freezer fails to freeze food properly, possible causes include heavy frost blocking the coil, low refrigerant gas, a weak compressor, a faulty fan motor, or a door gasket that is not closing tightly. Share your fridge type when you call for guidance.',
    link: { label: 'View refrigerator repairs', path: '/refrigerator-repair-services/' },
  },
  {
    question: 'How do I know if my fridge compressor is faulty?',
    answer:
      'Warning signs include repeated clicking every few minutes, loud humming or rattling from the back panel, excessive heat around the lower rear cabinet, or the fridge running without cooling. Sometimes the external start relay or overload protector is at fault rather than the compressor itself.',
    link: { label: 'Learn about compressor repair', path: '/refrigerator-repair-services/' },
  },
  {
    question: 'When does a refrigerator need gas filling?',
    answer:
      'Refrigerant runs inside a closed sealed loop and does not simply run out during normal use. Gas filling is generally needed only when a leak has lowered system pressure—often shown by continuous running with weak cooling or uneven frost. Leak checking should always come before recharging gas.',
    link: { label: 'See gas filling details', path: '/refrigerator-repair-services/' },
  },
  {
    question: 'Can a refrigerator be repaired at home?',
    answer:
      'Many common refrigerator faults—such as cooling problems, thermostat swaps, sensor issues, fan motors, drainage blockages, and minor electrical checks—can often be inspected and addressed at home in Delhi. More involved repairs are discussed after checking the unit.',
  },
  {
    question: 'How long does refrigerator repair take?',
    answer:
      'Repair duration varies depending on the fault type, model design, and whether a replacement component is needed. Simple checks take less time than leak tracing or control board testing. Call 7042954877 to discuss your symptom and expected inspection steps.',
  },
  {
    question: 'Do you repair single-door refrigerators?',
    answer:
      'Yes. We assist with direct-cool single door refrigerators experiencing heavy freezer frost, thermostat issues, water leakage, worn rubber gaskets, or weak cooling.',
    link: { label: 'View single door & fridge types', path: '/refrigerator-brands-types/' },
  },
  {
    question: 'Do you repair double-door refrigerators?',
    answer:
      'Yes. We provide independent repair assistance for frost-free double door refrigerators including warm lower-compartment issues, defrost heaters, evaporator fans, air dampers, and sensors.',
    link: { label: 'Explore models & door types', path: '/refrigerator-brands-types/' },
  },
  {
    question: 'Do you provide refrigerator maintenance?',
    answer:
      'Yes. Preventive maintenance checks cover condenser coil dust clearing, drain pipe inspection, door seal checks, and general airflow assessment—especially helpful ahead of warm Delhi summers.',
    link: { label: 'See maintenance details', path: '/refrigerator-repair-services/' },
  },
  {
    question: 'How can I book a refrigerator repair?',
    answer:
      'Call Iceland Refrigeration on 7042954877. Tell us your refrigerator door style, the main symptom you notice, and your locality in Delhi to confirm repair availability.',
  },
  {
    question: 'How can I contact Iceland Refrigeration?',
    answer:
      'You can reach us directly at 7042954877 (+91 7042954877) by tapping any call button on this website, or visit our Contact Us page to prepare a quick enquiry summary before calling.',
    link: { label: 'Go to Contact Us', path: '/contact-us/' },
  },
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: 'What does Iceland Refrigeration specialize in?',
    answer:
      'We are an independent provider focused specifically on refrigerator repair and maintenance assistance in Delhi, including cooling troubleshooting, gas filling checks, compressor testing, electrical diagnostics, and preventive upkeep.',
    link: { label: 'Explore all repairs', path: '/refrigerator-repair-services/' },
  },
  {
    question: 'Where is Iceland Refrigeration located?',
    answer:
      'We assist customers in Delhi, India. Call 7042954877 and share your Delhi locality so we can confirm whether a technician visit can be arranged for your area.',
  },
  {
    question: 'How do you handle diagnosis before recommending a repair?',
    answer:
      'Every appliance is checked based on its actual symptoms—cooling path, airflow, seals, relay, or wiring—so the problem can be explained clearly in plain language before proceeding.',
  },
  {
    question: 'Which refrigerator models can I call about?',
    answer:
      'You can contact us for all major brands, residential refrigerators, and light commercial cooling units in Delhi. As an independent repair provider, we are not affiliated with any manufacturer.',
    link: { label: 'View refrigerator types', path: '/refrigerator-brands-types/' },
  },
  {
    question: 'Can I call just to ask about a refrigerator symptom?',
    answer:
      'Yes. Feel free to call 7042954877 to describe unusual noise, water leakage, frost buildup, or cooling trouble before scheduling an inspection.',
  },
  {
    question: 'How can I share honest feedback after a repair?',
    answer:
      'After a repair visit, you are welcome to share honest feedback about your experience on our Google Business Profile once it is linked, or speak with us directly by phone.',
    link: { label: 'Visit Contact Us', path: '/contact-us/' },
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    question: 'What refrigerator repairs do you offer in Delhi?',
    answer:
      'Our eight repair areas cover cooling repair, gas filling and leak checking, compressor repair, single door repair, double door repair, side-by-side repair, electrical and PCB repair, and routine preventive maintenance.',
  },
  {
    question: 'Why does a double door fridge cool in the freezer but not below?',
    answer:
      'In frost-free models, chilled air moves from the freezer to the lower cabinet through vents and a damper. Frost buildup, a stuck damper, a failed evaporator fan, or a faulty defrost heater commonly causes this issue.',
  },
  {
    question: 'Should I refill refrigerator gas without checking for leaks?',
    answer:
      'No. Refilling gas without finding and addressing a leak usually results in cooling loss returning. Pressure testing and joint checks should come before charging refrigerant.',
  },
  {
    question: 'What electrical faults happen most often in refrigerators?',
    answer:
      'Common electrical faults include worn start relays, faulty thermostats or temperature sensors, damaged power cords, tripped overload protectors, failed door switches, and control PCB errors after voltage fluctuations.',
  },
  {
    question: 'Why is water leaking under my vegetable crisper drawer?',
    answer:
      'A clogged defrost drain tube is one of the most frequent causes. Clearing the blocked drain channel and checking the rear drip tray usually helps prevent repeated pooling.',
  },
  {
    question: 'How often should condenser coils and gaskets be checked?',
    answer:
      'Checking accessible coils for dust and wiping rubber door seals periodically—especially before peak summer heat in Delhi—helps support steady cooling and smooth airflow.',
  },
  {
    question: 'Can side-by-side refrigerators be inspected at home?',
    answer:
      'Yes, call 7042954877 with your side-by-side model type and any display error code or cooling symptom so we can advise on inspection.',
    link: { label: 'View fridge types', path: '/refrigerator-brands-types/' },
  },
  {
    question: 'Do you repair both mechanical and cooling problems in one visit?',
    answer:
      'Where possible, the full inspection covers cooling, seals, drainage, and electrical checks together. Call to describe all symptoms beforehand so the visit is properly prepared.',
  },
];

export const BRANDS_FAQS: FaqItem[] = [
  {
    question: 'Which refrigerator brands do you repair in Delhi?',
    answer:
      'As an independent repair provider, we assist with all major brands of residential refrigerators and commercial cooling units. Call 7042954877 with your specific model details to confirm.',
  },
  {
    question: 'Are you affiliated with any refrigerator manufacturer?',
    answer:
      'No. Iceland Refrigeration is an independent local refrigerator repair and maintenance provider operating in Delhi, India. We are not affiliated with, endorsed by, or acting on behalf of any appliance brand.',
  },
  {
    question: 'Do you handle both frost-free and direct-cool refrigerators?',
    answer:
      'Yes. We assist with direct-cool single door units as well as frost-free double door, triple door, and side-by-side refrigerators.',
  },
  {
    question: 'What problems are common in inverter refrigerators?',
    answer:
      'Inverter models can experience cooling imbalance, blinking PCB indicator codes, voltage-related board faults, sensor errors, or fan noise. Careful testing isolates whether the board, sensor, or mechanical system needs attention.',
  },
  {
    question: 'What details should I share when I call about a repair?',
    answer:
      'Share the approximate door type (single, double, triple, or side-by-side), whether it is frost-free or direct-cool, the symptom you notice, and your Delhi locality.',
  },
  {
    question: 'Do triple door refrigerators need different cooling checks?',
    answer:
      'Triple door models separate cooling zones for the freezer, fresh food, and vegetable drawer. Uneven temperatures often involve airflow dampers, seals, or sensors serving each zone.',
    link: { label: 'Explore cooling repairs', path: '/refrigerator-repair-services/' },
  },
  {
    question: 'Can you help with older single door models still running in Delhi homes?',
    answer:
      'Yes, call 7042954877 to explain the fault. Basic issues such as thermostat trouble, door gasket wear, drainage leaks, or cooling checks can be discussed after understanding the model condition.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'What is the phone number for Iceland Refrigeration?',
    answer:
      'You can call us directly on 7042954877 (international format: +91 7042954877). Tapping any call button on this website opens your phone dialer directly.',
  },
  {
    question: 'Are business hours fixed or should I call to check availability?',
    answer:
      'Please call 7042954877 directly to confirm current business hours and technician availability for your Delhi locality.',
  },
  {
    question: 'Which areas of Delhi can I call from to check coverage?',
    answer:
      'We cover Delhi, India. Customers across areas such as Rohini, Pitampura, Shalimar Bagh, Ashok Vihar, Model Town, Punjabi Bagh, Karol Bagh, Janakpuri, Dwarka, Laxmi Nagar, Preet Vihar, and South Delhi can call to confirm current visit availability.',
  },
  {
    question: 'Can I prepare an enquiry online if I cannot call right away?',
    answer:
      'Yes. Use the enquiry summary form on this page to note your name, phone number, fridge type, and problem description. You can copy those details or call 7042954877 directly.',
  },
  {
    question: 'What should I check before calling a fridge technician?',
    answer:
      'Check that the power socket works, note the door style and approximate age, and observe whether the interior light turns on or if any clicking sound comes from the back panel. This helps speed up phone troubleshooting.',
  },
  {
    question: 'Is there a street address listed on this website?',
    answer:
      'We currently operate as an independent Delhi-based repair provider reachable at 7042954877 and do not publish an unverified street address online. Call directly to discuss your repair enquiry.',
  },
];
