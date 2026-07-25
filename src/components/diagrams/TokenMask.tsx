const INK = '#23312E';

/** Step 5 diagram: assistant-only loss masking + sequence packing, shown on
 *  an actual miniature conversation. */
export default function TokenMask() {
  // one miniature conversation, segment widths ~ token counts
  const segs = [
    { label: 'system prompt', w: 120, trained: false },
    { label: 'user: "I keep panicking at work…"', w: 150, trained: false },
    { label: 'assistant: "That sounds exhausting — when did it start?"', w: 210, trained: true },
    { label: 'user: "Since the reorg."', w: 96, trained: false },
    { label: 'assistant: "A reorg can shake your sense of footing…"', w: 184, trained: true },
  ];
  let x = 20;
  const row1 = segs.map((s) => {
    const r = { ...s, x };
    x += s.w + 4;
    return r;
  });
  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        Feature engineering — what the model is (and isn&apos;t) trained on
      </figcaption>
      <svg viewBox="0 0 800 300" role="img" className="w-full"
        aria-label="A conversation rendered as token segments: system and user segments are masked out of the loss, assistant segments carry the training signal; below, multiple conversations packed into fixed-length blocks">
        <text x={20} y={26} fontSize={11.5} fontWeight={600} fill={INK}>1 · Assistant-only loss mask (labels = −100 elsewhere)</text>
        {row1.map((s) => (
          <g key={s.label}>
            <rect x={s.x} y={40} width={s.w} height={34} rx={6}
              fill={s.trained ? '#177A53' : '#23312E'}
              fillOpacity={s.trained ? 0.85 : 0.12}
              stroke={s.trained ? '#177A53' : INK}
              strokeOpacity={s.trained ? 1 : 0.25}
              strokeWidth={1.2} />
            <text x={s.x + s.w / 2} y={61} textAnchor="middle" fontSize={8.5}
              fill={s.trained ? '#F2EFE7' : INK} opacity={s.trained ? 1 : 0.6}>
              {s.label.length > 34 ? s.label.slice(0, 33) + '…' : s.label}
            </text>
          </g>
        ))}
        <text x={20} y={98} fontSize={9.5} fill={INK} opacity={0.6}>
          gradient flows only through the green segments — the model learns to be the supporter, never the seeker
        </text>

        <text x={20} y={136} fontSize={11.5} fontWeight={600} fill={INK}>2 · Windowing (long conversations → overlapping ≤1,024-token samples)</text>
        <rect x={20} y={148} width={420} height={22} rx={5} fill="#3C63C4" fillOpacity={0.15} stroke="#3C63C4" strokeWidth={1} />
        <text x={230} y={163} textAnchor="middle" fontSize={9} fill={INK} opacity={0.65}>one 2,300-token ESConv conversation</text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={20 + i * 140} y={178} width={160} height={18} rx={4}
              fill="#3C63C4" fillOpacity={0.35} stroke="#3C63C4" strokeWidth={1} />
            <text x={100 + i * 140} y={191} textAnchor="middle" fontSize={8.5} fill={INK} opacity={0.7}>window {i + 1}</text>
          </g>
        ))}
        <text x={470} y={191} fontSize={9} fill={INK} opacity={0.6}>2-turn overlap keeps continuity — no data thrown away</text>

        <text x={20} y={230} fontSize={11.5} fontWeight={600} fill={INK}>3 · Greedy packing (10,900 samples → 4,398 full blocks, ~3× fewer steps)</text>
        {[
          [88, 132, 64, 110, 96],
          [150, 70, 120, 88, 62],
        ].map((widths, row) => {
          let bx = 20;
          return (
            <g key={row}>
              <rect x={18} y={242 + row * 26} width={504} height={22} rx={5} fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={1.2} strokeDasharray="4 3" />
              {widths.map((w, i) => {
                const r = (
                  <rect key={i} x={bx + 2} y={244 + row * 26} width={w} height={18} rx={4}
                    fill={['#177A53', '#D05F1E', '#3C63C4', '#A33A8E', '#177A53'][i]}
                    fillOpacity={0.4} />
                );
                bx += w + 4;
                return r;
              })}
              <text x={532} y={257 + row * 26} fontSize={8.5} fill={INK} opacity={0.6}>1,024-token block {row + 1}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
