import React from 'react';
import { Bell, BellOff, Phone } from 'lucide-react';
import { LocaleCode, SUPPORTED_LOCALES } from '../types/cms';
import { UIStrings } from '../i18n/translations';
import { PushState } from '../hooks/usePushNotifications';
import { PWAInstallButton } from './PWAInstallButton';

interface Props {
  locale: LocaleCode;
  onChangeLocale: (loc: LocaleCode) => void;
  strings: UIStrings['utility'];
  pushState: PushState;
  pushBusy: boolean;
  onTogglePush: () => void;
}

export const UtilityRibbon: React.FC<Props> = ({
  locale,
  onChangeLocale,
  strings,
  pushState,
  pushBusy,
  onTogglePush,
}) => {
  const pushLabel =
    pushState === 'subscribed'
      ? strings.pushEnabled
      : pushState === 'denied'
        ? strings.pushBlocked
        : pushState === 'unsupported'
          ? strings.pushUnsupported
          : strings.pushEnable;

  return (
    <div className="bg-slate-100/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
        <a
          href="tel:+34933014044"
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 hover:text-teal-700 transition-colors tabular-nums"
        >
          <Phone className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
          <span>93 301 40 44</span>
        </a>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* 5-Language Segmented Switcher */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/80 rounded-lg"
          >
            {SUPPORTED_LOCALES.map((item) => {
              const active = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  lang={item.code}
                  aria-pressed={active}
                  onClick={() => onChangeLocale(item.code)}
                  className={`min-h-[32px] px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-700 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title={item.nativeName}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Push Notifications Action */}
          <button
            type="button"
            disabled={pushBusy || pushState === 'unsupported' || pushState === 'denied'}
            onClick={onTogglePush}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              pushState === 'subscribed'
                ? 'bg-teal-700 text-white border-teal-700 hover:bg-teal-800'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50 disabled:opacity-55 disabled:cursor-not-allowed'
            }`}
          >
            {pushState === 'subscribed' ? (
              <Bell className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <BellOff className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
            )}
            <span>{pushLabel}</span>
          </button>

          {/* In-App PWA Install Prompt */}
          <PWAInstallButton strings={strings} />
        </div>
      </div>
    </div>
  );
};
