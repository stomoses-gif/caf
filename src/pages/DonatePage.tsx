import { FormEvent, useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, Mail } from 'lucide-react';
import { BANK_ACCOUNTS, IMPACT_TIERS, ORG_INFO } from '../data/claireAidData';
import { submitFormToBackend, type SubmitFormResponse } from '../lib/submitForm';

type CurrencyCode = 'NGN' | 'USD' | 'GBP' | 'EUR';

export function DonatePage() {
  const [currency, setCurrency] = useState<CurrencyCode>('NGN');
  const [selectedAmount, setSelectedAmount] = useState<number>(IMPACT_TIERS.NGN.amounts[1]);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [designation, setDesignation] = useState('Greatest Community Need');
  const [transferRef, setTransferRef] = useState('');
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<SubmitFormResponse | null>(null);
  const [formError, setFormError] = useState('');
  const [errorMailtoUrl, setErrorMailtoUrl] = useState<string | null>(null);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency);
    setSelectedAmount(IMPACT_TIERS[nextCurrency].amounts[1]);
  };

  const handleCopy = (accountNumber: string) => {
    navigator.clipboard?.writeText(accountNumber);
    setCopiedAccount(accountNumber);
    window.setTimeout(() => setCopiedAccount(null), 1800);
  };

  const currentAccount = BANK_ACCOUNTS.find((a) => a.currency === currency) || BANK_ACCOUNTS[0];
  const tierConfig = IMPACT_TIERS[currency];

  const handlePledgeSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !emailPattern.test(donorEmail.trim())) {
      setFormError('Please provide your name and a valid email address for receipt confirmation.');
      setErrorMailtoUrl(null);
      return;
    }

    setFormError('');
    setErrorMailtoUrl(null);
    setSubmitting(true);

    try {
      const res = await submitFormToBackend({
        formType: 'transfer_notice',
        name: donorName.trim(),
        email: donorEmail.trim(),
        currency,
        amount: selectedAmount,
        designation,
        transferRef: transferRef.trim(),
      });

      if (!res.ok) {
        setFormError(res.error || 'Unable to submit your transfer notice right now. Please try again.');
        setErrorMailtoUrl(res.mailtoUrl && res.mailtoUrl.startsWith('mailto:') ? res.mailtoUrl : null);
        return;
      }

      setDeliveryResult(res);
      setPledgeSubmitted(true);
    } catch {
      setFormError('Network error while sending your transfer notice. Please try again.');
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
              Donate & Stewardship · {ORG_INFO.rcNumber}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-[#111312] tracking-tight">
              Invest directly in rural classrooms, healing circles, and family relief.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#4A504D] leading-relaxed">
              Claire Aid Foundation accepts secure instant donations via Paystack as well as direct
              transfers to our institutional Zenith Bank Plc accounts across four currencies.
            </p>
            <div className="mt-6">
              <a
                href={ORG_INFO.paystackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] rounded-lg transition-colors"
              >
                Give Online via Paystack
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-[#E5E6E1]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Interactive Impact Estimator + Institutional Bank Details */}
            <div className="lg:col-span-7 space-y-8">
              <div className="border border-[#E5E6E1] rounded-xl p-6 sm:p-8 bg-white space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-[#111312]">
                      1. Choose Currency & Impact Level
                    </h2>
                    <p className="text-xs text-[#575E5A] mt-1">
                      Preview what your gift equips on the ground in Plateau State.
                    </p>
                  </div>

                  {/* Currency Switcher */}
                  <div
                    role="tablist"
                    aria-label="Select donation currency"
                    className="inline-flex items-center gap-1 p-1 bg-[#F6F6F4] border border-[#E0E2DC] rounded-lg self-start"
                  >
                    {(['NGN', 'USD', 'GBP', 'EUR'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        role="tab"
                        aria-selected={currency === code}
                        onClick={() => handleCurrencyChange(code)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                          currency === code
                            ? 'bg-[#0B6E4F] text-white'
                            : 'text-[#4A504D] hover:text-[#111312]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Options */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {tierConfig.amounts.map((amount) => {
                    const active = selectedAmount === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setSelectedAmount(amount)}
                        className={`py-3 px-4 rounded-lg border text-sm font-mono font-medium tabular-nums transition-colors ${
                          active
                            ? 'border-[#0B6E4F] bg-[#0B6E4F]/8 text-[#0B6E4F]'
                            : 'border-[#E0E2DC] hover:border-[#111312] text-[#111312]'
                        }`}
                      >
                        {currentAccount.symbol}
                        {amount.toLocaleString()}
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-lg bg-[#F6F6F4] border border-[#E0E2DC]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B6E4F]">
                    Estimated Community Impact
                  </p>
                  <p className="mt-1.5 text-sm sm:text-base text-[#111312] leading-relaxed">
                    {tierConfig.descriptions[selectedAmount]}
                  </p>
                </div>
              </div>

              {/* Active Institutional Bank Transfer Box */}
              <div className="rounded-xl bg-[#0F1311] text-white p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#262D29]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#5CE0B1]">
                      2. Direct Institutional Transfer ({currency})
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-white">
                      {currentAccount.bankName}
                    </h2>
                  </div>
                  <span className="text-xs text-[#9AA29E]">{currentAccount.label}</span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div>
                    <dt className="text-xs text-[#9AA29E]">Account Name</dt>
                    <dd className="mt-1 font-medium text-white">{currentAccount.accountName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9AA29E]">Bank</dt>
                    <dd className="mt-1 font-medium text-white">{currentAccount.bankName}</dd>
                  </div>
                </dl>

                <div className="p-4 rounded-lg bg-[#161B18] border border-[#262D29] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#9AA29E]">Account Number ({currency})</p>
                    <p className="mt-1 font-mono text-2xl font-medium tracking-wider text-[#5CE0B1] tabular-nums">
                      {currentAccount.accountNumber}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(currentAccount.accountNumber)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F1311] bg-[#5CE0B1] hover:bg-[#49C99B] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedAccount === currentAccount.accountNumber ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Account Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        Copy Account Number
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-[#9AA29E]">{currentAccount.swiftNote}</p>
              </div>

              {/* All 4 Accounts Reference Table */}
              <div className="border border-[#E5E6E1] rounded-xl overflow-hidden">
                <div className="px-6 py-4 bg-[#FAFBF9] border-b border-[#E5E6E1]">
                  <h3 className="font-serif text-lg font-semibold text-[#111312]">
                    All Verified Zenith Bank Accounts
                  </h3>
                </div>
                <div className="divide-y divide-[#E5E6E1]">
                  {BANK_ACCOUNTS.map((acct) => (
                    <div
                      key={acct.currency}
                      className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#111312]">{acct.label}</p>
                        <p className="text-xs text-[#575E5A]">
                          {acct.bankName} · {acct.accountName}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-medium text-[#111312] tabular-nums">
                          {acct.accountNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(acct.accountNumber)}
                          className="text-xs font-semibold text-[#0B6E4F] hover:text-[#08533B] px-2.5 py-1 rounded border border-[#E0E2DC]"
                        >
                          {copiedAccount === acct.accountNumber ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Transfer Notification & Receipt Form */}
            <div className="lg:col-span-5">
              <div className="border border-[#E5E6E1] rounded-xl p-6 sm:p-8 bg-[#FAFBF9]">
                <h2 className="font-serif text-2xl font-semibold text-[#111312]">
                  3. Notify Us of Your Transfer
                </h2>
                <p className="mt-1.5 text-sm text-[#4A504D] leading-relaxed">
                  After completing your bank transfer, log your details below so our finance desk
                  can allocate your gift to your chosen initiative and issue an acknowledgment.
                </p>

                {pledgeSubmitted ? (
                  <div className="mt-6 p-6 rounded-xl bg-white border border-[#0B6E4F]/30 space-y-4">
                    <div className="flex items-center gap-2 text-[#0B6E4F] font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>
                        {deliveryResult?.delivered
                          ? 'Transfer Notice Emailed'
                          : 'Transfer Notice Prepared'}
                      </span>
                    </div>
                    <p className="text-sm text-[#111312] leading-relaxed">
                      Thank you, <span className="font-semibold">{donorName}</span>. Your notice for{' '}
                      <span className="font-mono font-semibold tabular-nums">
                        {currentAccount.symbol}
                        {selectedAmount.toLocaleString()} ({currency})
                      </span>{' '}
                      designated to <span className="font-semibold">{designation}</span>{' '}
                      {deliveryResult?.delivered ? (
                        <>
                          has been emailed to{' '}
                          <span className="font-medium">
                            {deliveryResult.recipient || ORG_INFO.emailPrimary}
                          </span>
                          .
                        </>
                      ) : (
                        <>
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
                          setPledgeSubmitted(false);
                          setDeliveryResult(null);
                          setTransferRef('');
                        }}
                        className="text-xs font-semibold text-[#0B6E4F] underline underline-offset-4"
                      >
                        Log another contribution
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handlePledgeSubmit} className="mt-6 space-y-4" noValidate>
                    {formError && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-2"
                      >
                        <p>{formError}</p>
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
                      <label htmlFor="donor-name" className="block text-xs font-semibold text-[#111312] mb-1.5">
                        Your Name or Organization
                      </label>
                      <input
                        id="donor-name"
                        type="text"
                        required
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder="Full name or organization"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] bg-white focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="donor-email" className="block text-xs font-semibold text-[#111312] mb-1.5">
                        Email Address (For Receipt)
                      </label>
                      <input
                        id="donor-email"
                        type="email"
                        required
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        placeholder="donor@example.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] bg-white focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                      />
                    </div>

                    <div>
                      <label htmlFor="donor-program" className="block text-xs font-semibold text-[#111312] mb-1.5">
                        Program Designation
                      </label>
                      <select
                        id="donor-program"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] bg-white focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                      >
                        <option value="Greatest Community Need">Greatest Community Need</option>
                        <option value="Jebbu Miango Reads (JMR)">Jebbu Miango Reads (JMR)</option>
                        <option value="A Claire Christmas">A Claire Christmas</option>
                        <option value="Trauma Healing & Counselling">
                          Trauma Healing & Counselling
                        </option>
                        <option value="CAF Scholars Program">CAF Scholars Program</option>
                        <option value="Relief & NFI Distributions">
                          Relief & NFI Distributions
                        </option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="donor-ref" className="block text-xs font-semibold text-[#111312] mb-1.5">
                        Transfer Reference / Narration (Optional)
                      </label>
                      <input
                        id="donor-ref"
                        type="text"
                        value={transferRef}
                        onChange={(e) => setTransferRef(e.target.value)}
                        placeholder="e.g. ZB-2026-JMR"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D4D6D0] bg-white focus:border-[#0B6E4F] focus:outline-none focus:ring-2 focus:ring-[#0B6E4F]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B6E4F] hover:bg-[#08533B] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors"
                    >
                      {submitting
                        ? 'Sending...'
                        : `Confirm Transfer Notice (${currentAccount.symbol}${selectedAmount.toLocaleString()})`}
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
