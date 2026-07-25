import type { Accent, BarDatum } from '@/lib/types';

const ACCENT_HEX: Record<Accent, string> = {
  sage: '#177A53',
  ember: '#D05F1E',
  harbor: '#3C63C4',
  orchid: '#A33A8E',
};

/**
 * Horizontal bar chart. Direct value labels on every bar (few bars, so
 * labeling all is intentional), thin marks with rounded data-ends, recessive
 * axis. Rendered as static, accessible SVG.
 */
export default function BarChart({
  title,
  data,
  valueLabel,
  accent = 'sage',
}: {
  title: string;
  data: BarDatum[];
  valueLabel: string;
  accent?: Accent;
}) {
  const W = 800;
  const ROW = 34;
  const LABEL_W = 220;
  const PAD_R = 70;
  const H = data.length * ROW + 16;
  const max = Math.max(...data.map((d) => d.value));
  const plotW = W - LABEL_W - PAD_R;

  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        {title}
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} className="w-full">
        {data.map((d, i) => {
          const y = i * ROW + 8;
          const w = Math.max((d.value / max) * plotW, 3);
          const color = ACCENT_HEX[d.accent ?? accent];
          return (
            <g key={d.label}>
              <title>{`${d.label}: ${d.value.toLocaleString()} ${valueLabel}`}</title>
              <text
                x={LABEL_W - 10}
                y={y + 13}
                textAnchor="end"
                className="fill-ink/75"
                fontSize="12.5"
              >
                {d.label}
              </text>
              <rect
                x={LABEL_W}
                y={y}
                width={w}
                height={18}
                rx={4}
                fill={color}
              />
              <text
                x={LABEL_W + w + 8}
                y={y + 13}
                fontSize="12"
                className="fill-ink/70"
                fontFamily="var(--font-plex-mono)"
              >
                {d.value.toLocaleString()}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-right font-mono text-[0.65rem] text-ink/40">
        {valueLabel}
      </p>
    </figure>
  );
}
