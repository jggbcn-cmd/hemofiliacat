import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface Props {
  label: string;
}

export const OfflineIndicator: React.FC<Props> = ({ label }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 left-4 z-50 flex items-center gap-2 rounded-lg bg-[#1C1917] px-3.5 py-2 text-xs font-medium text-[#FBF9F5] shadow-lg border border-[#44403C]"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
};
