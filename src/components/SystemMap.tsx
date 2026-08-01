/**
 * Closing diagram: the entire Haven system in one picture — every data
 * source, every pipeline stage, every trained artifact, and the running app.
 */

const INK = '#23312E';

function Box({
  x, y, w, h, stroke, fill = '#F2EFE7', title, lines, titleSize = 12,
}: {
  x: number; y: number; w: number; h: number; stroke: string; fill?: string;
  title: string; lines?: string[]; titleSize?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth={1.4} />
      <text x={x + w / 2} y={y + 17} textAnchor="middle" fontSize={titleSize} fontWeight={600} fill={INK}>
        {title}
      </text>
      {lines?.map((l, i) => (
        <text key={i} x={x + w / 2} y={y + 32 + i * 13} textAnchor="middle" fontSize={9.5} fill={INK} opacity={0.62}>
          {l}
        </text>
      ))}
    </g>
  );
}

function Band({ y, label }: { y: number; label: string }) {
  return (
    <text x={16} y={y} fontSize={10} fontWeight={500} fill={INK} opacity={0.45}
      fontFamily="var(--font-plex-mono)" style={{ textTransform: 'uppercase', letterSpacing: '0.15em' }}>
      {label}
    </text>
  );
}

export default function SystemMap() {
  return (
    <section id="system" className="scroll-mt-16 border-b border-ink/10 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm font-medium text-sage">map</span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
            The whole system
          </span>
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
          One picture, end to end
        </h2>
        <p className="mt-2 max-w-2xl font-display text-lg italic text-ink/60">
          Four data sources become three trained/derived models, one knowledge
          base, and a single private application.
        </p>

        <figure className="mt-8 overflow-x-auto rounded-xl border border-ink/10 bg-white/50 p-5">
          <svg viewBox="0 0 800 640" role="img" className="w-full min-w-[640px]"
            aria-label="System map: datasets flow through cleaning, EDA and feature engineering into QLoRA fine-tuning and classifier training; public health documents flow into an embedded knowledge base; the resulting models power a local FastAPI and Next.js app with SQLite storage.">

            {/* ===== band 1: raw sources ===== */}
            <Band y={30} label="1 · raw sources" />
            <Box x={30} y={44} w={168} h={56} stroke="#3C63C4" title="Support dialogues"
              lines={['EmpatheticDialogues · ESConv', 'CounselChat · safety set']} />
            <Box x={222} y={44} w={150} h={56} stroke="#A33A8E" title="GoEmotions"
              lines={['54k texts', '28 emotion labels']} />
            <Box x={396} y={44} w={168} h={56} stroke="#177A53" title="Public-domain guides"
              lines={['NIMH · VA · NIH · MedlinePlus', '36 documents']} />
            <Box x={588} y={44} w={182} h={56} stroke="#D05F1E" title="Crisis eval prompts"
              lines={['18 hand-written probes', 'crisis · controls · boundaries']} />

            {/* ===== band 2: pipeline ===== */}
            <Band y={148} label="2 · pipeline" />
            <Box x={30} y={162} w={168} h={66} stroke="#3C63C4" title="Clean · dedupe · split"
              lines={['1,474 duplicates removed', '10,752 train convs', '695 val · 696 test']} />
            <Box x={222} y={162} w={150} h={66} stroke="#A33A8E" title="Multi-hot encode"
              lines={['28-dim targets', '128-token truncation']} />
            <Box x={396} y={162} w={168} h={66} stroke="#177A53" title="Chunk + embed"
              lines={['326 passages', 'MiniLM 384-dim', 'cosine index']} />

            <Box x={30} y={252} w={168} h={66} stroke="#3C63C4" title="Mask · window · pack"
              lines={['assistant-only loss', '1024-token blocks', 'chunked cross-entropy']} />
            <Box x={222} y={252} w={150} h={66} stroke="#A33A8E" title="Train + tune"
              lines={['DistilRoBERTa · 3 epochs', 'per-class thresholds', 'beats TF-IDF baseline']} />

            {/* ===== band 3: trained artifacts ===== */}
            <Band y={366} label="3 · trained artifacts" />
            <Box x={30} y={380} w={168} h={62} stroke="#3C63C4" title="QLoRA adapters"
              lines={['Llama 3.2 3B (+3.1 8B)', 'r=16 · ~0.75% of 3B params']} />
            <Box x={222} y={380} w={150} h={62} stroke="#A33A8E" title="Emotion classifier"
              lines={['micro-F1 0.563', 'macro-F1 0.433']} />
            <Box x={396} y={380} w={168} h={62} stroke="#177A53" title="Vector store"
              lines={['kb_embeddings.npy', '+ source metadata']} />
            <Box x={588} y={380} w={182} h={62} stroke="#D05F1E" title="Eval reports"
              lines={['perplexity vs base', 'safety pass rates', 'side-by-side samples']} />

            {/* ===== band 4: the app ===== */}
            <Band y={488} label="4 · the running app" />
            <rect x={30} y={502} width={740} height={112} rx={10}
              fill="#23312E" fillOpacity={0.05} stroke={INK} strokeOpacity={0.35} strokeWidth={1.4} />
            <text x={400} y={524} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK}>
              Haven — FastAPI :8008 · Next.js :3005 · SQLite · Whisper STT · Kokoro TTS
            </text>
            <text x={400} y={545} textAnchor="middle" fontSize={10.5} fill={INK} opacity={0.65}>
              every message → emotion chips + mood log · retrieval-grounded replies with citations
            </text>
            <text x={400} y={562} textAnchor="middle" fontSize={10.5} fill={INK} opacity={0.65}>
              crisis tripwire guarantees 988 / 741741 / 911 · session summaries feed the next conversation
            </text>
            <text x={400} y={588} textAnchor="middle" fontSize={10} fill={INK} opacity={0.45}
              fontFamily="var(--font-plex-mono)">
              fully offline — models, audio, and every word stay on this machine
            </text>

            {/* ===== arrows ===== */}
            <defs>
              <marker id="sysarr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M 0 0 L 7 3.5 L 0 7 z" fill={INK} fillOpacity={0.45} />
              </marker>
            </defs>
            <g stroke={INK} strokeOpacity={0.4} strokeWidth={1.4} fill="none">
              {/* sources -> pipeline */}
              <path d="M 114 100 L 114 156" markerEnd="url(#sysarr)" />
              <path d="M 297 100 L 297 156" markerEnd="url(#sysarr)" />
              <path d="M 480 100 L 480 156" markerEnd="url(#sysarr)" />
              {/* pipeline stage 1 -> stage 2 */}
              <path d="M 114 228 L 114 246" markerEnd="url(#sysarr)" />
              <path d="M 297 228 L 297 246" markerEnd="url(#sysarr)" />
              {/* pipeline -> artifacts */}
              <path d="M 114 318 L 114 374" markerEnd="url(#sysarr)" />
              <path d="M 297 318 L 297 374" markerEnd="url(#sysarr)" />
              <path d="M 480 228 L 480 374" markerEnd="url(#sysarr)" />
              {/* crisis prompts -> eval reports */}
              <path d="M 679 100 L 679 374" markerEnd="url(#sysarr)" />
              {/* adapters + eval cross-link */}
              <path d="M 198 411 L 582 411" strokeDasharray="4 4" markerEnd="url(#sysarr)" />
              {/* artifacts -> app */}
              <path d="M 114 442 L 114 496" markerEnd="url(#sysarr)" />
              <path d="M 297 442 L 297 496" markerEnd="url(#sysarr)" />
              <path d="M 480 442 L 480 496" markerEnd="url(#sysarr)" />
              <path d="M 679 442 L 679 496" markerEnd="url(#sysarr)" />
            </g>
            <text x={390} y={404} textAnchor="middle" fontSize={9} fill={INK} opacity={0.5}
              fontFamily="var(--font-plex-mono)">
              evaluated against base model
            </text>
          </svg>
          <figcaption className="mt-3 text-center font-mono text-[0.65rem] text-ink/45">
            The full system: raw sources (1) flow through the pipeline (2) into trained artifacts (3) that power the app (4).
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
