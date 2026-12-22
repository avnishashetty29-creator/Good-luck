import { useState } from 'react';
import { Check, Copy, MapPin, Phone, Clock } from 'lucide-react';
import { CONTACT_FAQS, PagePath, SITE } from '../data/siteData';
import { POTENTIAL_DELHI_AREAS } from '../data/knowledgeData';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCallBand } from '../components/FinalCallBand';
import { trackCallClick } from '../utils/tracking';

interface ContactPageProps {
  onNavigate: (path: PagePath) => void;
}

interface SubmittedEnquiry {
  name: string;
  phone: string;
  fridgeType: string;
  problem: string;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [fridgeType, setFridgeType] = useState('Double Door Refrigerator');
  const [problem, setProblem] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Silent honeypot check against automated spam submissions
    if (honeypot.trim().length > 0) {
      return;
    }

    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const normalizedPhone =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly.length === 11 && digitsOnly.startsWith('0')
          ? digitsOnly.slice(1)
          : digitsOnly;
    const trimmedProblem = problem.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (trimmedProblem.length < 10) {
      setError('Please briefly describe your refrigerator problem (at least 10 characters).');
      return;
    }

    setSubmitted({
      name: trimmedName,
      phone: normalizedPhone,
      fridgeType,
      problem: trimmedProblem,
    });
    setCopied(false);
    setCopyFailed(false);
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    const text = `Iceland Refrigeration Repair Enquiry\nName: ${submitted.name}\nPhone: ${submitted.phone}\nRefrigerator Type: ${submitted.fridgeType}\nProblem: ${submitted.problem}`;
    setCopyFailed(false);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(helper);
        if (!ok) throw new Error('Copy unavailable');
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setPhone('');
    setProblem('');
    setError(null);
    setCopied(false);
    setCopyFailed(false);
    setHoneypot('');
  };

  return (
    <div className="page-enter">
      <SeoHead path="/contact-us/" faqs={CONTACT_FAQS} />

      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#092B59] via-[#0755C9] to-[#2583E8] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs currentLabel="Contact Us" onNavigate={onNavigate} light />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Contact Iceland Refrigeration in Delhi
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#EAF4FF]">
              The simplest way to discuss your refrigerator problem and confirm repair availability
              in Delhi is to call directly on {SITE.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Direct Contact Card */}
            <div className="lg:col-span-5 bg-[#EAF4FF] border border-[#D8E6F7] rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-[#0755C9] mb-3">
                  Direct Calling Line
                </p>
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('contact_card')}
                  className="block font-display text-4xl sm:text-[42px] font-bold tracking-tight text-[#092B59] hover:text-[#0755C9] transition-colors tabular-nums"
                >
                  {SITE.phoneDisplay}
                </a>
                <p className="mt-1 text-sm text-[#334E72] tabular-nums">
                  International format: {SITE.phoneIntl}
                </p>

                <a
                  href={SITE.phoneHref}
                  onClick={() => trackCallClick('contact_card')}
                  className="mt-7 w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#0755C9] text-white font-display text-base font-bold hover:bg-[#092B59] transition-colors shadow-sm"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Call {SITE.phoneDisplay}</span>
                </a>

                <div className="mt-9 pt-7 border-t border-[#C5DCF7] space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#0755C9] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="font-display text-sm font-semibold text-[#092B59]">
                        Delhi Coverage Area
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-[#334E72]">
                        {SITE.location}. Share your locality when you call so we can confirm
                        availability for your neighborhood before booking a visit.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#0755C9] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="font-display text-sm font-semibold text-[#092B59]">
                        Repair Hours & Availability
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-[#334E72]">
                        Please call {SITE.phoneDisplay} to confirm current business hours and
                        available inspection times.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-8 text-xs text-[#334E72]">
                Business Name: {SITE.name} (Independent Repair Provider)
              </p>
            </div>

            {/* Customer Enquiry Form */}
            <div className="lg:col-span-7 bg-[#F5F8FC] border border-[#D8E6F7] rounded-2xl p-8 sm:p-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#092B59]">
                Prepare a Repair Enquiry
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#334E72]">
                Organize your name, contact number, and refrigerator problem below. To confirm
                scheduling, please call {SITE.phoneDisplay} directly.
              </p>

              {submitted ? (
                <div
                  className="mt-7 bg-white rounded-xl border border-[#2583E8]/40 p-6 sm:p-7"
                  role="status"
                  aria-live="polite"
                >
                  <p className="text-sm font-semibold text-[#0755C9] mb-2">
                    Enquiry details ready
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#092B59]">
                    Thank you, {submitted.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334E72]">
                    Because this website connects you directly by phone, please tap below to call{' '}
                    <span className="font-semibold text-[#092B59] tabular-nums">
                      {SITE.phoneDisplay}
                    </span>{' '}
                    so we can assist you promptly. You can also copy your enquiry summary for
                    reference.
                  </p>

                  <dl className="mt-5 pt-4 border-t border-[#EAF4FF] space-y-2 text-sm">
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#092B59] shrink-0">Phone:</dt>
                      <dd className="text-[#334E72] tabular-nums">{submitted.phone}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#092B59] shrink-0">Fridge Type:</dt>
                      <dd className="text-[#334E72]">{submitted.fridgeType}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#092B59] shrink-0">Problem:</dt>
                      <dd className="text-[#334E72]">{submitted.problem}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={SITE.phoneHref}
                      onClick={() => trackCallClick('contact_form')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Call {SITE.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#EAF4FF] text-[#092B59] text-sm font-semibold hover:bg-[#D8E6F7] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#0755C9]" aria-hidden="true" />
                          <span>Copied Summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  </div>

                  {copyFailed && (
                    <p className="mt-3 text-xs text-[#092B59] bg-[#EAF4FF] rounded-lg px-3 py-2" role="alert">
                      Could not copy automatically on this browser. Please select the text above or call{' '}
                      <span className="font-semibold tabular-nums">{SITE.phoneDisplay}</span> directly.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 text-xs font-medium text-[#334E72] hover:text-[#0755C9] underline"
                  >
                    Edit or start a new enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {/* Honeypot field to block automated spam bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="enquiry-company">Leave this field blank</label>
                    <input
                      id="enquiry-company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-[#092B59] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#C5DCF7] text-sm text-[#092B59] placeholder:text-[#6B85A6] focus:border-[#0755C9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-semibold text-[#092B59] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        maxLength={15}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#C5DCF7] text-sm text-[#092B59] placeholder:text-[#6B85A6] focus:border-[#0755C9] focus:outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-sm font-semibold text-[#092B59] mb-1.5"
                    >
                      Refrigerator Type
                    </label>
                    <select
                      id="enquiry-type"
                      value={fridgeType}
                      onChange={(e) => setFridgeType(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#C5DCF7] text-sm text-[#092B59] focus:border-[#0755C9] focus:outline-none"
                    >
                      <option>Single Door Refrigerator</option>
                      <option>Double Door Refrigerator</option>
                      <option>Triple Door Refrigerator</option>
                      <option>Side-by-Side Refrigerator</option>
                      <option>Frost-Free / Direct Cool (Not Sure)</option>
                      <option>Commercial Cooling Unit</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-problem"
                      className="block text-sm font-semibold text-[#092B59] mb-1.5"
                    >
                      Problem Description
                    </label>
                    <textarea
                      id="enquiry-problem"
                      required
                      rows={4}
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      placeholder="Example: Lower fridge section is not cooling, freezer is working. Double door frost-free model."
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#C5DCF7] text-sm text-[#092B59] placeholder:text-[#6B85A6] focus:border-[#0755C9] focus:outline-none resize-y"
                    />
                  </div>

                  {error && (
                    <p
                      className="text-sm font-medium text-[#092B59] bg-[#EAF4FF] border border-[#0755C9]/40 rounded-lg px-4 py-2.5"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#0755C9] text-white text-sm font-semibold hover:bg-[#092B59] transition-colors whitespace-nowrap"
                    >
                      Prepare Enquiry Summary
                    </button>
                    <a
                      href={SITE.phoneHref}
                      onClick={() => trackCallClick('contact_form')}
                      className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#0755C9] hover:text-[#092B59] whitespace-nowrap tabular-nums"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Or call {SITE.phoneDisplay}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Scalable Delhi Areas Reference (Confirm Availability by Phone) */}
      <section className="py-16 sm:py-20 bg-[#EAF4FF] border-t border-[#D8E6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">
              Check Local Availability
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#092B59]">
              Calling From Across Delhi? Confirm Coverage by Phone
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#334E72]">
              Repair visits depend on technician schedules and confirmed locality coverage. If you
              are calling from any of these Delhi areas, mention your neighborhood on{' '}
              <a
                href={SITE.phoneHref}
                onClick={() => trackCallClick('contact_card', 'delhi_areas')}
                className="font-semibold text-[#0755C9] hover:underline tabular-nums"
              >
                {SITE.phoneDisplay}
              </a>{' '}
              so we can confirm availability.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-3 text-sm font-medium text-[#092B59]">
            {POTENTIAL_DELHI_AREAS.map((area) => (
              <div key={area} className="py-2 border-b border-[#C5DCF7]">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact FAQ */}
      <section className="py-16 sm:py-20 bg-[#F5F8FC] border-t border-[#D8E6F7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#0755C9] mb-2">Before You Call</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#092B59]">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={CONTACT_FAQS} onNavigate={onNavigate} />
        </div>
      </section>

      <FinalCallBand
        heading="Ready to Discuss Your Refrigerator Problem?"
        description="Reach Iceland Refrigeration directly on 7042954877 to check repair availability in your Delhi locality."
      />
    </div>
  );
}
