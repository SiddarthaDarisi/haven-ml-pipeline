'use client';

import { useMemo, useState } from 'react';
import { lossCurve } from '@/data/pipeline';

const W = 800;
const H = 340;
const M = { top: 24, right: 24, bottom: 42, left: 56 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;

export default function LossCurve() {
  const [hover, setHover] = useState<number | null>(null);

  const { train, evals, xMax, yMin, yMax } = useMemo(() => {
    const train = lossCurve.filter((p) => p.loss != null);
    const evals = lossCurve.filter((p) => p.evalLoss != null);
    const losses = [
      ...train.map((p) => p.loss),
      ...evals.map((p) => p.evalLoss as number),
    ];
    return {
      train,
      evals,
      xMax: Math.max(...lossCurve.map((p) => p.step), 1),
      yMin: losses.length ? Math.min(...losses) : 0,
      yMax: losses.length ? Math.max(...losses) : 1,
    };
  }, []);

  if (lossCurve.length === 0) {
    return (
      <figure className="rounded-xl border border-dashed border-ink/20 bg-white/40 p-8 text-center">
        <p className="font-mono text-sm text-ink/50">
          Training in progress — the loss curve renders here from
          logs/train_log.jsonl when the QLoRA run completes.
        </p>
      </figure>
    );
  }

  const x = (s: number) => M.left + (s / xMax) * PW;
  const y = (l: number) =>
    M.top + (1 - (l - yMin * 0.95) / (yMax * 1.02 - yMin * 0.95)) * PH;

  const trainPath = train
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(p.step).toFixed(1)} ${y(p.loss).toFixed(1)}`)
    .join(' ');
  const evalPath = evals
    .map(
      (p, i) =>
        `${i === 0 ? 'M' : 'L'} ${x(p.step).toFixed(1)} ${y(p.evalLoss as number).toFixed(1)}`
    )
    .join(' ');

  const hoverPoint =
    hover != null
      ? train.reduce((best, p) =>
          Math.abs(p.step - hover) < Math.abs(best.step - hover) ? p : best
        )
      : null;

  const yTicks = [yMin, (yMin + yMax) / 2, yMax].map((v) => Number(v.toFixed(2)));

  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        QLoRA fine-tune — cross-entropy loss (assistant tokens only)
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Training and validation loss curves over optimizer steps"
        onMouseMove={(e) => {
          const rect = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
          const px = ((e.clientX - rect.left) / rect.width) * W;
          setHover(((px - M.left) / PW) * xMax);
        }}
        onMouseLeave={() => setHover(null)}
      >
        {yTicks.map((t) => (
          <g key={t}>
            <line
              x1={M.left}
              x2={W - M.right}
              y1={y(t)}
              y2={y(t)}
              stroke="#23312E"
              strokeOpacity="0.08"
            />
            <text
              x={M.left - 8}
              y={y(t) + 4}
              textAnchor="end"
              fontSize="11"
              className="fill-ink/50"
              fontFamily="var(--font-plex-mono)"
            >
              {t}
            </text>
          </g>
        ))}
        <text
          x={W / 2}
          y={H - 8}
          textAnchor="middle"
          fontSize="11"
          className="fill-ink/50"
          fontFamily="var(--font-plex-mono)"
        >
          optimizer step
        </text>

        <path d={trainPath} fill="none" stroke="#177A53" strokeWidth="2" />
        {evalPath && (
          <path
            d={evalPath}
            fill="none"
            stroke="#D05F1E"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
        )}
        {evals.map((p) => (
          <circle
            key={p.step}
            cx={x(p.step)}
            cy={y(p.evalLoss as number)}
            r="4"
            fill="#D05F1E"
            stroke="#F2EFE7"
            strokeWidth="2"
          />
        ))}

        {hoverPoint && (
          <g>
            <line
              x1={x(hoverPoint.step)}
              x2={x(hoverPoint.step)}
              y1={M.top}
              y2={H - M.bottom}
              stroke="#23312E"
              strokeOpacity="0.25"
            />
            <circle
              cx={x(hoverPoint.step)}
              cy={y(hoverPoint.loss)}
              r="4.5"
              fill="#177A53"
              stroke="#F2EFE7"
              strokeWidth="2"
            />
            <g
              transform={`translate(${Math.min(x(hoverPoint.step) + 10, W - 170)}, ${M.top + 6})`}
            >
              <rect width="160" height="44" rx="6" fill="#23312E" />
              <text x="10" y="18" fontSize="11" fill="#F2EFE7" fontFamily="var(--font-plex-mono)">
                step {hoverPoint.step}
              </text>
              <text x="10" y="34" fontSize="11" fill="#F2EFE7" fontFamily="var(--font-plex-mono)">
                loss {hoverPoint.loss.toFixed(3)}
              </text>
            </g>
          </g>
        )}
      </svg>
      <div className="mt-2 flex items-center justify-between font-mono text-[0.7rem] text-ink/60">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-5 bg-sage" /> training loss
          (logged every 5 steps)
        </span>
        <span className="text-ink/45">
          final held-out validation: loss 2.281 · perplexity 9.79 (base 32.59)
        </span>
      </div>
    </figure>
  );
}
