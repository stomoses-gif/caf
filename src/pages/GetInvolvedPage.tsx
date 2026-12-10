import { FormEvent, useState } from 'react';
import { CheckCircle2, ArrowRight, Mail } from 'lucide-react';
import { RoutePath } from '../data/claireAidData';
import { submitFormToBackend, type SubmitFormResponse } from '../lib/submitForm';

interface GetInvolvedPageProps {
  onNavigate: (path: RoutePath) => void;
}

const VOLUNTEER_TRACKS = [
  {
    code: '01',
    title: 'Literacy Mentor (JMR)',
    commitment: 'Saturdays · Jebbu Miango',
    description:
      'Guide primary learners in reading comprehension, phonics exercises, and storytelling during weekly school-term sessions.',
  },
  {
    code: '02',
    title: 'Child Protection & Care',
    commitment: 'Ongoing · Safeguarding Training Provided',
    description:
      'Support Child Protection Network standards, learner welfare checks, and safe outreach logistics alongside our safeguarding team.',
  },
  {
    code: '03',
    title: 'Media & Field Storytelling',
    commitment: 'Event-Based · Jos & Bassa LGA',
    description:
      'Document outreaches, relief distributions, and seasonal camps through ethical photography, video, and written field dispatches.',
  },
  {
    code: '04',
    title: 'Relief & Event Logistics',
    commitment: 'Seasonal Drives & Rapid Response',
    description:
      'Pack NFI kits, coordinate A Claire Christmas meal stations, and assist field officers with dignified household verification.',
  },
];

