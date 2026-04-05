'use client';

interface LiquidProgressProps {
  percent: number;
  color: string;
}

export function LiquidProgress({ percent, color }: LiquidProgressProps) {
  const clampedPercent = Math.min(100, Math.max(0, percent));
  const width = clampedPercent * 2;

  return (
    <div className="liquid-progress-wrapper">
      <svg viewBox="0 0 200 20" className="liquid-bar">
        <defs>
          <clipPath id={`clip-${percent}`}>
            <rect x="0" y="0" width={width} height="20" rx="10" />
          </clipPath>
        </defs>
        <path
          d="M0,10 Q25,5 50,10 T100,10 T150,10 T200,10 V20 H0 Z"
          fill={color}
          clipPath={`url(#clip-${percent})`}
          className="wave-path"
        />
      </svg>
    </div>
  );
}