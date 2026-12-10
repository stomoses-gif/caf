import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { ORG_INFO } from '../data/claireAidData';
import { submitFormToBackend, type SubmitFormResponse } from '../lib/submitForm';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [errorMailtoUrl, setErrorMailtoUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<SubmitFormResponse | null>(null);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !emailPattern.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, valid email address, and message.');
      setErrorMailtoUrl(null);
      return;
    }

    setError('');
    setErrorMailtoUrl(null);
    setSubmitting(true);

    try {
      const res = await submitFormToBackend({
        formType: 'contact',
        name: name.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
      });

      if (!res.ok) {
        setError(res.error || 'Unable to send your message right now. Please try again.');
        setErrorMailtoUrl(res.mailtoUrl && res.mailtoUrl.startsWith('mailto:') ? res.mailtoUrl : null);
        return;
      }

      setDeliveryResult(res);
      setSent(true);
    } catch {
      setError('Network error while sending your message. Please try again.');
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
              Contact Us
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#111312] tracking-tight">
              Reach our coordination office in Plateau State.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#4A504D]">
              Whether you are inquiring about community partnerships, media requests, scholarship
              referrals, or field visits, our team would be glad to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Official Contact Directory */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-6 divide-y divide-[#E5E6E1]">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0B6E4F]/10 text-[#0B6E4F] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#575E5A]">
                      Head Office
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-[#111312] leading-relaxed">
                      {ORG_INFO.headOffice}
                    </p>
                    <p className="mt-1 text-xs text-[#575E5A]">{ORG_INFO.poBox}</p>
                  </div>
                </div>

                <div className="pt-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0B6E4F]/10 text-[#0B6E4F] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#575E5A]">
                      Telephone & WhatsApp
                    </p>
                    <a
                      href={ORG_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-mono font-medium text-[#111312] hover:text-[#0B6E4F] tabular-nums"
                    >
                      {ORG_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="pt-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0B6E4F]/10 text-[#0B6E4F] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#575E5A]">
                      Official Email
                    </p>
                    <div className="mt-1 space-y-1">
                      <a
                        href={`mailto:${ORG_INFO.emailPrimary}`}
                        className="block text-sm sm:text-base font-medium text-[#111312] hover:text-[#0B6E4F]"
                      >
                        {ORG_INFO.emailPrimary}
                      </a>
                      <a
                        href={`mailto:${ORG_INFO.emailSecondary}`}
                        className="block text-sm text-[#4A504D] hover:text-[#0B6E4F]"
                      >
                        {ORG_INFO.emailSecondary}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[#F6F6F4] border border-[#E0E2DC] space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#575E5A]">
                  Registration & Governance
                </p>
                <p className="text-sm font-semibold text-[#111312]">
                  {ORG_INFO.name} ({ORG_INFO.rcNumber})
                </p>
                <p className="text-xs text-[#4A504D] leading-relaxed">
                  Registered Non-Governmental Organization operating in Plateau State, Nigeria.
                </p>
              </div>
            </div>

            {/* Right: Message Form */}
            <div className="lg:col-span-7">
              <div className="border border-[#E5E6E1] rounded-xl p-6 sm:p-8 bg-white">
                <h2 className="font-serif text-2xl font-semibold text-[#111312]">
                  Send a Message
                </h2>
                <p className="mt-1.5 text-sm text-[#4A504D]">
                  Direct inquiries go to our coordination desk in Jos.
                </p>

                {sent ? (
                  <div className="mt-8 p-6 rounded-xl bg-[#0B6E4F]/8 border border-[#0B6E4F]/25 space-y-4">
                    <div className="flex items-center gap-2 text-[#0B6E4F] font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>
                        {deliveryResult?.delivered
                          ? 'Message Emailed to Claire Aid'
                          : 'Message Prepared for Coordination Desk'}
                      </span>
                    </div>
                    <p className="text-sm text-[#111312] leading-relaxed">
                      Thank you, <span className="font-semibold">{name}</span>.{' '}
                      {deliveryResult?.delivered ? (
                        <>
                          Your message regarding <span className="font-semibold">{subject}</span>{' '}
                          has been emailed to{' '}
                          <span className="font-medium">
                            {deliveryResult.recipient || ORG_INFO.emailPrimary}
                          </span>
                          .
                        </>
                      ) : (
                        <>
                          Your message regarding <span className="font-semibold">{subject}</span>{' '}
                          is ready for{' '}
                          <span className="font-medium">
                            {deliveryResult?.recipient || ORG_INFO.emailPrimary}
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
                            Send via Email App to {deliveryResult.recipient || ORG_INFO.emailPrimary}
                          </a>
                        </div>
                      )}
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setDeliveryResult(null);
                          setMessage('');
                        }}
                        className="text-xs font-semibold text-[#0B6E4F] underline underline-offset-4"
                      >
                        Send another message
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-[#111312] mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-[#111312] mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.org"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#111312] mb-1.5">
                        Subject
                      </label>
                      <select
                        id="contact-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] bg-white focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Organizational Partnership">
                          Organizational Partnership
                        </option>
                        <option value="Donor & Sponsorship Support">
                          Donor & Sponsorship Support
                        </option>
                        <option value="Volunteer & Field Visits">Volunteer & Field Visits</option>
                        <option value="Media & Press">Media & Press</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-[#111312] mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can we collaborate or assist?"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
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
