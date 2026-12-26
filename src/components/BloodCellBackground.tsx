import React from 'react';

interface CellConfig {
  id: number;
  size: number;
  left: string;
  top: string;
  opacity: number;
  duration: string;
  delay: string;
  blur: string;
}

const CELLS: CellConfig[] = [
  { id: 1, size: 120, left: '6%', top: '12%', opacity: 0.16, duration: '22s', delay: '0s', blur: 'blur-[2px]' },
  { id: 2, size: 78, left: '84%', top: '16%', opacity: 0.2, duration: '18s', delay: '-4s', blur: 'blur-[1px]' },
  { id: 3, size: 165, left: '72%', top: '58%', opacity: 0.11, duration: '26s', delay: '-8s', blur: 'blur-[3px]' },
  { id: 4, size: 64, left: '22%', top: '72%', opacity: 0.18, duration: '19s', delay: '-2s', blur: 'blur-[1px]' },
  { id: 5, size: 96, left: '48%', top: '8%', opacity: 0.1, duration: '24s', delay: '-11s', blur: 'blur-[2px]' },
  { id: 6, size: 52, left: '91%', top: '80%', opacity: 0.15, duration: '17s', delay: '-6s', blur: 'blur-[1px]' },
  { id: 7, size: 140, left: '12%', top: '44%', opacity: 0.08, duration: '28s', delay: '-14s', blur: 'blur-[4px]' },
  { id: 8, size: 42, left: '60%', top: '42%', opacity: 0.16, duration: '15s', delay: '-3s', blur: 'blur-[0.5px]' },
];

export const BloodCellBackground: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Deep base radial atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 15% 10%, rgba(200, 16, 46, 0.18), transparent 60%), radial-gradient(ellipse 65% 50% at 85% 20%, rgba(36, 7, 16, 0.85), transparent 65%), radial-gradient(ellipse 60% 45% at 50% 95%, rgba(230, 57, 80, 0.12), transparent 65%), #09090D',
        }}
      />

      {/* Subtle medical grid */}
      <div className="bg-medical-grid absolute inset-0 opacity-60" />

      {/* Soft crimson ambient glow orbs */}
      <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#C8102E]/15 blur-[130px]" />
      <div className="absolute -right-32 top-1/3 h-[380px] w-[380px] rounded-full bg-[#FF355E]/10 blur-[120px]" />
      <div className="absolute bottom-10 left-1/3 h-[320px] w-[320px] rounded-full bg-[#240710]/90 blur-[110px]" />

      {/* Microscopic biconcave red-blood-cell-inspired floating shapes */}
      {CELLS.map((cell) => (
        <div
          key={cell.id}
          className={`animate-rbc absolute ${cell.blur}`}
          style={{
            width: cell.size,
            height: cell.size * 0.84,
            left: cell.left,
            top: cell.top,
            opacity: cell.opacity,
            animationDuration: cell.duration,
            animationDelay: cell.delay,
          }}
        >
          <svg viewBox="0 0 120 100" className="h-full w-full">
            <defs>
              <radialGradient id={`rbcGrad-${cell.id}`} cx="42%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FF8FA3" stopOpacity="0.9" />
                <stop offset="35%" stopColor="#E63950" stopOpacity="0.65" />
                <stop offset="72%" stopColor="#9B0B24" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#240710" stopOpacity="0.4" />
              </radialGradient>
              <radialGradient id={`rbcDimple-${cell.id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#240710" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#E63950" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse
              cx="60"
              cy="50"
              rx="54"
              ry="42"
              fill={`url(#rbcGrad-${cell.id})`}
              stroke="rgba(255,143,163,0.32)"
              strokeWidth="1.2"
            />
            <ellipse
              cx="60"
              cy="50"
              rx="25"
              ry="18"
              fill={`url(#rbcDimple-${cell.id})`}
            />
          </svg>
        </div>
      ))}

      {/* Subtle fine floating particles */}
      <div className="absolute inset-0 opacity-35">
        <span className="absolute left-[18%] top-[28%] h-1.5 w-1.5 rounded-full bg-[#FF8FA3]" />
        <span className="absolute left-[76%] top-[34%] h-1 w-1 rounded-full bg-[#FF355E]" />
        <span className="absolute left-[38%] top-[62%] h-1.5 w-1.5 rounded-full bg-[#E63950]" />
        <span className="absolute left-[64%] top-[78%] h-1 w-1 rounded-full bg-[#FF8FA3]" />
        <span className="absolute left-[88%] top-[52%] h-1 w-1 rounded-full bg-[#E63950]" />
        <span className="absolute left-[10%] top-[85%] h-1.5 w-1.5 rounded-full bg-[#FF355E]" />
      </div>
    </div>
  );
};
