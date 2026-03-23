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

export const initialNodes: GraphNode[] = [
  // Foundations
  {
    id: "logic",
    title: "Logic & Mathematics",
    description:
      "Formal logic, Boolean algebra, and set theory provided the mathematical underpinning for computation and reasoning. From Aristotle to Boole, centuries of abstract thought made machine reasoning conceivable.",
    category: "foundation",
    x: 200,
    y: 160,
  },
  {
    id: "turing",
    title: "Alan Turing",
    description:
      "British mathematician who formalized computation with the Turing Machine (1936) and proposed the Turing Test (1950) as a benchmark for machine intelligence. His work is the cornerstone of computer science and AI.",
    category: "person",
    x: 480,
    y: 100,
  },
  {
    id: "turing_test",
    title: "Turing Test",
    description:
      "Proposed in Turing's 1950 paper 'Computing Machinery and Intelligence'. A machine passes if a human evaluator cannot distinguish its responses from a human's. Remains a cultural touchstone for AI benchmarking.",
    category: "milestone",
    x: 740,
    y: 80,
  },
  {
    id: "dartmouth",
    title: "Dartmouth Conference 1956",
    description:
      "The summer workshop organized by McCarthy, Minsky, Shannon, and Simon that coined the term 'Artificial Intelligence'. Widely considered the founding event of AI as a formal discipline.",
    category: "milestone",
    x: 680,
    y: 240,
  },
  {
    id: "mccarthy",
    title: "John McCarthy",
    description:
      "Coined the term 'Artificial Intelligence', created the LISP programming language, and organized the 1956 Dartmouth Conference. His vision shaped the symbolic AI era.",
    category: "person",
    x: 460,
    y: 260,
  },
  // Branches
  {
    id: "symbolic_ai",
    title: "Symbolic AI",
    description:
      "Also called Good Old-Fashioned AI (GOFAI). Uses explicit rules, logic, and knowledge bases to represent and manipulate knowledge. Dominated AI research from the 1950s through the 1980s.",
    category: "branch",
    x: 220,
    y: 380,
  },
  {
    id: "ml",
    title: "Machine Learning",
    description:
      "A paradigm where systems learn patterns from data rather than following explicitly programmed rules. Emerged as the dominant approach to AI in the 2000s–2010s, enabled by large datasets and compute.",
    category: "branch",
    x: 620,
    y: 380,
  },
  {
    id: "neural_nets",
    title: "Neural Networks",
    description:
      "Inspired by biological neurons, these architectures learn hierarchical representations. After decades of winter, deep neural networks revolutionized vision, speech, and language tasks after 2012.",
    category: "concept",
    x: 840,
    y: 300,
  },
  {
    id: "deep_learning",
    title: "Deep Learning",
    description:
      "Neural networks with many layers capable of learning complex representations. Powered by GPUs and large datasets, deep learning achieved superhuman performance in image recognition, game playing, and NLP.",
    category: "branch",
    x: 1020,
    y: 220,
  },
  {
    id: "rl",
    title: "Reinforcement Learning",
    description:
      "An agent learns by interacting with an environment and receiving rewards or penalties. The framework behind AlphaGo, game-playing AIs, and robotics breakthroughs.",
    category: "branch",
    x: 1060,
    y: 420,
  },
  {
    id: "nlp",
    title: "Natural Language Processing",
    description:
      "The study of enabling computers to understand, interpret, and generate human language. Spans translation, summarization, sentiment analysis, question answering, and conversational agents.",
    category: "branch",
    x: 820,
    y: 540,
  },
  // AI Winters
  {
    id: "ai_winter1",
    title: "First AI Winter",
    description:
      "1974–1980: Funding cuts followed overpromised results. The Lighthill Report (1973) criticized AI's limited progress, leading to reduced government investment in the UK and US.",
    category: "milestone",
    x: 200,
    y: 520,
  },
  {
    id: "ai_winter2",
    title: "Second AI Winter",
    description:
      "1987–1993: Expert systems failed to scale, Lisp machine market collapsed, and DARPA cut funding. AI skepticism reached a peak before the neural network renaissance.",
    category: "milestone",
    x: 400,
    y: 600,
  },
  // Key milestones
  {
    id: "backprop",
    title: "Backpropagation",
    description:
      "The algorithm for training multi-layer neural networks by computing gradients and adjusting weights. Popularized by Rumelhart, Hinton, and Williams in 1986, it remains the core training mechanism today.",
    category: "concept",
    x: 760,
    y: 440,
  },
  {
    id: "imagenet",
    title: "ImageNet & AlexNet",
    description:
      "ImageNet (2009) created a 1M+ image dataset. AlexNet (Krizhevsky et al., 2012) won the ImageNet challenge by a massive margin using deep CNNs on GPUs — the moment that launched the deep learning era.",
    category: "milestone",
    x: 1060,
    y: 100,
  },
  {
    id: "attention",
    title: "Attention Mechanism",
    description:
      "Introduced by Bahdanau et al. (2014) and formalized in 'Attention Is All You Need' (Vaswani et al., 2017), attention lets models focus on relevant parts of input. The key innovation behind Transformers.",
    category: "concept",
    x: 1000,
    y: 570,
  },
  {
    id: "transformer",
    title: "Transformer Architecture",
    description:
      "Introduced in 2017 by Google Brain researchers, Transformers replaced RNNs with self-attention mechanisms. Enabled parallelizable, scalable training — the architectural foundation of all modern LLMs.",
    category: "milestone",
    x: 1200,
    y: 460,
  },
  // Companies
  {
    id: "openai",
    title: "OpenAI",
    description:
      "Founded in 2015 as a nonprofit with the mission to ensure AGI benefits all of humanity. Later transitioned to a capped-profit structure with major investment from Microsoft. Created GPT, DALL-E, and ChatGPT.",
    category: "company",
    x: 1380,
    y: 260,
  },
  {
    id: "deepmind",
    title: "DeepMind",
    description:
      "London-based AI lab founded in 2010, acquired by Google in 2014. Known for AlphaGo, AlphaFold (protein structure prediction), and Gemini. A leading academic–industry research lab.",
    category: "company",
    x: 1280,
    y: 120,
  },
  {
    id: "anthropic",
    title: "Anthropic",
    description:
      "Founded in 2021 by ex-OpenAI researchers including Dario and Daniela Amodei. Focused on AI safety and interpretability. Created the Claude family of models and developed Constitutional AI alignment techniques.",
    category: "company",
    x: 1480,
    y: 420,
  },
  // Models
  {
    id: "gpt",
    title: "GPT Series",
    description:
      "Generative Pre-trained Transformer models by OpenAI. GPT-1 (2018), GPT-2 (2019), GPT-3 (2020, 175B params), GPT-4 (2023). Demonstrated that scaling up transformer models produces emergent capabilities.",
    category: "model",
    x: 1500,
    y: 180,
  },
  {
    id: "chatgpt",
    title: "ChatGPT",
    description:
      "Launched November 2022, reached 100M users in 2 months. Fine-tuned GPT-3.5 with RLHF (Reinforcement Learning from Human Feedback) for dialogue. Triggered a global AI race and mainstream awareness.",
    category: "model",
    x: 1620,
    y: 320,
  },
  {
    id: "alphago",
    title: "AlphaGo / AlphaZero",
    description:
      "DeepMind's AlphaGo (2016) beat Go world champion Lee Sedol — a milestone considered a decade early. AlphaZero mastered Chess, Shogi, and Go from scratch using self-play RL without human game data.",
    category: "milestone",
    x: 1200,
    y: 600,
  },
  {
    id: "alphafold",
    title: "AlphaFold",
    description:
      "DeepMind's system that predicts 3D protein structures from amino acid sequences with atomic accuracy. Won CASP14 in 2020. Considered one of the most significant scientific contributions of AI.",
    category: "milestone",
    x: 1380,
    y: 680,
  },
  // Debates
  {
    id: "agi_debate",
    title: "AGI Debate",
    description:
      "Artificial General Intelligence — AI that matches or surpasses human cognitive ability across all domains. A deeply contested topic: some researchers believe it's imminent, others consider it science fiction.",
    category: "debate",
    x: 1680,
    y: 540,
  },
  {
    id: "alignment",
    title: "AI Alignment",
    description:
      "The problem of ensuring AI systems pursue goals that are beneficial to humans. Includes value alignment, interpretability, and avoiding unintended behaviors. Considered an existential risk challenge by some researchers.",
    category: "debate",
    x: 1700,
    y: 160,
  },
  {
    id: "regulation",
    title: "AI Regulation",
    description:
      "Governments worldwide are drafting AI legislation. The EU AI Act (2024) is the first comprehensive framework. Key debates: who governs AI, how to balance innovation vs. safety, and global coordination.",
    category: "debate",
    x: 1800,
    y: 420,
  },
  {
    id: "compute",
    title: "Compute & Scaling Laws",
    description:
      "Kaplan et al. (2020) demonstrated that model performance scales predictably with compute, data, and parameters. Scaling laws have driven the compute arms race and justified massive training runs.",
    category: "concept",
    x: 1200,
    y: 340,
  },
  {
    id: "llm",
    title: "Large Language Models",
    description:
      "LLMs are transformer models trained on web-scale text data. They exhibit emergent capabilities like reasoning, code generation, and few-shot learning. GPT-4, Gemini, Claude, and Llama are prominent examples.",
    category: "concept",
    x: 1420,
    y: 520,
  },
];

