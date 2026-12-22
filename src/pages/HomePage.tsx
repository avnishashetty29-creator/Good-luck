import { ArrowRight, CheckCircle2, Phone, Wrench } from 'lucide-react';
import {
  BOOKING_STEPS,
  COMMON_PROBLEMS,
  HOME_FAQS,
  IMAGES,
  PagePath,
  SITE,
  WHY_CHOOSE_POINTS,
} from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { SiteImage } from '../components/SiteImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCallBand } from '../components/FinalCallBand';
import { KnowledgeGuidesSection } from '../components/KnowledgeGuidesSection';
import { trackCallClick } from '../utils/tracking';

interface HomePageProps {
  onNavigate: (path: PagePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, path: PagePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="page-enter">
      <SeoHead path="/" faqs={HOME_FAQS} />

      {/* HERO SECTION */}
      <section className="relative bg-[#092B59] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SiteImage
            src={IMAGES.heroFridgeRepair}
            alt="Technician inspecting cooling system inside a modern stainless steel refrigerator in Delhi"
            className="w-full h-full object-cover object-right"
            priority
            fallbackTitle="Iceland Refrigeration — Delhi"
          />
          <div className="absolute inset-0 hero-navy-scrim" aria-hidden="true" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#BFD9FA] mb-4">
              Delhi, India · Independent Refrigerator Repair Provider
            </p>
            <h1 className="font-display text-[36px] sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight text-white">
              Refrigerator Repair in Delhi
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#EAF4FF] max-w-xl">
              Facing cooling trouble, water leakage, compressor noise, or electrical faults?
              Contact Iceland Refrigeration for independent repair and maintenance of all major
              brands, residential refrigerators, and commercial cooling units.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={SITE.phoneHref}
                onClick={() => trackCallClick('hero')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#0755C9] text-white font-display text-base font-bold hover:bg-[#2583E8] transition-colors shadow-lg shadow-black/25 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Call {SITE.phoneDisplay}</span>
              </a>
              <a
                href="/refrigerator-repair-services/"
                onClick={(e) => goTo(e, '/refrigerator-repair-services/')}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/25 text-white text-sm sm:text-base font-semibold hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <span>Explore Our Repairs</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK OVERVIEW STRIP */}
      <section className="bg-[#EAF4FF] border-b border-[#D8E6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { label: '01. Cooling Repair', note: 'Warm shelves & airflow issues' },
              { label: '02. Compressor Repair', note: 'Relay, clicking & overheating checks' },
              { label: '03. Gas Filling', note: 'Leak testing & refrigerant recharge' },
              { label: '04. Electrical Repair', note: 'PCB, thermostat & wiring faults' },
            ].map((item) => (
              <div key={item.label} className="border-t-2 border-[#0755C9] pt-3">
                <p className="font-display text-[15px] font-semibold text-[#092B59]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm text-[#334E72]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1. OUR REFRIGERATOR REPAIRS OVERVIEW */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">
                Our Refrigerator Repairs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#092B59]">
                Practical Fridge Repair and Maintenance Assistance
              </h2>
            </div>
            <a
              href="/refrigerator-repair-services/"
              onClick={(e) => goTo(e, '/refrigerator-repair-services/')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0755C9] hover:text-[#092B59] whitespace-nowrap shrink-0"
            >
              <span>View all 8 repair areas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="md:col-span-2 bg-[#F5F8FC] rounded-2xl border border-[#D8E6F7] overflow-hidden grid grid-cols-1 sm:grid-cols-2 items-stretch">
              <div className="aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden">
                <SiteImage
                  src={IMAGES.doubleDoor}
                  alt="Double-door stainless steel refrigerator inside a bright modern kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0755C9] mb-2">01 · Cooling & Airflow</p>
                  <h3 className="font-display text-2xl font-bold text-[#092B59]">
                    Residential Fridge Repair in Delhi
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#334E72]">
                    From sudden cooling loss to frost buildup and water leaks, we inspect the
                    cooling circuit, sensors, fan motor, and seals before advising the right repair.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={SITE.phoneHref}
                    onClick={() => trackCallClick('service_card', 'household_fridge_repair')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href="/refrigerator-repair-services/"
                    onClick={(e) => goTo(e, '/refrigerator-repair-services/')}
                    className="text-sm font-semibold text-[#092B59] hover:text-[#0755C9]"
                  >
                    Details
                  </a>
                </div>
              </div>
            </article>

            <article className="bg-white rounded-2xl border border-[#D8E6F7] p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#0755C9] mb-2">02 · Routine Care</p>
                <h3 className="font-display text-xl font-bold text-[#092B59]">
                  Preventive Maintenance
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#334E72]">
                  Keep condenser coils clean, drainage lines open, and door gaskets sealed tightly
                  to support steady cooling during warm Delhi weather.
                </p>
              </div>
              <a
                href={SITE.phoneHref}
                onClick={() => trackCallClick('service_card', 'preventive_maintenance')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0755C9] hover:text-[#092B59]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Book a checkup · {SITE.phoneDisplay}</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* 2. COMPRESSOR REPAIR */}
      <section className="py-16 sm:py-20 bg-frost-grid border-t border-b border-[#D8E6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#D8E6F7] aspect-[4/3] lg:h-full bg-white">
                <SiteImage
                  src={IMAGES.compressorRepair}
                  alt="Technician inspecting a refrigerator compressor and copper coils with a multimeter"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">02 · Compressor Repair</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
                Refrigerator Compressor Repair & Relay Checks
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#334E72]">
                If your refrigerator clicks repeatedly, vibrates loudly, or fails to cool even
                though the interior light works, the compressor or its start assembly may need
                testing. We check the start relay, overload protector, capacitor, and compressor
                operation before recommending a repair path.
              </p>
              <ul className="mt-5 space-y-2.5 text-[15px] text-[#092B59]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0755C9] shrink-0 mt-1" aria-hidden="true" />
                  <span>Clicking noise followed by compressor shut-off</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0755C9] shrink-0 mt-1" aria-hidden="true" />
                  <span>Overheating near the rear lower cabinet</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0755C9] shrink-0 mt-1" aria-hidden="true" />
                  <span>Humming, buzzing, or rattling compressor sounds</span>
                </li>
              </ul>
              <div className="mt-8">
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('service_section', 'compressor_repair')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call for Compressor Check · {SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REFRIGERATOR COOLING PROBLEMS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">
                03 · Cooling Troubleshooting
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
                Refrigerator Cooling Problems Diagnosed Clearly
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#334E72]">
                Poor cooling is one of the most common issues in any home kitchen. Sometimes the
                freezer stays cold while the lower fridge section warms up; other times both
                compartments fail to hold temperature. Inspecting airflow ducts, defrost heaters,
                evaporator fans, and thermostats helps pinpoint the actual cause.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('service_section', 'cooling_problems')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {SITE.phoneDisplay}</span>
                </a>
                <a
                  href="/refrigerator-repair-services/"
                  onClick={(e) => goTo(e, '/refrigerator-repair-services/')}
                  className="text-sm font-semibold text-[#0755C9] hover:text-[#092B59]"
                >
                  Explore cooling repair
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Fridge Warm, Freezer Cold',
                  desc: 'Often caused by iced-over vents, damper trouble, or a stopped evaporator fan.',
                },
                {
                  title: 'Food Freezing on Shelves',
                  desc: 'Typically tied to a faulty temperature sensor or thermostat dial control.',
                },
                {
                  title: 'Heavy Frost Accumulation',
                  desc: 'Air leaks from worn rubber gaskets or defrost heater failures build ice fast.',
                },
                {
                  title: 'Weak Summer Cooling',
                  desc: 'Dust-coated condenser coils or low refrigerant pressure slow heat release.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-6 rounded-xl bg-[#EAF4FF] border border-[#D8E6F7]"
                >
                  <h3 className="font-display text-base font-semibold text-[#092B59]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334E72]">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. REFRIGERATOR GAS FILLING */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-b border-[#D8E6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">04 · Gas Filling</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
                Refrigerator Gas Filling & Leak Checking
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#334E72]">
                Refrigerant circulates inside a sealed loop—it does not simply run out during
                normal use. When levels drop, checking pressure and inspecting lines for leaks
                first prevents repeat gas loss. We discuss findings clearly before performing
                any refrigerant recharge.
              </p>
              <div className="mt-8">
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('service_section', 'gas_filling')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Ask About Gas Filling · {SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden border border-[#D8E6F7] aspect-[4/3] lg:h-full bg-white">
                <SiteImage
                  src={IMAGES.gasFilling}
                  alt="Technician checking refrigerator refrigerant pressure with manifold gauges"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ELECTRICAL REPAIR */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#D8E6F7] aspect-[4/3] lg:h-full bg-white">
                <SiteImage
                  src={IMAGES.electricalRepair}
                  alt="Technician using a digital multimeter to test a refrigerator PCB circuit board"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">05 · Electrical Repair</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
                Electrical, PCB & Control Board Repair
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#334E72]">
                Voltage spikes and regular wear can damage thermostats, relays, door switches,
                interior wiring, or the main control PCB. When a refrigerator stops powering on
                or behaves unpredictably, careful electrical testing keeps repair safe and
                targeted.
              </p>
              <div className="mt-8">
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('service_section', 'electrical_repair')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SINGLE DOOR & DOUBLE DOOR REFRIGERATOR REPAIR */}
      <section className="py-16 sm:py-20 bg-[#092B59] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#9BCAFF] mb-2">
                Single & Double Door Support
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Single Door and Double Door Refrigerator Repair
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#CFE0F5]">
                Whether your kitchen uses a compact direct-cool single door fridge or a family
                frost-free double door model, our repair work covers the parts and airflow checks
                each design requires.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('service_section', 'single_double_door')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#2583E8] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {SITE.phoneDisplay}</span>
                </a>
                <a
                  href="/refrigerator-brands-types/"
                  onClick={(e) => goTo(e, '/refrigerator-brands-types/')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <span>Models & Fridge Types</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-7 rounded-2xl bg-white/8 border border-white/15">
                <Wrench className="w-6 h-6 text-[#9BCAFF] mb-4" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-white">
                  Single Door Fridge Repair
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFE0F5]">
                  Direct-cool thermostat checks, freezer box defrosting issues, door seal
                  replacement, drainage clearing, and gas leak inspection.
                </p>
              </div>
              <div className="p-7 rounded-2xl bg-white/8 border border-white/15">
                <Wrench className="w-6 h-6 text-[#9BCAFF] mb-4" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-white">
                  Double Door Fridge Repair
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFE0F5]">
                  Frost-free evaporator fan checks, defrost heater & timer faults, air damper
                  adjustment, sensor testing, and lower-compartment cooling repair.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE ICELAND REFRIGERATION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">
              Why Contact Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#092B59]">
              Why Choose Iceland Refrigeration?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {WHY_CHOOSE_POINTS.map((item) => (
              <div key={item.number} className="pt-6 border-t border-[#D8E6F7]">
                <span className="font-display text-sm font-bold text-[#0755C9] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#092B59]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#334E72]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COMMON REFRIGERATOR PROBLEMS */}
      <section className="py-16 sm:py-20 bg-frost-grid border-t border-b border-[#D8E6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">
                Symptoms to Watch For
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#092B59]">
                Common Refrigerator Problems We Assist With
              </h2>
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0755C9] hover:text-[#092B59] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Discuss your problem · {SITE.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMON_PROBLEMS.map((problem) => (
              <div
                key={problem.number}
                className="bg-white rounded-xl border border-[#D8E6F7] p-6"
              >
                <span className="text-xs font-bold text-[#0755C9] tabular-nums">
                  {problem.number}.
                </span>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-[#092B59]">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334E72]">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. HOW TO BOOK A REPAIR */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Simple Process</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#092B59]">
              How to Request a Repair
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BOOKING_STEPS.map((item) => (
              <div key={item.step} className="relative pt-4 border-t-2 border-[#0755C9]">
                <p className="text-xs font-semibold text-[#0755C9]">{item.step}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#092B59]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334E72]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Guides Preview */}
      <KnowledgeGuidesSection onNavigate={onNavigate} previewCount={4} />

      {/* 10. FAQ */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-[#D8E6F7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Questions & Answers</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={HOME_FAQS} onNavigate={onNavigate} />
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <FinalCallBand />
    </div>
  );
}
