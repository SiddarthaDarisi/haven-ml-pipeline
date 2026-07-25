/** Deployment architecture: all local processes, no network egress. */
export default function ArchDiagram() {
  return (
    <figure className="rounded-xl border border-ink/10 bg-white/50 p-5">
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-[0.15em] text-ink/60">
        Deployment — everything on one machine, zero conversation data leaves it
      </figcaption>
      <svg viewBox="0 0 800 400" role="img" className="w-full"
        aria-label="Architecture diagram: Next.js front end with voice talking to a FastAPI server that owns the fine-tuned LLM, the emotion classifier, retrieval over a local knowledge base, a safety layer, local speech models, and SQLite storage">
        {/* Browser / Next.js */}
        <rect x="26" y="130" width="184" height="120" rx="10" fill="#3C63C4" fillOpacity="0.12" stroke="#3C63C4" strokeWidth="1.5" />
        <text x="118" y="162" textAnchor="middle" fontSize="14" fontWeight="600" className="fill-ink">Next.js UI</text>
        <text x="118" y="183" textAnchor="middle" fontSize="10.5" className="fill-ink/60">chat · voice in/out</text>
        <text x="118" y="199" textAnchor="middle" fontSize="10.5" className="fill-ink/60">mood dashboard · sessions</text>
        <text x="118" y="215" textAnchor="middle" fontSize="10.5" className="fill-ink/60">breathing exercise</text>

        {/* FastAPI */}
        <rect x="292" y="26" width="230" height="348" rx="10" fill="#177A53" fillOpacity="0.08" stroke="#177A53" strokeWidth="1.5" />
        <text x="407" y="50" textAnchor="middle" fontSize="14" fontWeight="600" className="fill-ink">FastAPI server</text>

        <rect x="310" y="62" width="194" height="42" rx="7" fill="#F2EFE7" stroke="#177A53" strokeWidth="1.2" />
        <text x="407" y="79" textAnchor="middle" fontSize="11.5" fontWeight="600" className="fill-ink">Llama 3.1 8B · 4-bit + QLoRA</text>
        <text x="407" y="95" textAnchor="middle" fontSize="10" className="fill-ink/60">fine-tuned conversation model</text>

        <rect x="310" y="112" width="194" height="42" rx="7" fill="#F2EFE7" stroke="#A33A8E" strokeWidth="1.2" />
        <text x="407" y="129" textAnchor="middle" fontSize="11.5" fontWeight="600" className="fill-ink">DistilRoBERTa emotions</text>
        <text x="407" y="145" textAnchor="middle" fontSize="10" className="fill-ink/60">28 labels · tuned thresholds</text>

        <rect x="310" y="162" width="194" height="42" rx="7" fill="#F2EFE7" stroke="#3C63C4" strokeWidth="1.2" />
        <text x="407" y="179" textAnchor="middle" fontSize="11.5" fontWeight="600" className="fill-ink">RAG retriever</text>
        <text x="407" y="195" textAnchor="middle" fontSize="10" className="fill-ink/60">MiniLM embeddings · cosine top-k</text>

        <rect x="310" y="212" width="194" height="42" rx="7" fill="#F2EFE7" stroke="#D05F1E" strokeWidth="1.2" />
        <text x="407" y="229" textAnchor="middle" fontSize="11.5" fontWeight="600" className="fill-ink">Safety layer</text>
        <text x="407" y="245" textAnchor="middle" fontSize="10" className="fill-ink/60">crisis tripwire + guarantee</text>

        <rect x="310" y="262" width="194" height="42" rx="7" fill="#F2EFE7" stroke="#23312E" strokeOpacity="0.5" strokeWidth="1.2" />
        <text x="407" y="279" textAnchor="middle" fontSize="11.5" fontWeight="600" className="fill-ink">Voice · Whisper + Kokoro</text>
        <text x="407" y="295" textAnchor="middle" fontSize="10" className="fill-ink/60">local STT / neural TTS, CPU</text>

        <rect x="310" y="312" width="194" height="36" rx="7" fill="#F2EFE7" stroke="#23312E" strokeOpacity="0.35" strokeWidth="1.2" />
        <text x="407" y="334" textAnchor="middle" fontSize="10.5" className="fill-ink/70">session memory (summaries)</text>

        {/* SQLite */}
        <rect x="602" y="82" width="172" height="104" rx="10" fill="#A33A8E" fillOpacity="0.10" stroke="#A33A8E" strokeWidth="1.5" />
        <text x="688" y="116" textAnchor="middle" fontSize="14" fontWeight="600" className="fill-ink">SQLite</text>
        <text x="688" y="137" textAnchor="middle" fontSize="10.5" className="fill-ink/60">sessions · messages</text>
        <text x="688" y="153" textAnchor="middle" fontSize="10.5" className="fill-ink/60">emotions · summaries</text>

        {/* KB store */}
        <rect x="602" y="222" width="172" height="104" rx="10" fill="#177A53" fillOpacity="0.10" stroke="#177A53" strokeWidth="1.5" />
        <text x="688" y="254" textAnchor="middle" fontSize="13" fontWeight="600" className="fill-ink">Knowledge base</text>
        <text x="688" y="275" textAnchor="middle" fontSize="10.5" className="fill-ink/60">NIMH · CDC · VA · NIH</text>
        <text x="688" y="291" textAnchor="middle" fontSize="10.5" className="fill-ink/60">public-domain guidance</text>
        <text x="688" y="307" textAnchor="middle" fontSize="10.5" className="fill-ink/60">384-dim vectors</text>

        {/* arrows */}
        <g stroke="#23312E" strokeOpacity="0.5" strokeWidth="1.5" fill="none">
          <path d="M 210 178 L 284 178" markerEnd="url(#arr2)" />
          <path d="M 284 198 L 210 198" markerEnd="url(#arr2)" />
          <path d="M 522 120 L 594 126" markerEnd="url(#arr2)" />
          <path d="M 594 146 L 522 140" markerEnd="url(#arr2)" />
          <path d="M 522 260 L 594 266" markerEnd="url(#arr2)" />
        </g>
        <defs>
          <marker id="arr2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill="#23312E" fillOpacity="0.5" />
          </marker>
        </defs>

        <text x="247" y="168" textAnchor="middle" fontSize="9.5" className="fill-ink/50" fontFamily="var(--font-plex-mono)">HTTP :8008</text>
        <text x="400" y="390" textAnchor="middle" fontSize="11" className="fill-ink/50" fontFamily="var(--font-plex-mono)">
          text and audio both processed locally — the correct number of third-party servers for this data is zero
        </text>
      </svg>
    </figure>
  );
}
