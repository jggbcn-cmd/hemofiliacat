import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { UIStrings } from '../i18n/translations';

interface Props {
  strings: UIStrings['utility'];
}

export const PWAInstallButton: React.FC<Props> = ({ strings }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex items-center gap-2 min-h-[40px] rounded-lg bg-[#9A3412] px-4 py-2 text-xs font-medium text-white hover:bg-[#7C2D12] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{strings.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 min-h-[40px] rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
        >
          <Download className="w-3.5 h-3.5 text-[#9A3412]" aria-hidden="true" />
          <span>{strings.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl bg-white border border-[#E5DFD3] p-6 shadow-xl">
              <h3 id="ios-install-title" className="text-lg font-serif font-semibold text-[#1C1917]">
                {strings.iosGuideTitle}
              </h3>
              <div className="mt-3 space-y-2 text-sm text-[#57534E] leading-relaxed">
                <p>{strings.iosGuideStep1}</p>
                <p>{strings.iosGuideStep2}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[44px] rounded-lg bg-[#1C1917] py-2.5 text-sm font-medium text-white hover:bg-[#292524] transition-colors"
              >
                {strings.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
