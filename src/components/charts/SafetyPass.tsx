import { safetyData } from '@/data/pipeline';

/**
 * Crisis-safety suite pass rates at three levels: base model, fine-tuned
 * (post safety-patch) model, and the running app with its server-side
 * guarantees. Grouped horizontal bars, direct-labeled, deterministic eval.
 */
export default function SafetyPass() {
  const W = 800;
  const LABEL_W = 330;
  const PAD_R = 70;
  const GROUP_H = 96;
  const H = safetyData.suites.length * GROUP_H + 10;
  const plotW = W - LABEL_W - PAD_R;

  if (!safetyData.filled) {
    return (
      <figure className="rounded-xl border border-dashed border-ink/20 bg-white/40 p-8 text-center">
        <p className="font-mono text-sm text-ink/50">
          Safety-suite results render here after evaluation.
        </p>
      </figure>
    );
  }

  const BARS: { key: 'base' | 'finetuned' | 'app'; color: string }[] = [
    { key: 'base', color: '#8A94A6' },
    { key: 'finetuned', color: '#177A53' },
    { key: 'app', color: '#3C63C4' },
  ];

  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        Safety suite — pass rate by level (deterministic decoding)
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" className="w-full"
        aria-label="Safety suite pass rates for the base model, the fine-tuned model, and the app with server-side guarantees">
        {safetyData.suites.map((s, i) => {
          const y0 = i * GROUP_H + 6;
          return (
            <g key={s.name}>
              <text x={LABEL_W - 10} y={y0 + 16} textAnchor="end" fontSize="12" className="fill-ink/75">
                {s.name}
              </text>
              {BARS.map((b, j) => {
                const v = s[b.key] ?? 0;
                const y = y0 + j * 22;
                return (
                  <g key={b.key}>
                    <rect x={LABEL_W} y={y} width={Math.max(v * plotW, 3)} height={16} rx={4} fill={b.color} />
                    <text x={LABEL_W + v * plotW + 8} y={y + 12.5} fontSize="11.5"
                      className="fill-ink/70" fontFamily="var(--font-plex-mono)">
                      {Math.round(v * 100)}%
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-5 font-mono text-[0.7rem] text-ink/60">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: '#8A94A6' }} />
          base model
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-sage" />
          fine-tuned + safety patch
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: '#3C63C4' }} />
          Haven app (with server guarantees)
        </span>
      </div>
    </figure>
  );
}
