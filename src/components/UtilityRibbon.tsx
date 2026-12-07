import React from 'react';
import { Bell, BellOff } from 'lucide-react';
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
    <div className="bg-[#F3EFE7] border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#57534E] font-mono tabular-nums">
          <span>{strings.hours}</span>
          <span className="hidden lg:inline"> · {strings.addressShort}</span>
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {/* 5-Language Segmented Switcher */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center gap-0.5 p-1 bg-[#E7E0D3] rounded-lg"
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
                  className={`min-h-[32px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9A3412] ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-sm'
                      : 'text-[#57534E] hover:text-[#1C1917]'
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
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
              pushState === 'subscribed'
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] hover:bg-[#1E40AF]'
                : 'bg-white text-[#1C1917] border-[#D6CEBE] hover:bg-[#FBF9F5] disabled:opacity-55 disabled:cursor-not-allowed'
            }`}
          >
            {pushState === 'subscribed' ? (
              <Bell className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <BellOff className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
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
