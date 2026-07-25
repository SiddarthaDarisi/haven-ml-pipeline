const INK = '#23312E';

/** Step 3 diagram: four raw sources funneling through cleaning operations
 *  into the three splits, with real counts at every stage. */
export default function DataFlow() {
  const srcs = [
    { name: 'EmpatheticDialogues', n: '24,850 convs', color: '#177A53' },
    { name: 'ESConv', n: '1,300 convs', color: '#D05F1E' },
    { name: 'CounselChat', n: '3,512 pairs', color: '#3C63C4' },
    { name: 'Safety set (hand-written)', n: '14 seeds', color: '#A33A8E' },
  ];
  const ops = [
    'normalize whitespace · fix mojibake',
    'merge same-speaker turns · end on assistant',
    'drop <80 or >4,000-char responses',
    'SHA-1 dedupe: −1,474 exact duplicates',
    'convert all to chat-message format',
  ];
  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        Data flow — raw sources → cleaning funnel → reproducible splits
      </figcaption>
      <svg viewBox="0 0 800 320" role="img" className="w-full"
        aria-label="Four datasets flow through five cleaning operations into train, validation, and test splits">
        {srcs.map((s, i) => (
          <g key={s.name}>
            <rect x={20 + i * 195} y={16} width={180} height={48} rx={8}
              fill="#F2EFE7" stroke={s.color} strokeWidth={1.4} />
            <text x={110 + i * 195} y={36} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={INK}>{s.name}</text>
            <text x={110 + i * 195} y={53} textAnchor="middle" fontSize={10} fill={INK} opacity={0.6}>{s.n}</text>
            <path d={`M ${110 + i * 195} 64 L 400 108`} stroke={INK} strokeOpacity={0.35} strokeWidth={1.3} fill="none" markerEnd="url(#dfarr)" />
          </g>
        ))}

        <rect x={230} y={112} width={340} height={102} rx={10} fill="#D05F1E" fillOpacity={0.07} stroke="#D05F1E" strokeWidth={1.4} />
        <text x={400} y={132} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK}>Cleaning funnel (data_prep.py, seed 42)</text>
        {ops.map((op, i) => (
          <text key={op} x={400} y={149 + i * 14} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.65}>{op}</text>
        ))}

        <path d="M 330 214 L 165 252" stroke={INK} strokeOpacity={0.35} strokeWidth={1.3} fill="none" markerEnd="url(#dfarr)" />
        <path d="M 400 214 L 400 252" stroke={INK} strokeOpacity={0.35} strokeWidth={1.3} fill="none" markerEnd="url(#dfarr)" />
        <path d="M 470 214 L 635 252" stroke={INK} strokeOpacity={0.35} strokeWidth={1.3} fill="none" markerEnd="url(#dfarr)" />

        <rect x={60} y={256} width={210} height={48} rx={8} fill="#177A53" fillOpacity={0.1} stroke="#177A53" strokeWidth={1.4} />
        <text x={165} y={276} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK}>train · 10,752</text>
        <text x={165} y={293} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.6}>~3.2M target tokens</text>

        <rect x={305} y={256} width={190} height={48} rx={8} fill="#3C63C4" fillOpacity={0.1} stroke="#3C63C4" strokeWidth={1.4} />
        <text x={400} y={276} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK}>validation · 695</text>
        <text x={400} y={293} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.6}>tuning decisions only</text>

        <rect x={530} y={256} width={210} height={48} rx={8} fill="#A33A8E" fillOpacity={0.1} stroke="#A33A8E" strokeWidth={1.4} />
        <text x={635} y={276} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK}>test · 696</text>
        <text x={635} y={293} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.6}>touched once, at the end</text>

        <defs>
          <marker id="dfarr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill={INK} fillOpacity={0.4} />
          </marker>
        </defs>
      </svg>
    </figure>
  );
}
