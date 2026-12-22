import { IMAGES, PagePath } from './siteData';

export interface GuideSection {
  heading: string;
  body: string;
}

export interface KnowledgeArticle {
  id: string;
  number: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  relatedServicePath: PagePath;
  relatedServiceLabel: string;
  sections: GuideSection[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'reasons-not-cooling',
    number: '01',
    title: '10 Common Reasons Why Your Refrigerator Is Not Cooling',
    excerpt:
      'A clear checklist covering power supply, thermostat settings, airflow vents, condenser coils, door gaskets, and cooling components.',
    image: IMAGES.heroFridgeRepair,
    alt: 'Technician inspecting cooling airflow inside a modern refrigerator in Delhi',
    relatedServicePath: '/refrigerator-repair-services/',
    relatedServiceLabel: 'Explore Cooling Repair',
    sections: [
      {
        heading: 'Quick Checks You Can Do First',
        body: 'Before assuming a major fault, confirm the wall socket has steady power, the temperature dial has not been bumped to a warmer setting, and large containers are not blocking the interior air vents inside the freezer or fresh-food section.',
      },
      {
        heading: 'Airflow, Coil & Seal Issues',
        body: 'Dusty condenser coils at the back or bottom prevent heat from escaping, forcing longer run cycles. A loose rubber door gasket lets warm kitchen air enter continuously. In frost-free units, a failed defrost heater or evaporator fan can block chilled air from reaching lower shelves.',
      },
      {
        heading: 'Mechanical & Electrical Faults',
        body: 'Other common causes include a faulty thermostat or temperature sensor, clicking start relay, weak compressor, clogged capillary or drain line, control PCB trouble, or refrigerant gas loss from a cooling-line leak. A step-by-step inspection identifies the exact issue before any repair is done.',
      },
    ],
  },
  {
    id: 'when-check-compressor',
    number: '02',
    title: 'When Should You Get Your Refrigerator Compressor Checked?',
    excerpt:
      'Spot the early signs of compressor relay faults, overheating, clicking noises, and weak cooling before food spoils.',
    image: IMAGES.compressorRepair,
    alt: 'Refrigerator compressor unit and copper cooling lines being tested with a digital meter',
    relatedServicePath: '/refrigerator-repair-services/',
    relatedServiceLabel: 'Explore Compressor Repair',
    sections: [
      {
        heading: 'Clicking Sounds and Short Cycling',
        body: 'If you hear a sharp click every few minutes from behind the fridge and the compressor stops quickly, the overload protector or start relay may be tripping—often due to voltage stress or internal motor strain.',
      },
      {
        heading: 'Excessive Heat or Loud Vibration',
        body: 'A fridge compressor naturally feels warm during normal cooling, but intense heat, burning odor, rattling, or loud humming indicate it is time for a qualified refrigerator technician check rather than leaving it running unchecked.',
      },
      {
        heading: 'Not Every Failure Needs a New Compressor',
        body: 'Many start-up problems turn out to be a smaller external part such as the relay or capacitor. Proper electrical testing helps avoid unnecessary replacements.',
      },
    ],
  },
  {
    id: 'gas-filling-misconceptions',
    number: '03',
    title: 'Refrigerator Gas Filling: Common Signs and Misconceptions',
    excerpt:
      'Why refrigerant does not simply "run out", why leak checking matters first, and what signs suggest low gas pressure.',
    image: IMAGES.gasFilling,
    alt: 'Technician attaching manifold pressure gauges to a refrigerator copper charging line',
    relatedServicePath: '/refrigerator-repair-services/',
    relatedServiceLabel: 'Explore Gas Filling',
    sections: [
      {
        heading: 'Refrigerant Works in a Sealed Loop',
        body: 'A refrigerator does not burn or consume gas like fuel. In a healthy sealed system, refrigerant stays inside for years. If levels drop, there is usually a pinhole leak, cracked brazed joint, or damaged pipe.',
      },
      {
        heading: 'Signs Pointing Toward Low Gas',
        body: 'Continuous running with minimal cooling, uneven frost on only one small edge of the evaporator coil, and warm condenser pipes despite an active compressor are typical signs that pressure should be checked.',
      },
      {
        heading: 'Why Leak Testing Comes First',
        body: 'Topping up refrigerant without finding and sealing a leak causes cooling to drop again later. Always ask for a leak and pressure inspection before agreeing to gas refilling.',
      },
    ],
  },
  {
    id: 'delhi-summer-maintenance',
    number: '04',
    title: 'How to Maintain a Refrigerator During Delhi Summers',
    excerpt:
      'Practical care habits to help your fridge handle high ambient room temperatures across Delhi homes without unnecessary strain.',
    image: IMAGES.aboutToolkit,
    alt: 'Clean refrigerator maintenance toolkit beside a brushed stainless steel refrigerator',
    relatedServicePath: '/refrigerator-repair-services/',
    relatedServiceLabel: 'Explore Maintenance',
    sections: [
      {
        heading: 'Give Your Fridge Breathing Space',
        body: 'During peak Delhi heat, kitchens run much warmer. Leave clear ventilation space behind and beside the refrigerator cabinet so condenser heat escapes smoothly, and keep it away from direct stove heat or sunlight.',
      },
      {
        heading: 'Clean Coils and Check Door Seals',
        body: 'Power off and unplug the refrigerator before gently dusting accessible rear condenser coils. Wipe rubber door gaskets with a mild damp cloth so crumbs and grease do not break the airtight seal.',
      },
      {
        heading: 'Avoid Overloading and Frequent Door Opening',
        body: 'Let hot food cool to room temperature before refrigerating it, avoid blocking interior vents with tightly packed boxes, and consider a voltage stabilizer if your locality experiences voltage swings.',
      },
    ],
  },
  {
    id: 'single-vs-double-door',
    number: '05',
    title: 'Single Door vs Double Door Refrigerator Maintenance',
    excerpt:
      'Key upkeep differences between direct-cool single door fridges and frost-free double door refrigerators.',
    image: IMAGES.doubleDoor,
    alt: 'Modern double-door stainless steel refrigerator inside a bright minimalist kitchen',
    relatedServicePath: '/refrigerator-brands-types/',
    relatedServiceLabel: 'Compare Fridge Types',
    sections: [
      {
        heading: 'Single Door (Direct Cool) Care',
        body: 'Single door refrigerators usually need regular manual or push-button defrosting once thick frost forms inside the freezer box. Keep the drain outlet behind the vegetable area clean and avoid prying ice with sharp objects that can puncture cooling lines.',
      },
      {
        heading: 'Double Door (Frost-Free) Care',
        body: 'Frost-free double door models rely on internal fans, heaters, and air dampers to distribute cold air evenly. Keep interior return vents uncovered and watch for unusual fan noises or warm lower shelves.',
      },
      {
        heading: 'When Maintenance Turns Into Repair',
        body: 'If you notice repeated water pooling, persistent odor from clogged drains, or recurring frost sheets along the freezer back wall, schedule a professional inspection before parts wear further.',
      },
    ],
  },
  {
    id: 'why-water-leaks',
    number: '06',
    title: 'Why Does Water Leak From a Refrigerator?',
    excerpt:
      'Understand the common causes of puddles inside the vegetable drawer or underneath your refrigerator cabinet.',
    image: IMAGES.heroFridgeRepair,
    alt: 'Refrigerator interior inspection to trace cooling drainage and condensation',
    relatedServicePath: '/refrigerator-repair-services/',
    relatedServiceLabel: 'Explore Cooling & Leak Repair',
    sections: [
      {
        heading: 'Blocked Defrost Drain Tube',
        body: 'The most frequent reason for water collecting inside the fridge or beneath the crisper tray is a clogged defrost drain hole. Food particles or ice plug the narrow pipe, forcing meltwater to spill forward.',
      },
      {
        heading: 'Damaged Drain Pan or Excess Condensation',
        body: 'If water appears on the kitchen floor beneath the back panel, the rear drip tray may be cracked or misaligned. Torn door gaskets also introduce humid air that condenses into extra water inside the cabin.',
      },
      {
        heading: 'Simple Safety Step',
        body: 'Unplug the unit before wiping pooled water around the floor or lower rear electrical zone. If leakage returns quickly, have the drainage line and seals inspected.',
      },
    ],
  },
  {
    id: 'improve-cooling-performance',
    number: '07',
    title: 'How to Improve Refrigerator Cooling Performance',
    excerpt:
      'Everyday adjustments that help household refrigerators stay evenly cold and reduce unnecessary workload.',
    image: IMAGES.doubleDoor,
    alt: 'Properly spaced shelves inside a clean double-door refrigerator for smooth airflow',
    relatedServicePath: '/refrigerator-repair-services/',
    relatedServiceLabel: 'Explore Preventive Maintenance',
    sections: [
      {
        heading: 'Balanced Storage and Airflow',
        body: 'Cold air needs space to circulate between shelves. Keep food neatly spaced away from back-wall vents and maintain sensible thermostat settings instead of forcing maximum cold year-round.',
      },
      {
        heading: 'Inspect Door Closure Regularly',
        body: 'Place a thin slip of paper inside the closed door gasket and gently pull it out. If it slides with zero resistance in several spots, the rubber seal may need cleaning, adjustment, or replacement.',
      },
      {
        heading: 'Keep Coils Clear of Dust',
        body: 'Clean floor dust from beneath the refrigerator and around ventilation grilles periodically to keep airflow smooth and help prevent overheating.',
      },
    ],
  },
  {
    id: 'repair-or-replace',
    number: '08',
    title: 'When Should You Repair or Replace Your Refrigerator?',
    excerpt:
      'A practical decision framework comparing fault severity, parts condition, energy use, and everyday reliability.',
    image: IMAGES.electricalRepair,
    alt: 'Technician inspecting an electronic refrigerator PCB control board with a multimeter',
    relatedServicePath: '/contact-us/',
    relatedServiceLabel: 'Call to Discuss Your Fridge',
    sections: [
      {
        heading: 'When Repair Usually Makes Sense',
        body: 'Minor issues such as a faulty thermostat, clogged drain pipe, worn door gasket, damaged fan motor, start relay, or single sensor fault are generally worth repairing when the cabinet and cooling structure are otherwise in good shape.',
      },
      {
        heading: 'When Replacement Deserves Consideration',
        body: 'If a refrigerator suffers severe cabinet rust, repeated internal coil leaks, failing insulation around the doors, or multiple major component failures at the same time, upgrading may offer better long-term reliability.',
      },
      {
        heading: 'Start With an Accurate Diagnosis',
        body: 'Before deciding, get the actual fault identified clearly so you can compare the repair requirement with the condition of your existing refrigerator.',
      },
    ],
  },
];

export const POTENTIAL_DELHI_AREAS = [
  'Rohini',
  'Pitampura',
  'Shalimar Bagh',
  'Ashok Vihar',
  'Model Town',
  'Jahangirpuri',
  'Mukherjee Nagar',
  'Civil Lines',
  'Punjabi Bagh',
  'Karol Bagh',
  'Janakpuri',
  'Dwarka',
  'Laxmi Nagar',
  'Preet Vihar',
  'South Delhi',
];
