import type { Step } from '@/lib/types';
import BarChart from '@/components/charts/BarChart';
import LossCurve from '@/components/charts/LossCurve';
import F1Compare from '@/components/charts/F1Compare';
import SafetyPass from '@/components/charts/SafetyPass';
import ArchDiagram from '@/components/charts/ArchDiagram';
import DataFlow from '@/components/diagrams/DataFlow';
import TokenMask from '@/components/diagrams/TokenMask';
import QloraDiagram from '@/components/diagrams/QloraDiagram';
import RequestFlow from '@/components/diagrams/RequestFlow';
import SafetyLayers from '@/components/diagrams/SafetyLayers';
import {
  esconvEmotions,
  esconvStrategies,
  goEmotionsLabels,
  sourceData,
} from '@/data/pipeline';

const ACCENT_BORDER: Record<string, string> = {
  sage: 'border-sage',
  ember: 'border-ember',
  harbor: 'border-harbor',
  orchid: 'border-orchid',
};
const ACCENT_TEXT: Record<string, string> = {
  sage: 'text-sage',
  ember: 'text-ember',
  harbor: 'text-harbor',
  orchid: 'text-orchid',
};

function Chart({ step }: { step: Step }) {
  switch (step.chart) {
    case 'sources':
      return (
        <BarChart
          title="Training conversations by source"
          data={sourceData}
          valueLabel="conversations"
        />
      );
    case 'emotions':
      return (
        <BarChart
          title="ESConv — seeker emotions in the training split"
          data={esconvEmotions}
          valueLabel="conversations"
          accent="sage"
        />
      );
    case 'strategies':
      return (
        <BarChart
          title="ESConv — annotated support strategies (supporter turns)"
          data={esconvStrategies}
          valueLabel="turns"
          accent="harbor"
        />
      );
    case 'labels':
      return (
        <BarChart
          title="GoEmotions — label imbalance (selected classes, train split)"
          data={goEmotionsLabels}
          valueLabel="examples"
          accent="orchid"
        />
      );
    case 'loss':
      return <LossCurve />;
    case 'f1':
      return <F1Compare />;
    case 'safety':
      return <SafetyPass />;
    case 'arch':
      return <ArchDiagram />;
    default:
      return null;
  }
}

function Diagram({ step }: { step: Step }) {
  switch (step.diagram) {
    case 'dataflow':
      return <DataFlow />;
    case 'tokenmask':
      return <TokenMask />;
    case 'qlora':
      return <QloraDiagram />;
    case 'requestflow':
      return <RequestFlow />;
    case 'safetylayers':
      return <SafetyLayers />;
    default:
      return null;
  }
}

export default function StepSection({ step }: { step: Step }) {
  return (
    <section
      id={step.id}
      className="scroll-mt-16 border-b border-ink/10 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-baseline gap-4">
          <span
            className={`font-mono text-sm font-medium ${ACCENT_TEXT[step.accent]}`}
          >
            step {String(step.n).padStart(2, '0')} / 10
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
            {step.kicker}
          </span>
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
          {step.name}
        </h2>
        <p className="mt-2 max-w-2xl font-display text-lg italic text-ink/60">
          {step.question}
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-ink/85">
            {step.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {step.code && (
              <figure
                className={`overflow-x-auto rounded-lg border-l-4 ${ACCENT_BORDER[step.accent]} bg-ink px-5 py-4`}
              >
                <figcaption className="mb-2 font-mono text-xs text-paper/60">
                  {step.code.title}
                </figcaption>
                <pre className="font-mono text-[0.8rem] leading-relaxed text-paper/90">
                  {step.code.lines.join('\n')}
                </pre>
              </figure>
            )}
          </div>
          {step.facts && (
            <aside className="h-fit rounded-xl border border-ink/10 bg-white/50 p-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
                At a glance
              </h3>
              <dl className="mt-4 space-y-4">
                {step.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs text-ink/60">{f.label}</dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>

        {step.diagram && (
          <div className="mt-10">
            <Diagram step={step} />
          </div>
        )}
        {step.chart && (
          <div className="mt-10">
            <Chart step={step} />
          </div>
        )}
      </div>
    </section>
  );
}
