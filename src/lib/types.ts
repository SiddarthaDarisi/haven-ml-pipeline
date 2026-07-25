export type Accent = 'sage' | 'ember' | 'harbor' | 'orchid';

export interface Step {
  id: string;
  n: number;
  name: string;
  kicker: string; // short label for the step nav
  question: string; // the question this ML step answers
  body: string[]; // paragraphs
  accent: Accent;
  facts?: { label: string; value: string }[];
  code?: { title: string; lines: string[] };
  chart?:
    | 'sources'
    | 'emotions'
    | 'strategies'
    | 'labels'
    | 'loss'
    | 'f1'
    | 'safety'
    | 'arch';
  diagram?: 'dataflow' | 'tokenmask' | 'qlora' | 'requestflow' | 'safetylayers';
}

export interface BarDatum {
  label: string;
  value: number;
  accent?: Accent;
}

export interface LossPoint {
  step: number;
  loss: number;
  evalLoss?: number;
}
