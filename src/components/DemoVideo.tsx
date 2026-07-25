/**
 * Demo video — Haven running locally: the fine-tuned model, emotion tracking,
 * hands-free voice, and grounded answers, live on the machine that trained them.
 */
const YOUTUBE_ID = 'y7gwVW3HaPA';

export default function DemoVideo() {
  return (
    <section id="demo" className="scroll-mt-16 border-b border-ink/10 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm font-medium text-sage">demo</span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
            Watch
          </span>
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
          Haven, running locally
        </h2>
        <p className="mt-2 max-w-2xl font-display text-lg italic text-ink/60">
          The fine-tuned model, emotion tracking, voice, and grounded answers —
          live on the machine that trained them.
        </p>
        <div className="mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-ink shadow-xl">
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
            title="Haven demo — a fully local AI therapy companion"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="mt-3 text-center font-mono text-[0.65rem] text-ink/45">
          the app itself runs fully offline — only this demo recording lives on YouTube
        </p>
      </div>
    </section>
  );
}
