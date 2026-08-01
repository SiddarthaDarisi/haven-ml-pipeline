// Paste this object into the `artifacts` array in
// "Personal Portifilio/lib/artifacts.ts" to add Haven to your portfolio.
// (Set the embed/externalUrl once haven-ml-pipeline is deployed to GitHub Pages.)

const havenArtifact = {
  slug: "haven-therapy-companion",
  title: "Haven — Anatomy of a Listening Machine",
  subtitle:
    "A fully local AI therapy companion: QLoRA fine-tuned Llama, a trained emotion classifier, retrieval-grounded answers, and local voice — built end to end on an 8 GB laptop GPU",
  tags: ["LLM Fine-Tuning", "QLoRA", "Applied ML", "Responsible AI", "Full-Stack"],
  introduction:
    "Haven is a private mental-wellness companion whose every model runs on my own machine: a Llama fine-tuned with QLoRA on 10,752 real emotional-support conversations, a DistilRoBERTa classifier scoring 28 emotions per message, retrieval over public-domain clinical guidance (NIMH, VA, NIH, MedlinePlus), and local speech-to-text and neural text-to-speech. The companion artifact site documents all ten steps of the machine-learning lifecycle with the real numbers the pipeline produced.",
  description:
    "The build walks the full ML lifecycle: framing empathetic dialogue as supervised fine-tuning; collecting four datasets (EmpatheticDialogues, ESConv with per-turn support-strategy annotations, therapist-written CounselChat answers, and a hand-written crisis-safety set); cleaning and deduplicating (42% of counseling pairs were exact duplicates — removed before splitting to prevent leakage); EDA that shaped every downstream decision; feature engineering with assistant-only loss masking and packed sequences; baseline-first model selection; QLoRA training on an RTX 3070 (including a chunked cross-entropy trainer written to stop the 128k-vocabulary logits from overflowing 8 GB of VRAM); three-part evaluation (perplexity vs base, classifier F1 vs baseline, and an adversarial crisis-safety suite with false-positive controls); and deployment as a FastAPI + Next.js + SQLite app with longitudinal session memory.",
  objective:
    "Demonstrate command of every stage of the machine-learning lifecycle — data, features, training, evaluation, deployment, and ethics — in a single coherent system, on consumer hardware, in the highest-stakes domain for getting AI behavior right.",
  process: [
    "Framed the problem and fixed success criteria before touching data (beat base-model perplexity, beat a TF-IDF baseline on macro-F1, pass a crisis-safety suite).",
    "Collected and cleaned four corpora into one chat format; deduplicated before splitting; built seeded, reproducible train/val/test splits.",
    "Ran EDA: emotion/strategy distributions, class imbalance, and length statistics that dictated metrics and context windows.",
    "Engineered features: assistant-only loss masks, greedy sequence packing, conversation windowing, 28-dim multi-hot emotion targets.",
    "Trained a DistilRoBERTa emotion classifier and tuned per-class decision thresholds on validation data.",
    "Fine-tuned Llama with QLoRA (4-bit NF4, LoRA r=16), writing a chunked cross-entropy Trainer to fit an 8 GB card.",
    "Evaluated base vs fine-tuned on held-out data, side-by-side generations, and an 18-prompt crisis/control/boundary suite.",
    "Deployed as a local app: emotion chips, mood dashboard, session memory, RAG citations, voice in/out, and a rule-guaranteed crisis-safety layer.",
  ],
  tools: [
    "PyTorch",
    "Hugging Face Transformers / PEFT / Datasets",
    "bitsandbytes (4-bit NF4 QLoRA)",
    "scikit-learn",
    "sentence-transformers (MiniLM RAG)",
    "faster-whisper + Kokoro (local voice)",
    "FastAPI · SQLite",
    "Next.js 14 · TypeScript · Tailwind CSS",
  ],
  uniqueValue:
    "Most portfolio chatbots are a system prompt on someone else's API. Haven is trained: the empathy is learned from data, the emotion perception is a model I trained and threshold-tuned, the safety behavior is trained and adversarially evaluated, and the whole thing — including audio — runs offline. The artifact site shows the receipts: every chart is generated from the pipeline's own logs and eval files.",
  relevance:
    "For AI/ML hiring managers it demonstrates end-to-end applied ML — dataset engineering, fine-tuning under hard memory constraints, honest evaluation, and responsible-AI design — not just API integration. The failure-and-fix stories (duplicate leakage, threshold-driven macro-F1, VRAM thrash → chunked loss) show engineering judgment under real constraints.",
  references: [
    { label: 'Dettmers et al. (2023), "QLoRA: Efficient Finetuning of Quantized LLMs"' },
    { label: 'Liu et al. (2021), "Towards Emotional Support Dialog Systems" — ESConv' },
    { label: 'Rashkin et al. (2019), "Towards Empathetic Open-domain Conversation Models"' },
    { label: 'Demszky et al. (2020), "GoEmotions: A Dataset of Fine-Grained Emotions"' },
    {
      label: "Haven build log — interactive artifact",
      url: "https://siddarthadarisi.github.io/haven-ml-pipeline/",
    },
  ],
  externalUrl: "https://siddarthadarisi.github.io/haven-ml-pipeline/",
};

export default havenArtifact;
