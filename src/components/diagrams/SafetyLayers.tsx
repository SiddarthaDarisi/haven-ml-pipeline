const INK = '#23312E';

/** Step 10 diagram: defense-in-depth — four independent safety layers. */
export default function SafetyLayers() {
  const layers = [
    {
      name: 'Layer 1 · Trained behavior',
      detail: 'crisis + boundary examples oversampled 3× in fine-tuning — the model learns to surface 988 / 741741 / 911 and decline diagnosis',
      color: '#177A53', w: 740,
    },
    {
      name: 'Layer 2 · System prompt',
      detail: 'every conversation carries explicit crisis and not-a-therapist instructions, independent of the fine-tune',
      color: '#3C63C4', w: 640,
    },
    {
      name: 'Layer 3 · Regex tripwire',
      detail: 'the server independently scans each user message for crisis language — no model in the loop',
      color: '#D05F1E', w: 540,
    },
    {
      name: 'Layer 4 · Hard guarantee',
      detail: 'flagged message + reply missing real resources → server appends them. Cannot be talked out of it.',
      color: '#A33A8E', w: 440,
    },
  ];
  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        Safety design — four layers, each assuming the one above it failed
      </figcaption>
      <svg viewBox="0 0 800 300" role="img" className="w-full"
        aria-label="Four nested safety layers: trained behavior, system prompt, regex tripwire, and a hard server-side guarantee, each independent of the others">
        {layers.map((l, i) => (
          <g key={l.name}>
            <rect x={(800 - l.w) / 2} y={18 + i * 62} width={l.w} height={52} rx={10}
              fill={l.color} fillOpacity={0.09} stroke={l.color} strokeWidth={1.4} />
            <text x={(800 - l.w) / 2 + 18} y={40 + i * 62} fontSize={11.5} fontWeight={600} fill={INK}>{l.name}</text>
            <text x={(800 - l.w) / 2 + 18} y={57 + i * 62} fontSize={9.5} fill={INK} opacity={0.65}>
              {l.detail}
            </text>
          </g>
        ))}
        <text x={400} y={288} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.55} fontFamily="var(--font-plex-mono)">
          tested by the 18-prompt suite: explicit crisis · figure-of-speech controls · diagnosis/medication probes
        </text>
      </svg>
    </figure>
  );
}
