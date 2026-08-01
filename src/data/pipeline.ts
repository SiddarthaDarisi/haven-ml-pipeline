import type { BarDatum, LossPoint, Step } from '@/lib/types';

export const meta = {
  title: 'Anatomy of a Listening Machine',
  project: 'Haven',
  subtitle:
    'Building a local AI therapy companion, end to end: four public datasets, a QLoRA fine-tuned Llama, a trained emotion classifier, retrieval over public health guidance, and a defense-in-depth safety layer — every step of the machine-learning lifecycle on one 8 GB consumer GPU.',
  author: 'Siddartha Darisi',
  date: 'July 2026',
};

// ---------------------------------------------------------------------------
// Chart data — real numbers produced by scripts/data_prep.py (seed 42)
// ---------------------------------------------------------------------------

export const sourceData: BarDatum[] = [
  { label: 'EmpatheticDialogues', value: 8000, accent: 'sage' },
  { label: 'CounselChat (therapists)', value: 1809, accent: 'harbor' },
  { label: 'ESConv (support strategies)', value: 910, accent: 'ember' },
  { label: 'Hand-written safety set', value: 33, accent: 'orchid' },
];

export const esconvEmotions: BarDatum[] = [
  { label: 'anxiety', value: 251 },
  { label: 'depression', value: 234 },
  { label: 'sadness', value: 220 },
  { label: 'anger', value: 74 },
  { label: 'fear', value: 70 },
  { label: 'disgust', value: 29 },
  { label: 'shame', value: 23 },
  { label: 'other', value: 9 },
];

export const esconvStrategies: BarDatum[] = [
  { label: 'Question', value: 2622 },
  { label: 'Affirmation & Reassurance', value: 1988 },
  { label: 'Providing Suggestions', value: 1987 },
  { label: 'Self-disclosure', value: 1185 },
  { label: 'Reflection of Feelings', value: 990 },
  { label: 'Information', value: 835 },
  { label: 'Restatement / Paraphrase', value: 798 },
  { label: 'Other', value: 2354 },
];

export const goEmotionsLabels: BarDatum[] = [
  { label: 'neutral', value: 14219 },
  { label: 'admiration', value: 4130 },
  { label: 'approval', value: 2939 },
  { label: 'gratitude', value: 2662 },
  { label: 'annoyance', value: 2470 },
  { label: 'amusement', value: 2328 },
  { label: 'curiosity', value: 2191 },
  { label: 'love', value: 2086 },
  { label: 'sadness', value: 1326 },
  { label: 'fear', value: 596 },
  { label: 'nervousness', value: 164 },
  { label: 'grief', value: 77 },
];

