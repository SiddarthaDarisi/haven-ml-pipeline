const INK = '#23312E';

/** Step 7 diagram: QLoRA anatomy + the 8GB VRAM budget, including the
 *  chunked cross-entropy trick that made training possible. */
export default function QloraDiagram() {
  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        QLoRA anatomy — what trains, what stays frozen, and where the VRAM goes
      </figcaption>
      <svg viewBox="0 0 800 330" role="img" className="w-full"
        aria-label="Left: frozen 4-bit transformer with small trainable LoRA adapters. Right: the 8GB VRAM budget bar and the chunked cross-entropy fix">
        {/* left: LoRA anatomy */}
        <text x={30} y={28} fontSize={12} fontWeight={600} fill={INK}>Inside every attention &amp; MLP layer</text>
        <rect x={30} y={42} width={200} height={120} rx={10} fill="#23312E" fillOpacity={0.1} stroke={INK} strokeOpacity={0.45} strokeWidth={1.4} />
        <text x={130} y={66} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK}>W (frozen)</text>
        <text x={130} y={84} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.6}>base weights · 4-bit NF4</text>
        <text x={130} y={99} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.6}>never updated</text>
        <text x={130} y={122} textAnchor="middle" fontSize={20} fill={INK} opacity={0.35}>❄</text>

        <text x={258} y={106} textAnchor="middle" fontSize={18} fill={INK} opacity={0.6}>+</text>

        <rect x={286} y={54} width={80} height={44} rx={8} fill="#177A53" fillOpacity={0.85} />
        <text x={326} y={73} textAnchor="middle" fontSize={11} fontWeight={600} fill="#F2EFE7">A</text>
        <text x={326} y={88} textAnchor="middle" fontSize={8.5} fill="#F2EFE7" opacity={0.85}>4096 × 16</text>
        <rect x={286} y={112} width={80} height={44} rx={8} fill="#177A53" fillOpacity={0.85} />
        <text x={326} y={131} textAnchor="middle" fontSize={11} fontWeight={600} fill="#F2EFE7">B</text>
        <text x={326} y={146} textAnchor="middle" fontSize={8.5} fill="#F2EFE7" opacity={0.85}>16 × 4096</text>
        <text x={326} y={44} textAnchor="middle" fontSize={9.5} fill="#177A53" fontWeight={600}>LoRA r=16 · trains</text>

        <text x={30} y={196} fontSize={10} fill={INK} opacity={0.65}>
          output = W·x + B·(A·x) — the tiny green matrices (~0.75% of parameters)
        </text>
        <text x={30} y={211} fontSize={10} fill={INK} opacity={0.65}>
          learn the therapy-companion behavior; the frozen base keeps its knowledge
        </text>

        {/* right: VRAM budget */}
        <text x={440} y={28} fontSize={12} fontWeight={600} fill={INK}>The 8 GB VRAM budget (why every trick mattered)</text>
        {[
          { label: '4-bit base weights', gb: 'GB', w: 150, color: '#23312E', op: 0.35, note: '' },
          { label: 'activations + checkpointing', w: 62, color: '#3C63C4', op: 0.6 },
          { label: 'LoRA + grads', w: 30, color: '#177A53', op: 0.85 },
          { label: 'loss logits (chunked!)', w: 26, color: '#D05F1E', op: 0.8 },
          { label: 'Windows desktop', w: 34, color: '#A33A8E', op: 0.5 },
        ].map((seg, i, arr) => {
          const x0 = 440 + arr.slice(0, i).reduce((s, a) => s + a.w + 2, 0);
          return (
            <g key={seg.label}>
              <rect x={x0} y={44} width={seg.w} height={30} rx={4} fill={seg.color} fillOpacity={seg.op} />
            </g>
          );
        })}
        <rect x={438} y={42} width={310} height={34} rx={6} fill="none" stroke={INK} strokeOpacity={0.4} strokeWidth={1.3} />
        <text x={750} y={64} fontSize={9.5} fill={INK} opacity={0.6} textAnchor="start">8 GB</text>
        {[
          ['#23312E', '4-bit base weights'],
          ['#3C63C4', 'activations (gradient checkpointing)'],
          ['#177A53', 'LoRA adapters + gradients'],
          ['#D05F1E', 'loss logits — chunked cross-entropy'],
          ['#A33A8E', 'Windows desktop overhead'],
        ].map(([c, l], i) => (
          <g key={l}>
            <rect x={440} y={88 + i * 16} width={9} height={9} rx={2} fill={c} fillOpacity={0.7} />
            <text x={455} y={96 + i * 16} fontSize={9.5} fill={INK} opacity={0.7}>{l}</text>
          </g>
        ))}

        {/* chunked CE explainer */}
        <text x={30} y={248} fontSize={12} fontWeight={600} fill={INK}>The chunked cross-entropy fix</text>
        <rect x={30} y={258} width={330} height={26} rx={5} fill="#D05F1E" fillOpacity={0.12} stroke="#D05F1E" strokeWidth={1.1} strokeDasharray="4 3" />
        <text x={195} y={275} textAnchor="middle" fontSize={9} fill={INK} opacity={0.65}>
          naive: [1,024 × 128,256] fp32 logits + grads ≈ 1.5 GB spike → thrash
        </text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={30 + i * 42} y={294} width={38} height={18} rx={4}
            fill="#177A53" fillOpacity={0.55} />
        ))}
        <text x={380} y={307} fontSize={9} fill={INK} opacity={0.65}>
          fixed: 128-token slices under re-computation — peak ~65 MB, same math
        </text>
        <text x={440} y={248} fontSize={10} fill={INK} opacity={0.65}>optimizer: paged 8-bit AdamW (state lives in system RAM)</text>
        <text x={440} y={264} fontSize={10} fill={INK} opacity={0.65}>effective batch: 1 block × 16 accumulation ≈ 16k tokens/step</text>
        <text x={440} y={280} fontSize={10} fill={INK} opacity={0.65}>lr 2e-4 cosine · warmup 3% · grad clip 0.3 · 2 epochs</text>
      </svg>
    </figure>
  );
}
