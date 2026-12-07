import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { IMAGE_MAP } from '../data/seedContent';
import { ImageKey } from '../types/cms';

interface Props {
  imageKey: ImageKey;
  alt?: string;
  className?: string;
}

export const EditorialImage: React.FC<Props> = ({ imageKey, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);
  const info = IMAGE_MAP[imageKey] || IMAGE_MAP.hero_care;

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE7] to-[#E5DFD3] text-[#78716C] p-6 ${className}`}
      >
        <BookOpen className="w-8 h-8 text-[#9A3412]/70" aria-hidden="true" />
        <p className="mt-2 text-xs text-center max-w-[22ch]">{alt || info.alt}</p>
      </div>
    );
  }

  return (
    <img
      src={info.src}
      alt={alt || info.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