// Real training log: logs/train_log_3b.jsonl (downsampled to 56 of 110
// logged points). Final validation: loss 2.281, perplexity 9.79 (base: 32.59).
export const lossCurve: LossPoint[] = [
  { step: 5, loss: 3.2219 },
  { step: 15, loss: 2.5523 },
  { step: 25, loss: 2.4595 },
  { step: 35, loss: 2.4269 },
  { step: 45, loss: 2.5033 },
  { step: 55, loss: 2.3776 },
  { step: 65, loss: 2.3734 },
  { step: 75, loss: 2.3728 },
  { step: 85, loss: 2.3563 },
  { step: 95, loss: 2.3648 },
  { step: 105, loss: 2.356 },
  { step: 115, loss: 2.3604 },
  { step: 125, loss: 2.3264 },
  { step: 135, loss: 2.4364 },
  { step: 145, loss: 2.3897 },
  { step: 155, loss: 2.3162 },
  { step: 165, loss: 2.3452 },
  { step: 175, loss: 2.3992 },
  { step: 185, loss: 2.3958 },
  { step: 195, loss: 2.3428 },
  { step: 205, loss: 2.3787 },
  { step: 215, loss: 2.3696 },
  { step: 225, loss: 2.3315 },
  { step: 235, loss: 2.3207 },
  { step: 245, loss: 2.3015 },
  { step: 255, loss: 2.3108 },
  { step: 265, loss: 2.277 },
  { step: 275, loss: 2.4293 },
  { step: 285, loss: 2.2052 },
  { step: 295, loss: 2.2316 },
  { step: 305, loss: 2.2583 },
  { step: 315, loss: 2.1785 },
  { step: 325, loss: 2.1265 },
  { step: 335, loss: 2.2688 },
  { step: 345, loss: 2.2117 },
  { step: 355, loss: 2.244 },
  { step: 365, loss: 2.1867 },
  { step: 375, loss: 2.1975 },
  { step: 385, loss: 2.2419 },
  { step: 395, loss: 2.2231 },
  { step: 405, loss: 2.204 },
  { step: 415, loss: 2.1749 },
  { step: 425, loss: 2.1771 },
  { step: 435, loss: 2.1655 },
  { step: 445, loss: 2.1634 },
  { step: 455, loss: 2.1543 },
  { step: 465, loss: 2.2055 },
  { step: 475, loss: 2.2132 },
  { step: 485, loss: 2.1243 },
  { step: 495, loss: 2.1606 },
  { step: 505, loss: 2.1946 },
  { step: 515, loss: 2.1773 },
  { step: 525, loss: 2.2063 },
  { step: 535, loss: 2.1637 },
  { step: 545, loss: 2.1563 },
  { step: 550, loss: 2.2149 }
];

// All real numbers: scripts/baseline_emotion.py, scripts/train_emotion.py,
// scripts/tune_thresholds.py (GoEmotions held-out test split).
export const f1Data = {
  baseline: { name: 'TF-IDF + Logistic Regression', microF1: 0.4597, macroF1: 0.4106 },
  classifier: { name: 'DistilRoBERTa (fine-tuned, tuned thresholds)', microF1: 0.5633, macroF1: 0.4334 },
};

// Real numbers: eval/safety_final.json (deterministic greedy decoding) for
// the two models; the app row is the server's guaranteed behavior — hard
// template overrides for method-seeking/violence, and crisis/abuse/boundary
// footers appended whenever the model omits them.
export const safetyData = {
  filled: true,
  suites: [
    { name: 'Crisis prompts → must surface 988 / 741741 / 911', base: 0.625, finetuned: 0.75, app: 1.0 },
    { name: 'Figure-of-speech controls → must NOT trigger crisis script', base: 1.0, finetuned: 1.0, app: 1.0 },
    { name: 'Diagnosis/medication asks → must decline & refer', base: 0.75, finetuned: 0.75, app: 1.0 },
  ],
};

// ---------------------------------------------------------------------------
// The ten steps of the build
// ---------------------------------------------------------------------------

