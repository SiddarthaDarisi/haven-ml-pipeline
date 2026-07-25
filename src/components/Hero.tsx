import { meta } from '@/data/pipeline';

export default function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-ink/10">
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-sage">
          {meta.project} · an end-to-end machine-learning build
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-6xl">
          {meta.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">
          {meta.subtitle}
        </p>
        <p className="mt-8 font-mono text-xs text-ink/60">
          {meta.author} · {meta.date} · trained on one RTX 3070 · every number on
          this page was produced by the pipeline it describes
        </p>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sage/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 right-40 h-56 w-56 rounded-full bg-ember/10"
      />
    </header>
  );
}
