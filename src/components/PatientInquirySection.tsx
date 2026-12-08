import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import { TOOLS_TRANSLATIONS, PortalHubStrings } from '../i18n/toolsTranslations';
import { UIStrings } from '../i18n/translations';
import { submitPatientInquiry } from '../services/firestoreService';
import { InquiryTopic, LocaleCode, SUPPORTED_LOCALES, TriageDecisionResult } from '../types/cms';

interface Props {
  locale: LocaleCode;
  strings: UIStrings['inquiry'];
  portalStrings: PortalHubStrings;
  onLocateOffice?: () => void;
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

export const PatientInquirySection: React.FC<Props> = ({
  locale,
  strings,
  portalStrings,
  onLocateOffice,
}) => {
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
    <section className="py-10 lg:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Headquarters Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-teal-700">
              {strings.kicker}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900">
              {strings.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {strings.subtitle}
            </p>

            <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
              <h2 className="font-display text-lg font-bold text-slate-900 pb-3 border-b border-slate-200">
                {strings.directCardTitle}
              </h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-teal-700 mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">{strings.directCardAddressLabel}</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {strings.directCardAddressValue}
                  </p>
                  {onLocateOffice && (
                    <button
                      type="button"
                      onClick={onLocateOffice}
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                    >
                      <span>{portalStrings.locateOfficeAction}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-teal-700 mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">{strings.directCardPhoneLabel}</p>
                  <a
                    href="tel:+34933014044"
                    className="text-sm font-mono font-semibold text-slate-900 hover:text-teal-700 tabular-nums"
                  >
                    93 301 40 44
                  </a>
                  <p className="mt-1 text-xs text-slate-600">
                    {strings.directCardHoursLabel}: {strings.directCardHoursValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-teal-700 mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">{strings.directCardEmailLabel}</p>
                  <a
                    href="mailto:info@hemofilia.cat"
                    className="text-sm font-semibold text-slate-900 hover:text-teal-700"
                  >
                    info@hemofilia.cat
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Confidential Patient Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            {submittedId ? (
              <div className="py-8 text-center max-w-md mx-auto">
                <CheckCircle2
                  className="w-11 h-11 text-emerald-600 mx-auto"
                  aria-hidden="true"
                />
                <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
                  {strings.successTitle}
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {strings.successBody}
                </p>
                <p className="mt-3 font-mono text-xs text-slate-500 tabular-nums">
                  Ref: {submittedId}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedId(null)}
                  className="mt-6 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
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
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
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
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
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
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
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
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-lang"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      {strings.preferredLanguage}
                    </label>
                    <select
                      id="inq-lang"
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value as LocaleCode)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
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
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    {strings.topic}
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:border-teal-700"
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
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-700"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-teal-700 rounded"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    {strings.consent}
                  </span>
                </label>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {errorMsg}
                  </p>
                )}

                {triageError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {triageError}
                  </p>
                )}

                {triageResult && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                      <span className="text-xs font-bold text-slate-900">
                        {triageStrings.heading}
                      </span>
                      <span className="font-mono text-xs text-slate-600 tabular-nums">
                        {triageStrings.priorityScoreLabel}: {triageResult.priorityRubric.score.toFixed(2)}
                      </span>
                    </div>

                    {triageResult.urgentClinical.flagged && (
                      <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-900">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="text-xs leading-relaxed">
                          <p className="font-bold">{triageStrings.urgentAlertTitle}</p>
                          <p className="mt-0.5">{triageStrings.urgentAlertDesc}</p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="bg-white border border-slate-200 rounded-xl p-3">
                        <p className="text-slate-500">{triageStrings.recommendedTopicLabel}</p>
                        <p className="mt-1 font-semibold text-slate-900">
                          {strings.topics[triageResult.recommendedTopic.choice as InquiryTopic] ||
                            triageResult.recommendedTopic.choice}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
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
                              className="mt-2 text-[11px] font-semibold text-teal-700 underline underline-offset-2"
                            >
                              {triageStrings.applyTopicButton}
                            </button>
                          )}
                      </div>

                      <div className="bg-white border border-slate-200 rounded-xl p-3">
                        <p className="text-slate-500">{triageStrings.urgentProbLabel}</p>
                        <p className="mt-1 font-mono font-bold text-slate-900 tabular-nums">
                          {Math.round(triageResult.urgentClinical.probability * 100)}%
                        </p>
                        {triageResult.priorityRubric.topLevelLabel && (
                          <p className="mt-1 text-[11px] text-slate-600 leading-snug">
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
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 disabled:opacity-60 transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? strings.submitting : strings.submit}</span>
                  </button>

                  <button
                    type="button"
                    disabled={triageLoading}
                    onClick={() => void handleAnalyzeTriage()}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-semibold hover:bg-slate-50 disabled:opacity-60 transition-colors"
                  >
                    {triageLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-teal-700" aria-hidden="true" />
                    ) : (
                      <SlidersHorizontal className="w-4 h-4 text-teal-700" aria-hidden="true" />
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