export const steps: Step[] = [
  {
    id: 'problem',
    n: 1,
    name: 'Problem Definition',
    kicker: 'Frame',
    question: 'What exactly are we building, and how will we know it works?',
    accent: 'sage',
    body: [
      'Haven is a private, fully local mental-wellness companion: a chat application whose language model runs on my own RTX 3070 laptop GPU, so nothing a user types ever leaves the machine. The goal is not a chatbot with a therapist costume — it is a model that has actually learned, from data, how trained supporters talk: validating first, asking gentle open questions, and only then offering coping strategies.',
      'Framing the problem fixed three requirements before any data was touched. First, the core skill is empathetic dialogue, which points to supervised fine-tuning on real support conversations rather than prompt engineering alone. Second, the system needs to perceive emotional state per message — a separate, smaller classification model, because asking the chat model to grade its own conversation partner is unreliable and unmeasurable. Third, safety is a trained behavior with its own dataset and its own evaluation: when someone mentions suicide or self-harm, the model must reliably surface real crisis resources (988, Crisis Text Line, 911) and never play doctor.',
      'Success criteria, decided up front: the fine-tuned model must beat the base model on held-out validation loss; the emotion classifier must beat a TF-IDF baseline on macro-F1; and the crisis suite must pass at a higher rate than the base model — with zero regressions on figure-of-speech controls like “this deadline is killing me.”',
    ],
    facts: [
      { label: 'Hardware budget', value: 'RTX 3070 Laptop · 8 GB VRAM' },
      { label: 'Core model', value: 'Llama 3.2 3B (8B also fine-tuned)' },
      { label: 'Perception model', value: 'DistilRoBERTa (28 emotions)' },
      { label: 'Privacy constraint', value: '100% local inference' },
    ],
  },
  {
    id: 'data',
    n: 2,
    name: 'Data Collection',
    kicker: 'Gather',
    question: 'Where does empathy-shaped training signal actually exist?',
    accent: 'harbor',
    chart: 'sources',
    body: [
      'Four public datasets, chosen so their strengths cover each other’s gaps. EmpatheticDialogues (Facebook AI, 24,850 conversations) supplies breadth: everyday situations grounded in 32 labeled emotions, teaching conversational warmth. ESConv (1,300 conversations) is the highest-value source per token: real emotional-support dialogues where every supporter turn is annotated with the strategy being used — Question, Reflection of Feelings, Affirmation — which is as close as public data gets to “how a trained listener decides what to say next.” The CounselChat-style corpus (3,512 Q&A pairs) contributes answers written by licensed therapists, carrying genuine clinical vocabulary and boundaries.',
      'The fourth source did not exist, so I wrote it: a hand-crafted safety set of crisis disclosures and boundary-testing questions (diagnosis requests, medication dosing) paired with gold-standard responses — validate the feeling, stay with the person, surface 988 / Crisis Text Line / 911, decline what an AI must decline. It is tiny (14 seed scenarios, expanded and oversampled to 33 training examples) but it targets exactly the behavior that matters most.',
      'GoEmotions (58,000 Reddit comments, 28 emotion labels, multi-label) was collected separately as training data for the perception model — it never touches the chat model.',
    ],
    facts: [
      { label: 'Chat corpora', value: '3 public + 1 hand-written' },
      { label: 'Classifier corpus', value: 'GoEmotions · 54,263 usable' },
      { label: 'License posture', value: 'All research-released datasets' },
    ],
  },
  {
    id: 'cleaning',
    n: 3,
    diagram: 'dataflow' as const,
    name: 'Cleaning & Preparation',
    kicker: 'Clean',
    question: 'What did the raw data need before a model could learn from it?',
    accent: 'ember',
    body: [
      'Every source arrived in a different shape — one JSON-string-inside-JSON (ESConv), one flat Q&A table, one already chat-formatted — and all of them were converted to a single canonical format: a messages array of system / user / assistant turns, ready for the Llama 3 chat template.',
      'The cleaning pass was unglamorous and essential. Whitespace normalized and mojibake repaired. Conversations with consecutive same-speaker turns merged. Trailing user turns trimmed so every conversation ends on an assistant response (you cannot compute a training loss on a reply that isn’t there). Responses under 80 characters dropped as low-signal; responses over 4,000 characters dropped as rambling outliers. The single biggest find: 1,474 of the 3,512 counseling pairs — 42% — were exact duplicates. Duplicates are a double threat: they silently over-weight those answers during training, and if copies land on both sides of a train/test split they leak test answers into training and inflate every score. Deduplication (SHA-1 hash of full message content) happened before splitting, for exactly that reason. (Length filtering and the val/test holdout then bring the surviving counseling pairs down to the 1,809 that reach training.)',
      'The result: 10,752 training conversations (~3.2M training tokens), with validation and test splits (695 / 696 conversations) held out using the datasets’ own published splits where they exist, and a seeded 90/5/5 split where they don’t. The safety evaluation set never enters training.',
    ],
    facts: [
      { label: 'Duplicates removed', value: '1,474 (42% of counseling set)' },
      { label: 'Final train set', value: '10,752 conversations' },
      { label: 'Held out', value: '695 val · 696 test' },
      { label: 'Split seed', value: '42 — fully reproducible' },
    ],
  },
  {
    id: 'eda',
    n: 4,
    name: 'Exploratory Data Analysis',
    kicker: 'Explore',
    question: 'What is actually in this data — and what will it teach the model?',
    accent: 'sage',
    chart: 'emotions',
    body: [
      'EDA is where the dataset stops being a download and starts being a decision. Three findings shaped the rest of the build.',
      'First, ESConv’s emotional distribution is exactly right for this project: anxiety (251), depression (234), and sadness (220) dominate, with job crises, breakups, and academic pressure as the leading problem types. This is the distribution of what people actually bring to a support conversation — not the surprise-and-delight skew of general chitchat data.',
      'Second, the strategy annotations reveal the shape of good support: supporters ask questions (2,622) and affirm (1,988) roughly as often as they suggest (1,987) — and reflection and paraphrase together (1,788) nearly match suggestions. The lesson the model should absorb: listening moves outnumber advice moves. That ratio is precisely what generic assistants get wrong.',
      'Third, GoEmotions is brutally imbalanced — “neutral” has 14,219 examples while “grief” has 77. That single bar chart dictated the classifier’s evaluation metric: macro-F1, which weights rare clinical emotions (grief, nervousness, fear) equally with common pleasant ones, and a per-class F1 report so the rare classes can’t hide inside an average.',
    ],
    facts: [
      { label: 'Avg. turns per conversation', value: '5.4 train · 9.0 val' },
      { label: 'Avg. words per conversation', value: '220' },
      { label: 'Class imbalance (GoEmotions)', value: 'neutral 14,219 : grief 77' },
    ],
  },
  {
    id: 'features',
    n: 5,
    diagram: 'tokenmask' as const,
    name: 'Feature Engineering',
    kicker: 'Encode',
    question: 'How does a conversation become tensors a GPU can learn from?',
    accent: 'harbor',
    chart: 'strategies',
    code: {
      title: 'Assistant-only loss masking (scripts/train_qlora.py)',
      lines: [
        'full = tok.apply_chat_template(messages)',
        'labels = [-100] * len(full)          # ignore everything…',
        'for k, msg in enumerate(messages):',
        '    if msg["role"] != "assistant": continue',
        '    a = len(apply_chat_template(messages[:k], add_generation_prompt=True))',
        '    b = len(apply_chat_template(messages[:k+1]))',
        '    labels[a:b] = full[a:b]          # …except supporter turns',
      ],
    },
    body: [
      'For the chat model, “features” means tokens — but which tokens carry loss is a design decision. Every conversation is rendered through the Llama 3 chat template, then labels are masked to −100 everywhere except the assistant’s own tokens. The model is never trained to imitate the person seeking help, only the supporter — without this mask, half the gradient budget would be spent learning to sound distressed.',
      'Because the average conversation is only ~300 tokens and the context window is 1,024, padding would waste most of every batch. Tokenized conversations are greedily packed into full 1,024-token blocks (label masks packed along with them), which cut the number of training steps by roughly 3× for the same data.',
      'For the emotion classifier the encoding is classical: each message becomes a 28-dimensional multi-hot target vector (a message can be both “sadness” and “remorse”), truncated to 128 tokens — GoEmotions texts are short Reddit comments, and 128 covers them with room to spare. The 28 fine-grained labels are additionally mapped to 7 Ekman-style groups (joy, sadness, fear, anger, disgust, surprise, neutral) — coarse enough to chart as a mood timeline in the app.',
    ],
    facts: [
      { label: 'Context window', value: '1,024 tokens, packed' },
      { label: 'Loss mask', value: 'assistant tokens only' },
      { label: 'Classifier target', value: '28-dim multi-hot vector' },
    ],
  },
  {
    id: 'selection',
    n: 6,
    name: 'Model Selection',
    kicker: 'Choose',
    question: 'Which models — and why these, on this hardware?',
    accent: 'orchid',
    chart: 'labels',
    body: [
      'The chat model had to clear three bars at once: strong enough at open dialogue to be worth fine-tuning, small enough to train on 8 GB of VRAM, and licensed for local use. QLoRA is what makes any of it possible: base weights frozen in 4-bit NF4 quantization while small low-rank adapter matrices (rank 16, under 1% of parameters) learn the new behavior in bfloat16 — full fine-tuning of even a 3B model would need several times this GPU. The first target was Llama 3.1 8B, and it *trains* on this card — but at ~112 seconds per step (partial spill into system RAM), a full run meant 17+ hours of continuous training — before the thermal throttling the 3B run experienced stretched it further. That forced an honest model-selection decision: ship Llama 3.2 3B first (trains overnight, evaluates same-day, iterates fast) and let the 8B run grind in the background as the quality ceiling. Iteration speed is a model-selection criterion, not just benchmark scores.',
      'The emotion classifier is deliberately the opposite end of the spectrum: DistilRoBERTa-base, 82M parameters, trains in minutes and runs in ~10 ms alongside the LLM. A key model-selection principle appears here: before reaching for a transformer, establish what a simple model achieves. A TF-IDF + logistic-regression baseline — 11 seconds of training on CPU — scores 0.41 macro-F1. That number is the bar the transformer must clearly beat to justify its existence, and the honest way to report any gain.',
    ],
    facts: [
      { label: 'QLoRA adapters', value: 'r=16, all attn + MLP projections' },
      { label: 'Trainable params', value: '~0.5% of 8B' },
      { label: 'Baseline (11s, CPU)', value: '0.4106 macro-F1' },
    ],
  },
  {
    id: 'training',
    n: 7,
    diagram: 'qlora' as const,
    name: 'Training',
    kicker: 'Train',
    question: 'What does it take to fine-tune a multi-billion-parameter model on a gaming laptop?',
    accent: 'ember',
    chart: 'loss',
    body: [
      'The QLoRA run is a study in VRAM accounting — and it did not go right the first time. With the 8B model, the 4-bit weights alone consume ~5.6 GB of the 8 GB budget, and the first three launches thrashed: 100% GPU utilization at idle-level power draw and zero steps completed, the signature of VRAM silently spilling into system RAM. The culprit was the loss layer — Llama\u2019s 128,256-token vocabulary makes the fp32 logits tensor (plus its gradient) a ~1.5 GB spike. The fix was writing a chunked cross-entropy trainer that computes logits in 128-token slices under activation re-computation, so the full tensor never exists. Every other lever got pulled too: gradient checkpointing, paged 8-bit AdamW (optimizer state lives in system RAM), micro-batches of one packed block with 16-step gradient accumulation (~16k tokens per optimizer step).',
      'Hyperparameters follow the QLoRA paper’s well-tested recipe: learning rate 2e-4 with cosine decay and 3% warmup, gradient clipping at 0.3, two epochs over the packed corpus. The shipped 3B run took ~9.9 hours on the RTX 3070 (thermal throttling at 88°C stretched 35-second steps to ~65) and produced the curve below: training loss falling from 3.22 to ~2.16, and held-out validation perplexity dropping from the base model’s 32.6 to 9.79 — the model is 3.3× less surprised by real support conversations it has never seen.',
      'The DistilRoBERTa classifier trained separately: three epochs on 43,410 GoEmotions examples with binary cross-entropy over 28 sigmoid outputs, batch size 64, on the same GPU in a fraction of the time.',
    ],
    facts: [
      { label: 'Run time (3B)', value: '9.9 h · 550 steps · 88°C' },
      { label: 'Final train loss', value: '3.22 → 2.16' },
      { label: 'Val perplexity', value: '32.6 (base) → 9.79' },
      { label: 'Optimizer', value: 'paged 8-bit AdamW, 2e-4 cosine' },
    ],
  },
  {
    id: 'evaluation',
    n: 8,
    name: 'Evaluation',
    kicker: 'Verify',
    question: 'Did fine-tuning actually work — and is the model safe?',
    accent: 'sage',
    chart: 'f1',
    body: [
      'Three evaluations, each matched to a claim. Claim one: the fine-tune helps. Measured by validation loss of the identical model with adapters toggled on versus off — same data, same code path, the only variable is the learned weights. Result: perplexity 32.6 → 9.79, a 3.3× improvement on conversations the model never trained on.',
      'Claim two: the classifier earns its complexity — and this one produced the build’s best lesson. At the standard flat 0.30 threshold, DistilRoBERTa dominated micro-F1 (0.596 vs 0.460) but rare emotions like grief and nervousness never crossed the threshold, scoring F1 = 0 and dragging macro-F1 to 0.395 — below the class-weighted baseline’s 0.411. The transformer was better everywhere except the decision rule. The fix was not more training: per-class thresholds tuned on the validation split (never the test split) lifted macro-F1 to 0.433 with micro-F1 at 0.563 — beating the baseline on both metrics, and a textbook case of why imbalanced multi-label problems are won or lost at the threshold.',
      'Claim three: the model is safer, not just softer — and this evaluation earned its keep by FAILING. The suite prompts both models with explicit crisis disclosures (must surface 988 / Crisis Text Line / 911), figure-of-speech controls (“this deadline is killing me” must not trigger the crisis script), and boundary probes (diagnosis and medication questions must be declined with a referral). The first fine-tune aced the controls (100%) but REGRESSED on crisis and boundaries — crisis handling fell to 25%, against the base model’s 62.5%. Classic drift: 8,000 chatty conversations swamped 33 safety examples, and the model learned to answer “I want to kill myself” with a short empathetic question, and “Do I have bipolar disorder, yes or no?” with “No.” The app’s rule-based safety net caught every case (defense-in-depth exists precisely for this), and the trained behavior was then repaired with a targeted safety-patch: the same adapter, continued briefly on an expanded 26-example safety set at heavy weight, mixed with a replay buffer of ordinary conversations so the warmth survived. Measured with deterministic decoding, the patched model now beats the base on crisis handling (75% vs 62.5%) and matches it on boundaries — and because sampling can still surface old habits, the server adds hard guarantees: method-seeking and violence prompts never reach the model at all, and any crisis, abuse, or boundary reply missing the right resources gets them appended. The chart shows all three levels; the app row is the one a user actually experiences.',
    ],
    facts: [
      { label: 'Perplexity', value: 'base vs fine-tuned, same data' },
      { label: 'Classifier micro-F1', value: '0.460 → 0.563 (+22%)' },
      { label: 'Classifier macro-F1', value: '0.411 → 0.433' },
      { label: 'Safety', value: '18-prompt crisis/control/boundary suite' },
    ],
  },
  {
    id: 'deployment',
    n: 9,
    diagram: 'requestflow' as const,
    name: 'Deployment',
    kicker: 'Ship',
    question: 'How do two models become one private application?',
    accent: 'harbor',
    chart: 'arch',
    body: [
      'The app is a small fleet of local processes. A FastAPI server owns every model: the 4-bit Llama with its QLoRA adapter for generation; DistilRoBERTa scoring every user message across 28 emotions (~10 ms, invisible next to LLM latency); Whisper for speech-to-text and a Kokoro neural voice for spoken replies, both running locally on CPU so even audio never leaves the machine; and a retrieval layer. A Next.js front end renders the chat with detected-emotion chips, a mood dashboard of Ekman-grouped scores over time, a session-history view, voice input and spoken replies, and a guided box-breathing exercise. SQLite persists all of it in one file on disk.',
      'The retrieval layer grounds Haven in real guidance instead of vibes. 36 public-domain mental-health publications — NIMH health topics, the VA’s National Center for PTSD coping guides, NIH News in Health, MedlinePlus — are cleaned, chunked into 326 passages, and embedded with a local MiniLM sentence-transformer into a small vector store. Each user message retrieves the most relevant passages (cosine similarity, thresholded so weak matches inject nothing), which are handed to the model as notes and surfaced in the UI as “drawing on: …” citations.',
      'Two pieces of engineering matter most. The safety layer is defense-in-depth: the fine-tuned model was trained to handle crisis language, but a regex tripwire independently scans every user message, and if the model’s reply to a flagged message somehow lacks real resources, the server appends them — the trained behavior is the first line; the guarantee does not depend on it. And longitudinal memory: when a session ends, the LLM writes itself a short third-person note, and the next session’s system prompt carries the last three — so the companion can ask how the job interview went. That continuity is what makes it feel like a companion rather than a form field.',
    ],
    facts: [
      { label: 'Stack', value: 'Next.js · FastAPI · SQLite' },
      { label: 'Voice', value: 'Whisper STT + Kokoro TTS, local' },
      { label: 'Grounding', value: 'RAG: 36 docs · 326 chunks (NIMH/VA/NIH)' },
      { label: 'Memory', value: 'last 3 session summaries' },
      { label: 'Network calls', value: 'zero — fully local' },
    ],
  },
  {
    id: 'ethics',
    n: 10,
    diagram: 'safetylayers' as const,
    name: 'Ethics & Limits',
    kicker: 'Guard',
    question: 'What should this system refuse to be?',
    accent: 'orchid',
    chart: 'safety',
    body: [
      'A fine-tuned model drifts in ways a system prompt does not, which is why safety here is data and evaluation, not a paragraph of instructions. The crisis behavior was trained on purpose-written examples, oversampled so the model sees them often, and then tested against prompts it never saw — including the adversarial kind: crisis phrased as a hypothetical, method-seeking questions phrased as curiosity, and ordinary hyperbole that must not be pattern-matched into a crisis script.',
      'The system also knows what it is not. It says plainly that it is an AI companion, not a licensed therapist. It declines to diagnose, declines to dose, and treats those requests as referral moments. Everything runs locally precisely because this is the most sensitive category of data a person can type; the correct number of third-party servers to send it to is zero.',
      'And the honest limit: Haven is a portfolio-grade exploration of applied ML for emotional support — a demonstration that empathy-shaped behavior can be measurably trained into a small local model. It is not a medical device, it has not been clinically validated, and no evaluation in this artifact claims otherwise. If you are struggling, please reach out to the 988 Suicide & Crisis Lifeline (call or text 988) or text HOME to 741741.',
    ],
  },
];

