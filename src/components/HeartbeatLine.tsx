import React from 'react';

interface HeartbeatLineProps {
  className?: string;
  subtle?: boolean;
}

export const HeartbeatLine: React.FC<HeartbeatLineProps> = ({ className = '', subtle = false }) => {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1000 60"
        preserveAspectRatio="none"
        className={`h-10 w-full ${subtle ? 'opacity-45' : 'opacity-85'}`}
      >
        <defs>
          <linearGradient id="ecgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E63950" stopOpacity="0" />
            <stop offset="25%" stopColor="#E63950" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#FF355E" stopOpacity="1" />
            <stop offset="75%" stopColor="#FF8FA3" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#E63950" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 32 L260 32 L285 32 L298 18 L312 46 L328 6 L346 54 L362 24 L375 32 L540 32 L565 32 L578 20 L592 44 L608 10 L624 52 L640 26 L652 32 L1000 32"
          fill="none"
          stroke="url(#ecgGrad)"
          strokeWidth={subtle ? '1.5' : '2.2'}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ecg"
        />
        <path
          d="M0 32 L1000 32"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};
