import { f1Data } from '@/data/pipeline';

/**
 * Baseline vs fine-tuned classifier, micro & macro F1. Paired horizontal
 * bars, direct-labeled. Shows a pending state until the classifier metrics
 * are filled in from eval/emotion_metrics.json.
 */
export default function F1Compare() {
  const { baseline, classifier } = f1Data;
  const rows = [
    { metric: 'macro-F1 (rare classes count equally)', base: baseline.macroF1, model: classifier.macroF1 },
    { metric: 'micro-F1 (every prediction counts once)', base: baseline.microF1, model: classifier.microF1 },
  ];

  const W = 800;
  const LABEL_W = 300;
  const PAD_R = 70;
  const GROUP_H = 74;
  const H = rows.length * GROUP_H + 10;
  const plotW = W - LABEL_W - PAD_R;

  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        Emotion classifier vs baseline — GoEmotions held-out test set (threshold 0.30)
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" className="w-full"
        aria-label="F1 comparison between TF-IDF baseline and fine-tuned DistilRoBERTa">
        {rows.map((r, i) => {
          const y0 = i * GROUP_H + 6;
          return (
            <g key={r.metric}>
              <text x={LABEL_W - 10} y={y0 + 16} textAnchor="end" fontSize="12.5" className="fill-ink/75">
                {r.metric}
              </text>
              {/* baseline bar */}
              <rect x={LABEL_W} y={y0} width={Math.max(r.base * plotW, 3)} height={16} rx={4} fill="#8A94A6" />
              <text x={LABEL_W + r.base * plotW + 8} y={y0 + 12.5} fontSize="11.5"
                className="fill-ink/70" fontFamily="var(--font-plex-mono)">
                {r.base.toFixed(3)}
              </text>
              {/* model bar */}
              {r.model != null ? (
                <>
                  <rect x={LABEL_W} y={y0 + 22} width={Math.max(r.model * plotW, 3)} height={16} rx={4} fill="#177A53" />
                  <text x={LABEL_W + r.model * plotW + 8} y={y0 + 34.5} fontSize="11.5"
                    className="fill-ink/70" fontFamily="var(--font-plex-mono)">
                    {r.model.toFixed(3)}
                  </text>
                </>
              ) : (
                <text x={LABEL_W} y={y0 + 34} fontSize="11" className="fill-ink/40"
                  fontFamily="var(--font-plex-mono)">
                  training in progress…
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex items-center gap-5 font-mono text-[0.7rem] text-ink/60">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: '#8A94A6' }} />
          {baseline.name}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-sage" />
          {classifier.name}
        </span>
      </div>
    </figure>
  );
}