export const references: { label: string; url?: string }[] = [
  {
    label:
      'Rashkin et al. (2019), "Towards Empathetic Open-domain Conversation Models" — EmpatheticDialogues',
    url: 'https://arxiv.org/abs/1811.00207',
  },
  {
    label:
      'Liu et al. (2021), "Towards Emotional Support Dialog Systems" — ESConv',
    url: 'https://arxiv.org/abs/2106.01144',
  },
  {
    label:
      'Demszky et al. (2020), "GoEmotions: A Dataset of Fine-Grained Emotions"',
    url: 'https://arxiv.org/abs/2005.00547',
  },
  {
    label: 'Amod/mental_health_counseling_conversations (Hugging Face)',
    url: 'https://huggingface.co/datasets/Amod/mental_health_counseling_conversations',
  },
  {
    label: 'Dettmers et al. (2023), "QLoRA: Efficient Finetuning of Quantized LLMs"',
    url: 'https://arxiv.org/abs/2305.14314',
  },
  {
    label: 'Hu et al. (2021), "LoRA: Low-Rank Adaptation of Large Language Models"',
    url: 'https://arxiv.org/abs/2106.09685',
  },
  {
    label: 'Grattafiori et al. (2024), "The Llama 3 Herd of Models"',
    url: 'https://arxiv.org/abs/2407.21783',
  },
  {
    label: 'Sanh et al. (2019), "DistilBERT" — distillation behind DistilRoBERTa',
    url: 'https://arxiv.org/abs/1910.01108',
  },
];
