export type NodeCategory =
  | "foundation"
  | "concept"
  | "milestone"
  | "company"
  | "model"
  | "debate"
  | "branch"
  | "person";

export interface GraphNode {
  id: string;
  title: string;
  description: string;
  category: NodeCategory;
  x: number;
  y: number;
  width?: number;
  height?: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  dashed?: boolean;
}

export const CATEGORY_COLORS: Record<NodeCategory, string> = {
  foundation: "#3b82f6", // blue
  concept:    "#8b5cf6", // violet
  milestone:  "#10b981", // emerald
  company:    "#f59e0b", // amber
  model:      "#06b6d4", // cyan
  debate:     "#ef4444", // red
  branch:     "#a855f7", // purple
  person:     "#f97316", // orange
};

export const CATEGORY_LABELS: Record<NodeCategory, string> = {
  foundation: "Foundation",
  concept:    "Concept",
  milestone:  "Milestone",
  company:    "Company",
  model:      "Model",
  debate:     "Debate",
  branch:     "Branch",
  person:     "Pioneer",
};

export const DEFAULT_NODE_WIDTH = 180;
export const DEFAULT_NODE_HEIGHT = 64;

export const initialNodes: GraphNode[] = [
  // --- Foundations ---
  {
    id: "logic",
    title: "Logic & Mathematics",
    description:
      "The story of AI begins here. Formal logic (Aristotle), Boolean algebra (Boole), and Gödel's incompleteness theorems established that abstract reasoning could be mechanically formalized. Without a mathematical language for thought, there would be nothing for machines to compute.",
    category: "foundation",
    x: 200,
    y: 160,
  },
  {
    id: "turing",
    title: "Alan Turing",
    description:
      "Building directly on formal logic, Turing invented the theoretical Turing Machine (1936) — proving that any computable function could be executed by a universal machine. He then asked the defining question of AI in his 1950 paper: 'Can machines think?' His work transformed mathematics into a blueprint for intelligence.",
    category: "person",
    x: 480,
    y: 100,
  },
  {
    id: "turing_test",
    title: "Turing Test",
    description:
      "Turing's practical answer to 'Can machines think?' was to sidestep philosophy: if a machine's conversational responses are indistinguishable from a human's, treat it as intelligent. Published in 1950, this reframed AI's goal from internal mechanism to observable behavior — and remains a cultural benchmark today.",
    category: "milestone",
    x: 740,
    y: 80,
  },
  {
    id: "dartmouth",
    title: "Dartmouth Conference 1956",
    description:
      "Gathering the intellectual heirs of Turing's vision, this 6-week workshop at Dartmouth College coined the term 'Artificial Intelligence' and launched it as a formal discipline. Attendees believed machines could simulate every aspect of human intelligence — setting ambitions (and expectations) that would prove hard to meet.",
    category: "milestone",
    x: 680,
    y: 240,
  },
  {
    id: "mccarthy",
    title: "John McCarthy",
    description:
      "The organizer of the Dartmouth Conference and the man who named the field. McCarthy invented LISP (1958), the first language purpose-built for symbolic reasoning, and championed the view that intelligence is fundamentally about symbol manipulation — an assumption that defined the next two decades of AI research.",
    category: "person",
    x: 460,
    y: 260,
  },

  // --- Branches ---
  {
    id: "symbolic_ai",
    title: "Symbolic AI",
    description:
      "The direct descendant of Dartmouth's founding vision. Also called GOFAI (Good Old-Fashioned AI), it represented knowledge as explicit rules, logical predicates, and hand-crafted ontologies. For 30 years it was mainstream AI — but its rigidity made it brittle outside narrow domains, eventually triggering disillusionment.",
    category: "branch",
    x: 220,
    y: 380,
  },
  {
    id: "ml",
    title: "Machine Learning",
    description:
      "When symbolic AI hit its limits, researchers pivoted: instead of hand-coding rules, let the machine discover them from data. This paradigm shift — from logic to statistics — became the foundation of modern AI. Machine learning inherited the goal of intelligence but pursued it through pattern recognition rather than explicit knowledge.",
    category: "branch",
    x: 620,
    y: 380,
  },
  {
    id: "neural_nets",
    title: "Neural Networks",
    description:
      "The biological counter-argument to symbolic AI. If the brain learns rather than reasons explicitly, perhaps machines should too. Rosenblatt's Perceptron (1957) was the first working model. After decades of neglect during the AI winters, neural networks would stage the most dramatic comeback in the history of the field.",
    category: "concept",
    x: 840,
    y: 300,
  },
  {
    id: "deep_learning",
    title: "Deep Learning",
    description:
      "The renaissance of neural networks, enabled by three converging forces: more data, more compute (GPUs), and the rediscovery of deep architectures. Where shallow networks could learn simple patterns, deep networks with many layers could learn hierarchical representations — faces from pixels, meaning from words — achieving what symbolic AI never could.",
    category: "branch",
    x: 1020,
    y: 220,
  },
  {
    id: "rl",
    title: "Reinforcement Learning",
    description:
      "A different flavor of learning: the agent is not given labeled examples but learns by trying things and receiving rewards or penalties. Rooted in behavioral psychology and Bellman's dynamic programming, RL became central to AI after DeepMind combined it with deep networks to create agents that could master complex games.",
    category: "branch",
    x: 1060,
    y: 420,
  },
  {
    id: "nlp",
    title: "Natural Language Processing",
    description:
      "Language is the hardest domain for AI — ambiguous, contextual, and infinite in its combinations. NLP evolved from rule-based parsers to statistical models to neural sequence models. Its challenges ultimately forced the invention of the attention mechanism and the Transformer, which then transformed all of AI.",
    category: "branch",
    x: 820,
    y: 540,
  },

  // --- AI Winters ---
  {
    id: "ai_winter1",
    title: "First AI Winter",
    description:
      "The inevitable reckoning for symbolic AI's overconfident promises. The Lighthill Report (1973) concluded that AI had failed to deliver on its grand claims. Funding in both the UK and US collapsed. The lesson: intelligence is harder to encode in rules than anyone had imagined.",
    category: "milestone",
    x: 200,
    y: 520,
  },
  {
    id: "ai_winter2",
    title: "Second AI Winter",
    description:
      "Expert systems — the commercial embodiment of symbolic AI — failed to scale or maintain. The Lisp machine market collapsed, and DARPA slashed funding again. Ironically, this second winter set the stage for the machine learning revolution: with symbolic AI discredited, data-driven approaches finally got serious attention.",
    category: "milestone",
    x: 400,
    y: 600,
  },

  // --- Key concepts / milestones ---
  {
    id: "backprop",
    title: "Backpropagation",
    description:
      "The algorithmic key that unlocked neural networks. Rumelhart, Hinton, and Williams (1986) showed how to efficiently compute gradients through multi-layer networks, making it practical to train deep architectures. Without backprop, neural networks would remain toy models — with it, they became a learning engine capable of remarkable things.",
    category: "concept",
    x: 760,
    y: 440,
  },
  {
    id: "cuda",
    title: "CUDA (NVIDIA, 2006)",
    description:
      "The hidden enabler of the deep learning revolution. NVIDIA's CUDA platform (2006) allowed general-purpose computation on GPUs — chips designed for parallel graphics rendering but perfectly suited to the matrix operations neural networks require. Training that took weeks on CPUs could now be done in hours. CUDA made large-scale deep learning economically viable.",
    category: "milestone",
    x: 1060,
    y: -40,
  },
  {
    id: "nvidia",
    title: "NVIDIA",
    description:
      "NVIDIA did not set out to power the AI revolution, but its GPU architecture turned out to be ideally suited for the matrix multiplications that underlie neural network training. When CUDA made GPUs programmable for general computation, NVIDIA became the indispensable infrastructure layer of modern AI — a position it still holds with its H100 and Blackwell chips.",
    category: "company",
    x: 860,
    y: -60,
  },
  {
    id: "alexnet",
    title: "AlexNet (2012)",
    description:
      "The inflection point. AlexNet — built by Krizhevsky, Sutskever, and Hinton — won the 2012 ImageNet competition by a margin so large it was called a watershed. It was the proof-of-concept that deep networks trained on GPUs with large datasets could demolish hand-engineered approaches. Every modern vision system, language model, and multimodal AI traces its lineage to this moment.",
    category: "milestone",
    x: 1200,
    y: 60,
  },
  {
    id: "attention",
    title: "Attention Mechanism",
    description:
      "NLP's breakthrough insight: not all words in a sentence are equally relevant to understanding any given word. Bahdanau et al. (2014) introduced attention for translation; Vaswani et al. (2017) made it the entire architecture in their landmark paper 'Attention Is All You Need'. This mechanism — letting a model dynamically focus on relevant context — became the engine of all large language models.",
    category: "concept",
    x: 1000,
    y: 570,
  },
  {
    id: "transformer",
    title: "Transformer Architecture",
    description:
      "The architecture that unified and scaled AI. By replacing recurrent networks with pure self-attention, Transformers enabled massive parallelization during training — so models could grow to billions of parameters. Every major LLM (GPT, Gemini, Claude, Llama) is a Transformer. The 2017 paper 'Attention Is All You Need' is arguably the most consequential AI publication since backpropagation.",
    category: "milestone",
    x: 1200,
    y: 460,
  },

  // --- Companies ---
  {
    id: "openai",
    title: "OpenAI",
    description:
      "Founded in 2015 as a nonprofit explicitly worried that powerful AI would be built by a single corporation without public oversight. The irony: OpenAI became that corporation. Its transition to a capped-profit model and partnership with Microsoft enabled the compute needed to build GPT-4 and ChatGPT — products that triggered a global AI race.",
    category: "company",
    x: 1380,
    y: 260,
  },
  {
    id: "deepmind",
    title: "DeepMind",
    description:
      "A London lab that believed the path to AGI ran through games and scientific problems. Founded in 2010, acquired by Google in 2014. DeepMind's culture of combining deep learning with reinforcement learning produced AlphaGo, AlphaZero, and AlphaFold — three of the most celebrated AI achievements of the 2010s.",
    category: "company",
    x: 1280,
    y: 120,
  },
  {
    id: "anthropic",
    title: "Anthropic",
    description:
      "Born from disillusionment with OpenAI's direction on safety. In 2021, Dario Amodei, Daniela Amodei, and colleagues left to build an AI lab with safety as a first principle. Their Constitutional AI technique trains models to critique and refine their own outputs according to explicit principles. Claude, their flagship model, is a direct embodiment of this philosophy.",
    category: "company",
    x: 1480,
    y: 420,
  },

  // --- Models ---
  {
    id: "gpt",
    title: "GPT Series",
    description:
      "OpenAI's demonstration that scale is a strategy. GPT-1 (2018) showed language models could transfer knowledge. GPT-2 (2019) was so fluent OpenAI initially withheld it over misuse fears. GPT-3 (2020, 175B parameters) exhibited startling few-shot capabilities. GPT-4 (2023) approached expert human performance on professional benchmarks. Each step proved that more compute and data produced qualitatively new abilities.",
    category: "model",
    x: 1500,
    y: 180,
  },
  {
    id: "chatgpt",
    title: "ChatGPT",
    description:
      "The moment AI went mainstream. Launched in November 2022 as a fine-tuned GPT-3.5 model trained with RLHF (Reinforcement Learning from Human Feedback), ChatGPT reached 100 million users in two months — faster than any product in history. It didn't just demonstrate AI capability; it forced every government, corporation, and individual to form an opinion about artificial intelligence.",
    category: "model",
    x: 1620,
    y: 320,
  },
  {
    id: "alphago",
    title: "AlphaGo / AlphaZero",
    description:
      "The moment the AI community stopped underestimating what deep RL could achieve. AlphaGo (2016) beat 18-time world champion Lee Sedol — a milestone most experts predicted was still a decade away. AlphaZero then mastered Chess, Shogi, and Go from nothing but the rules, using self-play. It showed that learning from scratch, without human knowledge, could surpass accumulated human expertise.",
    category: "milestone",
    x: 1200,
    y: 600,
  },
  {
    id: "alphafold",
    title: "AlphaFold",
    description:
      "Deep learning's first unambiguous contribution to hard science. Protein folding — predicting 3D structure from amino acid sequence — had been an unsolved 50-year problem in biology. AlphaFold2 solved it with atomic accuracy at CASP14 (2020). It demonstrated that AI was not just a tool for tech companies but a transformative instrument for scientific discovery across all disciplines.",
    category: "milestone",
    x: 1380,
    y: 680,
  },

  // --- Debates ---
  {
    id: "agi_debate",
    title: "AGI Debate",
    description:
      "As LLMs crossed benchmark after benchmark, the question of Artificial General Intelligence — AI that matches human cognition across all domains — became impossible to ignore. Some researchers argue GPT-4 shows early signs; others insist it is a very sophisticated pattern-matcher with no understanding. The stakes are existential: AGI timelines now shape investment, policy, and geopolitics.",
    category: "debate",
    x: 1680,
    y: 540,
  },
  {
    id: "alignment",
    title: "AI Alignment",
    description:
      "The deeper challenge beneath capability: how do we ensure AI systems actually want what we want them to want? As models become more powerful, misalignment between human values and model objectives could cause catastrophic harm — not through malice but through optimization for the wrong goal. This field — spanning interpretability, RLHF, and Constitutional AI — may determine whether advanced AI is a tool or a threat.",
    category: "debate",
    x: 1700,
    y: 160,
  },
  {
    id: "regulation",
    title: "AI Regulation",
    description:
      "Technology rarely waits for law, but ChatGPT compressed the timeline. The EU AI Act (2024) became the world's first comprehensive AI legislation, classifying systems by risk and imposing obligations on developers. Meanwhile the US, UK, and China pursue divergent frameworks. The central tension: how to prevent harm without ceding AI advantage to competitors willing to take fewer precautions.",
    category: "debate",
    x: 1800,
    y: 420,
  },
  {
    id: "compute",
    title: "Compute & Scaling Laws",
    description:
      "Kaplan et al.'s 2020 paper revealed something shocking: AI performance scales predictably with compute, data, and parameters — and does not obviously plateau. This transformed AI development into an infrastructure competition. If more compute reliably yields better models, then whoever controls the most chips, energy, and data wins. It also raised uncomfortable questions about sustainability and concentration of power.",
    category: "concept",
    x: 1200,
    y: 340,
  },
  {
    id: "llm",
    title: "Large Language Models",
    description:
      "The convergence of Transformers, scaling laws, and massive compute budgets produced a new class of system: LLMs trained on trillions of tokens of text. These models exhibit emergent capabilities — reasoning, coding, translation, summarization — that were not explicitly trained. GPT-4, Gemini, Claude, and Llama represent the current frontier. Whether their capabilities constitute understanding or sophisticated interpolation remains the defining debate of the field.",
    category: "concept",
    x: 1420,
    y: 520,
  },
];