export function GetInvolvedPage({ onNavigate }: GetInvolvedPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [track, setTrack] = useState(VOLUNTEER_TRACKS[0].title);
  const [availability, setAvailability] = useState('Weekends / Saturdays');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<SubmitFormResponse | null>(null);
  const [errorMailtoUrl, setErrorMailtoUrl] = useState<string | null>(null);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !emailPattern.test(email.trim()) || !phone.trim()) {
      setError('Please enter your full name, a valid email address, and your phone number.');
      setErrorMailtoUrl(null);
      return;
    }

    setError('');
    setErrorMailtoUrl(null);
    setSubmitting(true);

    try {
      const res = await submitFormToBackend({
        formType: 'volunteer',
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        track,
        availability,
        message: message.trim(),
      });

      if (!res.ok) {
        setError(res.error || 'Unable to send your registration right now. Please try again.');
        setErrorMailtoUrl(res.mailtoUrl && res.mailtoUrl.startsWith('mailto:') ? res.mailtoUrl : null);
        return;
      }

      setDeliveryResult(res);
      setSubmitted(true);
    } catch {
      setError('Network error while sending your application. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="border-b border-[#E5E6E1] bg-[#F6F6F4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
              Get Involved
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#111312] tracking-tight">
              Stand alongside young educators, counsellors, and community builders.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#4A504D] leading-relaxed">
              Every Saturday classroom and seasonal outreach at Claire Aid Foundation runs on the
              dedication of volunteers and institutional partners who invest their time and craft.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Volunteer Tracks & Institutional Partnership */}
            <div className="lg:col-span-6 space-y-10">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111312]">
                  Volunteer Tracks
                </h2>
                <p className="mt-2 text-sm text-[#4A504D]">
                  Select a field area where your skills make an immediate difference.
                </p>

                <div className="mt-6 divide-y divide-[#E5E6E1] border-y border-[#E5E6E1]">
                  {VOLUNTEER_TRACKS.map((item) => (
                    <div key={item.code} className="py-5">
                      <p className="text-xs text-[#0B6E4F] font-medium">
                        {item.code} · {item.commitment}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#111312]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#4A504D] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-7 rounded-xl bg-[#F6F6F4] border border-[#E0E2DC] space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0B6E4F]">
                  Institutional & Corporate Partnerships
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#111312]">
                  Co-host a Summer Camp or Sponsor a Term
                </h3>
                <p className="text-sm text-[#4A504D] leading-relaxed">
                  Following collaborative models such as our joint Summer Schools with Arm The Child
                  Foundation, we welcome NGOs, churches, diaspora associations, and corporate CSR
                  teams to co-design high-impact community interventions.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6E4F] hover:text-[#08533B] pt-1"
                >
                  Schedule a Partnership Conversation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: Volunteer Registration Form */}
            <div className="lg:col-span-6">
              <div className="border border-[#E5E6E1] rounded-xl p-6 sm:p-8 bg-white">
                <h2 className="font-serif text-2xl font-semibold text-[#111312]">
                  Volunteer Registration
                </h2>
                <p className="mt-1.5 text-sm text-[#4A504D]">
                  Share your contact details and preferred focus area. Our volunteer coordinator will
                  follow up with orientation dates.
                </p>

                {submitted ? (
                  <div className="mt-8 p-6 rounded-xl bg-[#0B6E4F]/8 border border-[#0B6E4F]/25 space-y-4">
                    <div className="flex items-center gap-2 text-[#0B6E4F] font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>
                        {deliveryResult?.delivered
                          ? 'Application Emailed to Claire Aid'
                          : 'Application Prepared for Claire Aid'}
                      </span>
                    </div>
                    <p className="text-sm text-[#111312] leading-relaxed">
                      Thank you, <span className="font-semibold">{name}</span>.{' '}
                      {deliveryResult?.delivered ? (
                        <>
                          Your volunteer registration for{' '}
                          <span className="font-semibold">{track}</span> ({availability}) has been
                          emailed to{' '}
                          <span className="font-medium">
                            {deliveryResult.recipient || 'info@claireaid.org'}
                          </span>
                          .
                        </>
                      ) : (
                        <>
                          Your registration for <span className="font-semibold">{track}</span> (
                          {availability}) is ready for{' '}
                          <span className="font-medium">
                            {deliveryResult?.recipient || 'info@claireaid.org'}
                          </span>
                          . Automatic server email delivery is not configured yet, so please click
                          below to send it from your email app.
                        </>
                      )}
                    </p>
                    {!deliveryResult?.delivered &&
                      deliveryResult?.mailtoUrl &&
                      deliveryResult.mailtoUrl.startsWith('mailto:') && (
                        <div>
                          <a
                            href={deliveryResult.mailtoUrl}
                            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] rounded-lg transition-colors"
                          >
                            <Mail className="w-4 h-4" aria-hidden="true" />
                            Send via Email App to {deliveryResult.recipient || 'info@claireaid.org'}
                          </a>
                        </div>
                      )}
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setDeliveryResult(null);
                          setName('');
                          setEmail('');
                          setPhone('');
                          setMessage('');
                        }}
                        className="text-xs font-semibold text-[#0B6E4F] underline underline-offset-4"
                      >
                        Submit another inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                    {error && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-2"
                      >
                        <p>{error}</p>
                        {errorMailtoUrl && (
                          <a
                            href={errorMailtoUrl}
                            className="inline-flex items-center gap-1.5 font-semibold text-red-900 underline underline-offset-4"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            Send directly via email app
                          </a>
                        )}
                      </div>
                    )}

                    <div>
                      <label htmlFor="vol-name" className="block text-xs font-semibold text-[#111312] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="vol-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Grace Dalyop"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="vol-email" className="block text-xs font-semibold text-[#111312] mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="vol-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.org"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                        />
                      </div>
                      <div>
                        <label htmlFor="vol-phone" className="block text-xs font-semibold text-[#111312] mb-1.5">
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="vol-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 800 000 0000"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="vol-track" className="block text-xs font-semibold text-[#111312] mb-1.5">
                          Preferred Volunteer Track
                        </label>
                        <select
                          id="vol-track"
                          value={track}
                          onChange={(e) => setTrack(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] bg-white focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                        >
                          {VOLUNTEER_TRACKS.map((t) => (
                            <option key={t.code} value={t.title}>
                              {t.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="vol-avail" className="block text-xs font-semibold text-[#111312] mb-1.5">
                          Availability
                        </label>
                        <select
                          id="vol-avail"
                          value={availability}
                          onChange={(e) => setAvailability(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] bg-white focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                        >
                          <option value="Weekends / Saturdays">Weekends / Saturdays</option>
                          <option value="Seasonal / Holiday Camps">Seasonal / Holiday Camps</option>
                          <option value="Weekdays (Jos / Bassa)">Weekdays (Jos / Bassa)</option>
                          <option value="Remote Media & Admin">Remote Media & Admin</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="vol-notes" className="block text-xs font-semibold text-[#111312] mb-1.5">
                        Relevant Experience or Notes (Optional)
                      </label>
                      <textarea
                        id="vol-notes"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your teaching, counselling, photography, or community organizing background."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
                    >
                      {submitting ? 'Sending...' : 'Submit Volunteer Interest'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
