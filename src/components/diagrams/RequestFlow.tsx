const INK = '#23312E';

/** Step 9 diagram: the life of one message, in order, with timings. */
export default function RequestFlow() {
  const steps = [
    { n: 1, who: 'You', what: 'speak or type', detail: 'mic → Whisper STT (local)', color: '#3C63C4' },
    { n: 2, who: 'Classifier', what: 'senses emotion', detail: '28 scores · ~10 ms', color: '#A33A8E' },
    { n: 3, who: 'Safety', what: 'crisis tripwire', detail: 'regex scan, flags message', color: '#D05F1E' },
    { n: 4, who: 'Retriever', what: 'finds guidance', detail: 'top-3 of 326 passages', color: '#177A53' },
    { n: 5, who: 'Memory', what: 'recalls context', detail: 'last 3 session notes', color: '#23312E' },
    { n: 6, who: 'LLM', what: 'writes the reply', detail: 'fine-tuned Llama, 4-bit', color: '#177A53' },
    { n: 7, who: 'Safety', what: 'guarantees resources', detail: '988/741741 appended if missing', color: '#D05F1E' },
    { n: 8, who: 'App', what: 'replies + logs', detail: 'Kokoro voice · SQLite · mood chart', color: '#3C63C4' },
  ];
  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        The life of one message — every hop is local
      </figcaption>
      <svg viewBox="0 0 800 250" role="img" className="w-full"
        aria-label="Eight-step flow of a single chat message from voice input through emotion classification, safety scan, retrieval, memory, generation, safety guarantee, and reply">
        {steps.map((s, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 24 + col * 196;
          const y = 20 + row * 110;
          return (
            <g key={s.n}>
              <rect x={x} y={y} width={172} height={76} rx={9} fill="#F2EFE7" stroke={s.color} strokeWidth={1.4} />
              <circle cx={x + 20} cy={y + 20} r={11} fill={s.color} fillOpacity={0.9} />
              <text x={x + 20} y={y + 24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#F2EFE7">{s.n}</text>
              <text x={x + 40} y={y + 24} fontSize={10.5} fontWeight={600} fill={INK}>{s.who}</text>
              <text x={x + 14} y={y + 46} fontSize={11} fontWeight={600} fill={INK}>{s.what}</text>
              <text x={x + 14} y={y + 63} fontSize={9} fill={INK} opacity={0.6}>{s.detail}</text>
              {i < 7 && (col < 3 ? (
                <path d={`M ${x + 172} ${y + 38} L ${x + 196} ${y + 38}`} stroke={INK} strokeOpacity={0.4} strokeWidth={1.4} markerEnd="url(#rfarr)" />
              ) : (
                <path d={`M ${x + 86} ${y + 96} C ${x + 86} ${y + 106}, 110 ${y + 100}, 110 ${y + 110}`} stroke={INK} strokeOpacity={0.4} strokeWidth={1.4} fill="none" markerEnd="url(#rfarr)" />
              ))}
            </g>
          );
        })}
        <text x={400} y={242} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.5} fontFamily="var(--font-plex-mono)">
          steps 2–4 run in parallel-fast (&lt;100 ms combined); the LLM dominates latency
        </text>
        <defs>
          <marker id="rfarr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill={INK} fillOpacity={0.4} />
          </marker>
        </defs>
      </svg>
    </figure>
  );
}
