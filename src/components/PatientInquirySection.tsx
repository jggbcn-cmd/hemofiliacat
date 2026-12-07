import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send, SlidersHorizontal } from 'lucide-react';
import { TOOLS_TRANSLATIONS } from '../i18n/toolsTranslations';
import { UIStrings } from '../i18n/translations';
import { submitPatientInquiry } from '../services/firestoreService';
import { InquiryTopic, LocaleCode, SUPPORTED_LOCALES, TriageDecisionResult } from '../types/cms';

interface Props {
  locale: LocaleCode;
  strings: UIStrings['inquiry'];
}

const TOPICS: InquiryTopic[] = [
  'diagnosis',
  'carriers',
  'treatment',
  'psychological',
  'physiotherapy',
  'grants',
  'other',
];

export const PatientInquirySection: React.FC<Props> = ({ locale, strings }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<LocaleCode>(locale);
  const [topic, setTopic] = useState<InquiryTopic>('diagnosis');
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [triageLoading, setTriageLoading] = useState(false);
  const [triageResult, setTriageResult] = useState<TriageDecisionResult | null>(null);
  const [triageError, setTriageError] = useState<string | null>(null);

  const triageStrings = TOOLS_TRANSLATIONS[locale].triage;

  const handleAnalyzeTriage = async () => {
    setTriageError(null);
    if (message.trim().length < 8) {
      setTriageError(triageStrings.needLongerMessage);
      return;
    }
    setTriageLoading(true);
    try {
      const resp = await fetch('/api/decisions/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          selectedTopic: topic,
          preferredLanguage,
        }),
      });
      const data = (await resp.json()) as TriageDecisionResult & { error?: string };
      if (!resp.ok || !data.urgentClinical) {
        throw new Error(data.error || 'Could not evaluate inquiry.');
      }
      setTriageResult(data);
    } catch (err: unknown) {
      setTriageError(err instanceof Error ? err.message : 'Triage evaluation failed.');
    } finally {
      setTriageLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (
      fullName.trim().length < 2 ||
      !emailValid ||
      message.trim().length < 10 ||
      !consentAccepted
    ) {
      setErrorMsg(strings.errorValidation);
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitPatientInquiry({
        fullName,
        email,
        phone,
        language: preferredLanguage,
        topic,
        message,
        consentAccepted: true,
      });
      setSubmittedId(id);
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setConsentAccepted(false);
      setTriageResult(null);
      setTriageError(null);
    } catch {
      setErrorMsg(strings.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="consultes" className="py-14 lg:py-20 bg-[#FBF9F5] border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Headquarters Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#9A3412]">
              {strings.kicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              {strings.title}
            </h2>
            <p className="mt-3 text-base text-[#57534E] leading-relaxed">
              {strings.subtitle}
            </p>

            <div className="mt-8 bg-white border border-[#E5DFD3] rounded-xl p-6 space-y-5">
              <h3 className="font-serif text-lg font-semibold text-[#1C1917] pb-3 border-b border-[#E5DFD3]">
                {strings.directCardTitle}
              </h3>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9A3412] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#78716C]">{strings.directCardAddressLabel}</p>
                  <p className="text-sm font-medium text-[#1C1917]">
                    {strings.directCardAddressValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#9A3412] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#78716C]">{strings.directCardPhoneLabel}</p>
                  <a
                    href="tel:+34933014044"
                    className="text-sm font-mono font-medium text-[#1C1917] hover:text-[#9A3412] tabular-nums"
                  >
                    93 301 40 44
                  </a>
                  <p className="mt-1 text-xs text-[#57534E]">
                    {strings.directCardHoursLabel}: {strings.directCardHoursValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#9A3412] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#78716C]">{strings.directCardEmailLabel}</p>
                  <a
                    href="mailto:info@hemofilia.cat"
                    className="text-sm font-medium text-[#1C1917] hover:text-[#9A3412]"
                  >
                    info@hemofilia.cat
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Confidential Patient Form */}
          <div className="lg:col-span-7 bg-white border border-[#E5DFD3] rounded-xl p-6 sm:p-8">
            {submittedId ? (
              <div className="py-8 text-center max-w-md mx-auto">
                <CheckCircle2
                  className="w-11 h-11 text-[#16A34A] mx-auto"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1917]">
                  {strings.successTitle}
                </h3>
                <p className="mt-2.5 text-sm text-[#57534E] leading-relaxed">
                  {strings.successBody}
                </p>
                <p className="mt-3 font-mono text-xs text-[#78716C] tabular-nums">
                  Ref: {submittedId}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedId(null)}
                  className="mt-6 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#1C1917] text-white text-sm font-medium hover:bg-[#292524] transition-colors"
                >
                  {strings.newRequest}
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-fullname"
                      className="block text-xs font-medium text-[#1C1917] mb-1.5"
                    >
                      {strings.fullName} *
                    </label>
                    <input
                      id="inq-fullname"
                      type="text"
                      required
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={strings.fullNamePlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#9A3412]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-medium text-[#1C1917] mb-1.5"
                    >
                      {strings.email} *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={strings.emailPlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#9A3412]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-medium text-[#1C1917] mb-1.5"
                    >
                      {strings.phone}
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      maxLength={30}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={strings.phonePlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#9A3412]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-lang"
                      className="block text-xs font-medium text-[#1C1917] mb-1.5"
                    >
                      {strings.preferredLanguage}
                    </label>
                    <select
                      id="inq-lang"
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value as LocaleCode)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm text-[#1C1917] focus:outline-none focus:border-[#9A3412]"
                    >
                      {SUPPORTED_LOCALES.map((l) => (
                        <option key={l.code} value={l.code}>
                          {l.nativeName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-topic"
                    className="block text-xs font-medium text-[#1C1917] mb-1.5"
                  >
                    {strings.topic}
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm text-[#1C1917] focus:outline-none focus:border-[#9A3412]"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {strings.topics[t]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-medium text-[#1C1917] mb-1.5"
                  >
                    {strings.message} *
                  </label>
                  <textarea
                    id="inq-message"
                    required
                    rows={4}
                    maxLength={3000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={strings.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#9A3412]"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#9A3412] rounded"
                  />
                  <span className="text-xs text-[#57534E] leading-relaxed">
                    {strings.consent}
                  </span>
                </label>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#DC2626]">
                    {errorMsg}
                  </p>
                )}

                {triageError && (
                  <p role="alert" className="text-xs font-medium text-[#DC2626]">
                    {triageError}
                  </p>
                )}

                {triageResult && (
                  <div className="rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E5DFD3]">
                      <span className="text-xs font-semibold text-[#1C1917]">
                        {triageStrings.heading}
                      </span>
                      <span className="font-mono text-xs text-[#57534E] tabular-nums">
                        {triageStrings.priorityScoreLabel}: {triageResult.priorityRubric.score.toFixed(2)}
                      </span>
                    </div>

                    {triageResult.urgentClinical.flagged && (
                      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B]">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="text-xs leading-relaxed">
                          <p className="font-semibold">{triageStrings.urgentAlertTitle}</p>
                          <p className="mt-0.5">{triageStrings.urgentAlertDesc}</p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="bg-white border border-[#E5DFD3] rounded-lg p-3">
                        <p className="text-[#78716C]">{triageStrings.recommendedTopicLabel}</p>
                        <p className="mt-1 font-medium text-[#1C1917]">
                          {strings.topics[triageResult.recommendedTopic.choice as InquiryTopic] ||
                            triageResult.recommendedTopic.choice}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#78716C] tabular-nums">
                          {triageStrings.confidenceLabel}:{' '}
                          {Math.round(triageResult.recommendedTopic.confidence * 100)}%
                        </p>
                        {triageResult.recommendedTopic.choice !== topic &&
                          TOPICS.includes(triageResult.recommendedTopic.choice as InquiryTopic) && (
                            <button
                              type="button"
                              onClick={() =>
                                setTopic(triageResult.recommendedTopic.choice as InquiryTopic)
                              }
                              className="mt-2 text-[11px] font-medium text-[#9A3412] underline underline-offset-2"
                            >
                              {triageStrings.applyTopicButton}
                            </button>
                          )}
                      </div>

                      <div className="bg-white border border-[#E5DFD3] rounded-lg p-3">
                        <p className="text-[#78716C]">{triageStrings.urgentProbLabel}</p>
                        <p className="mt-1 font-mono font-semibold text-[#1C1917] tabular-nums">
                          {Math.round(triageResult.urgentClinical.probability * 100)}%
                        </p>
                        {triageResult.priorityRubric.topLevelLabel && (
                          <p className="mt-1 text-[11px] text-[#57534E] leading-snug">
                            {triageResult.priorityRubric.topLevelLabel}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#9A3412] text-white text-sm font-medium hover:bg-[#7C2D12] disabled:opacity-60 transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? strings.submitting : strings.submit}</span>
                  </button>

                  <button
                    type="button"
                    disabled={triageLoading}
                    onClick={() => void handleAnalyzeTriage()}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-lg border border-[#D6CEBE] bg-white text-[#1C1917] text-xs font-medium hover:bg-[#F3EFE7] disabled:opacity-60 transition-colors"
                  >
                    {triageLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#9A3412]" aria-hidden="true" />
                    ) : (
                      <SlidersHorizontal className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
                    )}
                    <span>{triageLoading ? triageStrings.analyzing : triageStrings.analyzeButton}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
