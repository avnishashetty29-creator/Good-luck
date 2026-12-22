import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { ABOUT_FAQS, IMAGES, PagePath, SITE } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteImage } from '../components/SiteImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCallBand } from '../components/FinalCallBand';
import { trackCallClick } from '../utils/tracking';

interface AboutPageProps {
  onNavigate: (path: PagePath) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, path: PagePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="page-enter">
      <SeoHead path="/about-us/" faqs={ABOUT_FAQS} />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#092B59] via-[#0755C9] to-[#2583E8] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs currentLabel="About Us" onNavigate={onNavigate} light />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              About Iceland Refrigeration
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#EAF4FF]">
              Independent refrigerator repair and maintenance provider for residential
              refrigerators and commercial cooling units in Delhi, India. Reach us directly on{' '}
              {SITE.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">Who We Are</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
                Independent Local Help for Refrigerator Problems
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#334E72]">
                Iceland Refrigeration is an independent Delhi-based repair provider focused
                specifically on refrigerator repair and maintenance. When a fridge stops cooling or
                begins leaking water, everyday kitchen routines are disrupted right away. Our aim is
                to make it easy to speak directly with a repair technician contact, explain what is
                happening, and arrange practical inspection and repair work.
              </p>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#334E72]">
                We are not affiliated with or endorsed by any appliance manufacturer. We keep
                communication honest and straightforward—no exaggerated promises, just clear
                discussion of your refrigerator type, the symptoms you notice, and the repair steps
                needed.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#D8E6F7] aspect-[16/10] lg:h-full bg-[#F5F8FC]">
                <SiteImage
                  src={IMAGES.aboutToolkit}
                  alt="Neatly arranged refrigerator diagnostic tools beside a modern brushed steel refrigerator"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 sm:py-20 bg-[#EAF4FF] border-t border-b border-[#D8E6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Our Mission</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
              Keep Refrigerators Cooling Steadily
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#334E72]">
              Our mission is to provide straightforward refrigerator inspection, repair, and
              preventive maintenance in Delhi—helping customers address cooling faults, gas issues,
              compressor trouble, and electrical problems through direct, transparent communication.
            </p>
          </div>
        </div>
      </section>

      {/* Our Repairs */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">Our Repairs</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
                Focused Exclusively on Refrigerators
              </h2>
            </div>
            <a
              href="/refrigerator-repair-services/"
              onClick={(e) => goTo(e, '/refrigerator-repair-services/')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0755C9] hover:text-[#092B59] whitespace-nowrap"
            >
              <span>See detailed repair list</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              'Refrigerator Cooling Repair',
              'Refrigerator Gas Filling',
              'Compressor Repair & Checks',
              'Single Door Repair',
              'Double Door Repair',
              'Side-by-Side Repair',
              'Electrical & PCB Repair',
              'Preventive Maintenance',
            ].map((item, index) => (
              <div
                key={item}
                className="p-5 rounded-xl bg-[#F5F8FC] border border-[#D8E6F7]"
              >
                <span className="text-xs font-bold text-[#0755C9] tabular-nums">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <p className="mt-1.5 font-display text-[15px] font-semibold text-[#092B59]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 sm:py-20 bg-frost-grid border-t border-b border-[#D8E6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">
              Our Approach to Customer Support
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
              How We Work With Every Call
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                number: '01',
                title: 'Listen First',
                text: 'Every call begins by understanding your refrigerator type, cooling system, and exact symptom so nothing important is overlooked.',
              },
              {
                number: '02',
                title: 'Check Before Concluding',
                text: 'Rather than guessing over the phone, cooling loss, leaks, and electrical trouble are verified properly during inspection.',
              },
              {
                number: '03',
                title: 'Explain Clearly',
                text: 'You get a plain-language explanation of what fault was found and what repair or part attention is recommended.',
              },
            ].map((pillar) => (
              <div key={pillar.number} className="bg-white rounded-2xl border border-[#D8E6F7] p-7">
                <span className="font-display text-sm font-bold text-[#0755C9] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#092B59]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#334E72]">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When to Reach Out */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#0755C9] mb-2">
                When to Reach Out
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
                Why Customers Contact Us
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#334E72]">
                Whether you need troubleshooting or simply want to ask about a cooling symptom
                before deciding on a repair, feel free to call directly.
              </p>
              <a
                href={SITE.phoneHref}
                onClick={() => trackCallClick('service_section', 'about_contact')}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {SITE.phoneDisplay}</span>
              </a>
            </div>
            <div className="lg:col-span-7 divide-y divide-[#D8E6F7] border-t border-b border-[#D8E6F7]">
              {[
                'Your refrigerator is running continuously without reaching proper cooling.',
                'The freezer produces ice while the lower fresh-food compartment stays warm.',
                'Water collects under the vegetable drawer or leaks onto the kitchen floor.',
                'You hear clicking, loud humming, or rattling sounds from the back panel.',
                'Your fridge does not switch on after a power cut or voltage fluctuation.',
                'You want independent repair advice for residential refrigerators or commercial cooling units across all major brands.',
              ].map((line) => (
                <div key={line} className="py-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0755C9] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-[15px] text-[#092B59]">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Honest Feedback Section */}
      <section className="py-14 sm:py-16 bg-[#EAF4FF] border-t border-[#D8E6F7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0755C9] mb-2">
            Customer Feedback
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#092B59]">
            Share Your Honest Experience
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#334E72]">
            Honest customer feedback helps Delhi homeowners make informed decisions. After a repair
            visit from Iceland Refrigeration, you are welcome to share your review on our Google
            Business Profile once our profile link is connected—or let us know directly over the
            phone on{' '}
            <a
              href={SITE.phoneHref}
              onClick={() => trackCallClick('faq_section', 'about_feedback')}
              className="font-semibold text-[#0755C9] hover:underline tabular-nums"
            >
              {SITE.phoneDisplay}
            </a>
            . We do not post fabricated reviews or ratings.
          </p>
        </div>
      </section>

      {/* About FAQs */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-[#D8E6F7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Questions & Answers</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={ABOUT_FAQS} onNavigate={onNavigate} />
        </div>
      </section>

      <FinalCallBand
        heading="Talk to Iceland Refrigeration"
        description="Call 7042954877 to discuss your refrigerator issue and check repair availability in your area of Delhi."
      />
    </div>
  );
}