export const initialEdges: GraphEdge[] = [
  { id: "e1", source: "logic", target: "turing", label: "mathematical foundation" },
  { id: "e2", source: "turing", target: "turing_test", label: "proposed in 1950" },
  { id: "e3", source: "turing", target: "dartmouth", label: "intellectual lineage" },
  { id: "e4", source: "mccarthy", target: "dartmouth", label: "organized & named AI" },
  { id: "e5", source: "dartmouth", target: "symbolic_ai", label: "launched the field" },
  { id: "e6", source: "symbolic_ai", target: "ai_winter1", label: "overpromised, underdelivered", dashed: true },
  { id: "e7", source: "ai_winter1", target: "ai_winter2", label: "recurring pattern", dashed: true },
  { id: "e8", source: "dartmouth", target: "ml", label: "alternative paradigm" },
  { id: "e9", source: "ml", target: "neural_nets", label: "key technique" },
  { id: "e10", source: "neural_nets", target: "backprop", label: "trained via" },
  { id: "e11", source: "backprop", target: "deep_learning", label: "enabled scaling" },
  { id: "e12", source: "deep_learning", target: "imagenet", label: "proved on ImageNet" },
  { id: "e13", source: "deep_learning", target: "rl", label: "combined for game AI" },
  { id: "e14", source: "rl", target: "alphago", label: "core algorithm" },
  { id: "e15", source: "deep_learning", target: "nlp", label: "revolutionized" },
  { id: "e16", source: "nlp", target: "attention", label: "key innovation" },
  { id: "e17", source: "attention", target: "transformer", label: "formalized in 2017" },
  { id: "e18", source: "transformer", target: "gpt", label: "architecture basis" },
  { id: "e19", source: "transformer", target: "compute", label: "scales with compute" },
  { id: "e20", source: "gpt", target: "chatgpt", label: "RLHF fine-tuning" },
  { id: "e21", source: "gpt", target: "openai", label: "flagship product" },
  { id: "e22", source: "openai", target: "chatgpt", label: "launched Nov 2022" },
  { id: "e23", source: "deepmind", target: "alphago", label: "created" },
  { id: "e24", source: "deepmind", target: "alphafold", label: "created" },
  { id: "e25", source: "alphago", target: "alphafold", label: "RL → science", dashed: true },
  { id: "e26", source: "openai", target: "anthropic", label: "founders departed", dashed: true },
  { id: "e27", source: "chatgpt", target: "agi_debate", label: "reignited debate" },
  { id: "e28", source: "openai", target: "alignment", label: "core mission", dashed: true },
  { id: "e29", source: "anthropic", target: "alignment", label: "constitutional AI" },
  { id: "e30", source: "chatgpt", target: "regulation", label: "triggered legislation" },
  { id: "e31", source: "agi_debate", target: "regulation", label: "drives urgency" },
  { id: "e32", source: "compute", target: "gpt", label: "justified scaling" },
  { id: "e33", source: "transformer", target: "llm", label: "gave birth to" },
  { id: "e34", source: "llm", target: "chatgpt", label: "underlies" },
  { id: "e35", source: "llm", target: "agi_debate", label: "emergent capabilities", dashed: true },
  { id: "e36", source: "alignment", target: "agi_debate", label: "safety pre-condition" },
  { id: "e37", source: "deepmind", target: "compute", label: "compute-driven research" },
  { id: "e38", source: "ai_winter2", target: "ml", label: "pivot to learning" },
];
