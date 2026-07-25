'use client';

import { steps } from '@/data/pipeline';

const ACCENT_TEXT: Record<string, string> = {
  sage: 'text-sage',
  ember: 'text-ember',
  harbor: 'text-harbor',
  orchid: 'text-orchid',
};

export default function StepNav() {
  return (
    <nav
      aria-label="Pipeline steps"
      className="sticky top-0 z-20 border-b border-ink/10 bg-paper/95 backdrop-blur"
    >
      <ol className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-4 py-2">
        {steps.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              className="group flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink/70 transition hover:bg-ink/5 hover:text-ink"
            >
              <span className={`font-mono ${ACCENT_TEXT[s.accent]}`}>
                {String(s.n).padStart(2, '0')}
              </span>
              <span>{s.kicker}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
