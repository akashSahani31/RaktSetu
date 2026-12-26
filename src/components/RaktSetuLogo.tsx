import React from 'react';

interface RaktSetuLogoProps {
  compact?: boolean;
  label?: string;
}

export const RaktSetuLogo: React.FC<RaktSetuLogoProps> = ({ compact = false, label = 'RaktSetu' }) => {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF355E] via-[#E63950] to-[#8F0D24] shadow-[0_0_24px_rgba(230,57,80,0.45)]">
        <svg viewBox="0 0 36 36" className="h-6 w-6" aria-hidden="true">
          <path
            d="M18 4 C18 4 8 15.5 8 22.5 C8 28 12.5 32 18 32 C23.5 32 28 28 28 22.5 C28 15.5 18 4 18 4 Z"
            fill="rgba(255,255,255,0.18)"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <path
            d="M11 22.5 L14.5 22.5 L16 18.5 L18 26 L20 20 L21.5 22.5 L25 22.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight text-white">
            {label}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#FF8FA3]/90">
            Blood Bridge
          </span>
        </div>
      )}
    </div>
  );
};