export const initialEdges: GraphEdge[] = [
  { id: "e1",  source: "logic",       target: "turing",      label: "mathematical foundation" },
  { id: "e2",  source: "turing",      target: "turing_test", label: "proposed in 1950" },
  { id: "e3",  source: "turing",      target: "dartmouth",   label: "intellectual lineage" },
  { id: "e4",  source: "mccarthy",    target: "dartmouth",   label: "organized & named AI" },
  { id: "e5",  source: "dartmouth",   target: "symbolic_ai", label: "launched the field" },
  { id: "e6",  source: "symbolic_ai", target: "ai_winter1",  label: "overpromised, underdelivered", dashed: true },
  { id: "e7",  source: "ai_winter1",  target: "ai_winter2",  label: "recurring pattern", dashed: true },
  { id: "e8",  source: "dartmouth",   target: "ml",          label: "alternative paradigm" },
  { id: "e9",  source: "ml",          target: "neural_nets", label: "key technique" },
  { id: "e10", source: "neural_nets", target: "backprop",    label: "trained via" },
  { id: "e11", source: "backprop",    target: "deep_learning", label: "enabled scaling" },
  // CUDA / NVIDIA / AlexNet cluster
  { id: "e_cuda1",   source: "nvidia",      target: "cuda",        label: "created GPU compute platform" },
  { id: "e_cuda2",   source: "cuda",        target: "deep_learning", label: "made large-scale training viable" },
  { id: "e_cuda3",   source: "deep_learning", target: "alexnet",   label: "proved on ImageNet 2012" },
  { id: "e_cuda4",   source: "nvidia",      target: "alexnet",     label: "GPU hardware ran it", dashed: true },
  { id: "e12", source: "deep_learning", target: "rl",          label: "combined for game AI" },
  { id: "e14", source: "rl",            target: "alphago",     label: "core algorithm" },
  { id: "e15", source: "deep_learning", target: "nlp",         label: "revolutionized" },
  { id: "e16", source: "nlp",           target: "attention",   label: "key innovation" },
  { id: "e17", source: "attention",     target: "transformer", label: "formalized in 2017" },
  { id: "e18", source: "transformer",   target: "gpt",         label: "architecture basis" },
  { id: "e19", source: "transformer",   target: "compute",     label: "scales with compute" },
  { id: "e20", source: "gpt",           target: "chatgpt",     label: "RLHF fine-tuning" },
  { id: "e21", source: "gpt",           target: "openai",      label: "flagship product" },
  { id: "e22", source: "openai",        target: "chatgpt",     label: "launched Nov 2022" },
  { id: "e23", source: "deepmind",      target: "alphago",     label: "created" },
  { id: "e24", source: "deepmind",      target: "alphafold",   label: "created" },
  { id: "e25", source: "alphago",       target: "alphafold",   label: "RL → science", dashed: true },
  { id: "e26", source: "openai",        target: "anthropic",   label: "founders departed", dashed: true },
  { id: "e27", source: "chatgpt",       target: "agi_debate",  label: "reignited debate" },
  { id: "e28", source: "openai",        target: "alignment",   label: "core mission", dashed: true },
  { id: "e29", source: "anthropic",     target: "alignment",   label: "constitutional AI" },
  { id: "e30", source: "chatgpt",       target: "regulation",  label: "triggered legislation" },
  { id: "e31", source: "agi_debate",    target: "regulation",  label: "drives urgency" },
  { id: "e32", source: "compute",       target: "gpt",         label: "justified scaling" },
  { id: "e33", source: "transformer",   target: "llm",         label: "gave birth to" },
  { id: "e34", source: "llm",           target: "chatgpt",     label: "underlies" },
  { id: "e35", source: "llm",           target: "agi_debate",  label: "emergent capabilities", dashed: true },
  { id: "e36", source: "alignment",     target: "agi_debate",  label: "safety pre-condition" },
  { id: "e37", source: "deepmind",      target: "compute",     label: "compute-driven research" },
  { id: "e38", source: "ai_winter2",    target: "ml",          label: "pivot to learning" },
  { id: "e39", source: "alexnet",       target: "deepmind",      label: "inspired compute-first labs", dashed: true },
];
