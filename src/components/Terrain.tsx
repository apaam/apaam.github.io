import type {ReactNode} from 'react';

/* A decorative family of cross-sections. Each ridge masks the lines behind
 * it, so the silhouette stays sharp at every display density. */
const ridges = Array.from({length: 78}, (_, i) => {
  const t = i / 77;
  const y = 200 + 208 * t;
  const peak = (center: number, spread: number, height: number) =>
    height * Math.exp(-(((t - center) / spread) ** 2));

  // Interpolate evenly sampled elevations with a Catmull–Rom spline.
  const heights = [
    0, peak(0.58, 0.27, 42), peak(0.49, 0.18, 88),
    peak(0.21, 0.21, 135) + peak(0.66, 0.2, 68),
    peak(0.33, 0.25, 96) + peak(0.72, 0.16, 90),
    peak(0.4, 0.26, 225) + peak(0.83, 0.15, 68),
    peak(0.26, 0.2, 167) + peak(0.71, 0.2, 60),
    peak(0.62, 0.26, 146), peak(0.46, 0.28, 160),
    peak(0.37, 0.28, 63), 0,
  ].map((height) => Math.round(y - height));
  const slopes = heights.map((_, j) =>
    Math.round(((heights[j + 1] ?? y) - (heights[j - 1] ?? y)) / 6),
  );
  const segments = heights.slice(1).map((next, j) =>
    `C${90 * j + 30} ${heights[j] + slopes[j]} ${90 * j + 60} ${next - slopes[j + 1]} ${90 * (j + 1)} ${next}`,
  );
  return `M0 ${heights[0]}${segments.join('')}`;
});

export default function Terrain({className}: {className: string}): ReactNode {
  return (
    <svg className={className} viewBox="0 0 780 420" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ridge-ink" x1="0" y1="0" x2="0" y2="420" gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" />
          <stop offset=".65" stopColor="currentColor" stopOpacity=".84" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".15" />
        </linearGradient>
      </defs>
      <g stroke="url(#ridge-ink)" strokeLinecap="round">
        {ridges.map((d, i) => (
          <path
            key={i}
            d={`${d} V430 H0Z`}
            fill="var(--paper)"
            strokeWidth={i % 5 === 0 ? 0.95 : 1.85}
            strokeDasharray={i % 5 === 0 ? undefined : '0.1 4.4'}
          />
        ))}
      </g>
    </svg>
  );
}
