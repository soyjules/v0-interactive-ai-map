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
  foundation: "#3b82f6",
  concept:    "#8b5cf6",
  milestone:  "#10b981",
  company:    "#f59e0b",
  model:      "#06b6d4",
  debate:     "#ef4444",
  branch:     "#a855f7",
  person:     "#f97316",
};

export const CATEGORY_LABELS: Record<NodeCategory, string> = {
  foundation: "Base",
  concept:    "Concepto",
  milestone:  "Hito",
  company:    "Empresa",
  model:      "Modelo",
  debate:     "Debate",
  branch:     "Rama",
  person:     "Pionero/a",
};

export const DEFAULT_NODE_WIDTH = 180;
export const DEFAULT_NODE_HEIGHT = 64;

export const initialNodes: GraphNode[] = [
  // --- Bases ---
  {
    id: "logic",
    title: "Lógica y Matemáticas",
    description:
      "La historia de la IA empieza acá. La lógica formal (Aristóteles), el álgebra booleana (Boole) y los teoremas de incompletitud de Gödel establecieron que el razonamiento abstracto podía formalizarse mecánicamente. Sin un lenguaje matemático para el pensamiento, no habría nada que una máquina pudiera computar.",
    category: "foundation",
    x: 200,
    y: 160,
  },
  {
    id: "turing",
    title: "Alan Turing",
    description:
      "Partiendo directamente de la lógica formal, Turing inventó la Máquina de Turing teórica (1936) —demostrando que cualquier función computable podía ejecutarse en una máquina universal. Luego planteó la pregunta fundacional de la IA en su paper de 1950: '¿Pueden pensar las máquinas?' Su trabajo transformó las matemáticas en un plano para la inteligencia.",
    category: "person",
    x: 480,
    y: 100,
  },
  {
    id: "turing_test",
    title: "Test de Turing",
    description:
      "La respuesta práctica de Turing a '¿Pueden pensar las máquinas?' fue esquivar la filosofía: si las respuestas conversacionales de una máquina son indistinguibles de las de un humano, tratala como inteligente. Publicado en 1950, reencuadró el objetivo de la IA desde el mecanismo interno hasta el comportamiento observable, y sigue siendo un referente cultural.",
    category: "milestone",
    x: 740,
    y: 80,
  },
  {
    id: "dartmouth",
    title: "Conferencia de Dartmouth 1956",
    description:
      "Reuniendo a los herederos intelectuales de la visión de Turing, este taller de 6 semanas en el Dartmouth College acuñó el término 'Inteligencia Artificial' y la lanzó como disciplina formal. Los asistentes creían que las máquinas podrían simular cada aspecto de la inteligencia humana, fijando ambiciones —y expectativas— difíciles de cumplir.",
    category: "milestone",
    x: 680,
    y: 240,
  },
  {
    id: "mccarthy",
    title: "John McCarthy",
    description:
      "El organizador de la Conferencia de Dartmouth y el hombre que le puso nombre al campo. McCarthy inventó LISP (1958), el primer lenguaje diseñado específicamente para razonamiento simbólico, y defendió la idea de que la inteligencia es fundamentalmente manipulación de símbolos, supuesto que definió las siguientes dos décadas de investigación en IA.",
    category: "person",
    x: 460,
    y: 260,
  },

  // --- Ramas ---
  {
    id: "symbolic_ai",
    title: "IA Simbólica",
    description:
      "El descendiente directo de la visión fundacional de Dartmouth. También llamada GOFAI (Good Old-Fashioned AI), representaba el conocimiento como reglas explícitas, predicados lógicos y ontologías artesanales. Durante 30 años fue la IA dominante, pero su rigidez la hacía frágil fuera de dominios acotados, lo que terminó generando desilusión.",
    category: "branch",
    x: 220,
    y: 380,
  },
  {
    id: "ml",
    title: "Aprendizaje Automático",
    description:
      "Cuando la IA simbólica llegó a sus límites, los investigadores viraron: en lugar de codificar reglas a mano, que la máquina las descubra a partir de datos. Este cambio de paradigma —de la lógica a la estadística— se convirtió en el fundamento de la IA moderna. El aprendizaje automático heredó el objetivo de la inteligencia pero lo persiguió mediante reconocimiento de patrones.",
    category: "branch",
    x: 620,
    y: 380,
  },
  {
    id: "neural_nets",
    title: "Redes Neuronales",
    description:
      "El contraargumento biológico a la IA simbólica. Si el cerebro aprende en lugar de razonar explícitamente, quizás las máquinas deberían hacer lo mismo. El Perceptrón de Rosenblatt (1957) fue el primer modelo funcional. Tras décadas de abandono durante los inviernos de la IA, las redes neuronales protagonizarían el regreso más espectacular de la historia del campo.",
    category: "concept",
    x: 840,
    y: 300,
  },
  {
    id: "deep_learning",
    title: "Aprendizaje Profundo",
    description:
      "El renacimiento de las redes neuronales, impulsado por tres fuerzas convergentes: más datos, más cómputo (GPUs) y el redescubrimiento de arquitecturas profundas. Donde las redes superficiales aprendían patrones simples, las redes profundas con muchas capas podían aprender representaciones jerárquicas —caras a partir de píxeles, significado a partir de palabras— logrando lo que la IA simbólica nunca pudo.",
    category: "branch",
    x: 1020,
    y: 220,
  },
  {
    id: "rl",
    title: "Aprendizaje por Refuerzo",
    description:
      "Un sabor diferente de aprendizaje: el agente no recibe ejemplos etiquetados sino que aprende probando cosas y recibiendo recompensas o penalizaciones. Arraigado en la psicología conductual y la programación dinámica de Bellman, el RL pasó al centro de la IA cuando DeepMind lo combinó con redes profundas para crear agentes capaces de dominar juegos complejos.",
    category: "branch",
    x: 1060,
    y: 420,
  },
  {
    id: "nlp",
    title: "Procesamiento del Lenguaje Natural",
    description:
      "El lenguaje es el dominio más difícil para la IA: ambiguo, contextual e infinito en sus combinaciones. El PLN evolucionó de parsers basados en reglas a modelos estadísticos y luego a modelos neuronales de secuencias. Sus desafíos terminaron forzando la invención del mecanismo de atención y el Transformer, que luego transformaron toda la IA.",
    category: "branch",
    x: 820,
    y: 540,
  },

  // --- Inviernos de la IA ---
  {
    id: "ai_winter1",
    title: "Primer Invierno de la IA",
    description:
      "El ajuste de cuentas inevitable para las promesas sobreconfiadas de la IA simbólica. El Informe Lighthill (1973) concluyó que la IA no había cumplido con sus grandes promesas. El financiamiento colapsó tanto en Reino Unido como en EE.UU. La lección: la inteligencia es mucho más difícil de codificar en reglas de lo que cualquiera había imaginado.",
    category: "milestone",
    x: 200,
    y: 520,
  },
  {
    id: "ai_winter2",
    title: "Segundo Invierno de la IA",
    description:
      "Los sistemas expertos —la encarnación comercial de la IA simbólica— no lograron escalar ni mantenerse. El mercado de las máquinas Lisp colapsó y DARPA volvió a recortar fondos. Irónicamente, este segundo invierno preparó el terreno para la revolución del aprendizaje automático: con la IA simbólica desacreditada, los enfoques basados en datos finalmente recibieron atención seria.",
    category: "milestone",
    x: 400,
    y: 600,
  },

  // --- Conceptos y hitos clave ---
  {
    id: "backprop",
    title: "Retropropagación",
    description:
      "La llave algorítmica que desbloqueó las redes neuronales. Rumelhart, Hinton y Williams (1986) demostraron cómo calcular gradientes eficientemente a través de redes multicapa, haciendo práctico el entrenamiento de arquitecturas profundas. Sin retropropagación, las redes neuronales seguirían siendo modelos de juguete; con ella, se convirtieron en un motor de aprendizaje capaz de cosas notables.",
    category: "concept",
    x: 760,
    y: 440,
  },
  {
    id: "cuda",
    title: "CUDA (NVIDIA, 2006)",
    description:
      "El habilitador oculto de la revolución del aprendizaje profundo. La plataforma CUDA de NVIDIA (2006) permitió el cómputo de propósito general en GPUs —chips diseñados para renderizado gráfico paralelo pero perfectamente adaptados a las operaciones matriciales que requieren las redes neuronales. El entrenamiento que llevaba semanas en CPUs ahora podía hacerse en horas. CUDA hizo viable económicamente el aprendizaje profundo a gran escala.",
    category: "milestone",
    x: 1060,
    y: -40,
  },
  {
    id: "nvidia",
    title: "NVIDIA",
    description:
      "NVIDIA no se propuso impulsar la revolución de la IA, pero su arquitectura GPU resultó ser ideal para las multiplicaciones matriciales que sustentan el entrenamiento de redes neuronales. Cuando CUDA hizo programables las GPUs para cómputo general, NVIDIA se convirtió en la capa de infraestructura indispensable de la IA moderna, posición que mantiene con sus chips H100 y Blackwell.",
    category: "company",
    x: 860,
    y: -60,
  },
  {
    id: "alexnet",
    title: "AlexNet (2012)",
    description:
      "El punto de inflexión. AlexNet —construida por Krizhevsky, Sutskever y Hinton— ganó la competencia ImageNet 2012 con un margen tan amplio que fue llamado un hito histórico. Fue la prueba de concepto de que redes profundas entrenadas en GPUs con grandes datasets podían demoler los enfoques diseñados a mano. Cada sistema de visión moderno, modelo de lenguaje e IA multimodal traza su linaje a este momento.",
    category: "milestone",
    x: 1200,
    y: 60,
  },
  {
    id: "attention",
    title: "Mecanismo de Atención",
    description:
      "El avance clave del PLN: no todas las palabras de una oración son igualmente relevantes para entender cualquier palabra dada. Bahdanau et al. (2014) introdujeron la atención para traducción; Vaswani et al. (2017) la convirtieron en la arquitectura completa en su paper 'Attention Is All You Need'. Este mecanismo —que permite al modelo enfocarse dinámicamente en el contexto relevante— se convirtió en el motor de todos los grandes modelos de lenguaje.",
    category: "concept",
    x: 1000,
    y: 570,
  },
  {
    id: "transformer",
    title: "Arquitectura Transformer",
    description:
      "La arquitectura que unificó y escaló la IA. Al reemplazar las redes recurrentes con auto-atención pura, los Transformers habilitaron una paralelización masiva durante el entrenamiento, permitiendo que los modelos crecieran a miles de millones de parámetros. Cada LLM importante (GPT, Gemini, Claude, Llama) es un Transformer. El paper de 2017 'Attention Is All You Need' es posiblemente la publicación de IA más influyente desde la retropropagación.",
    category: "milestone",
    x: 1200,
    y: 460,
  },

  // --- Empresas ---
  {
    id: "openai",
    title: "OpenAI",
    description:
      "Fundada en 2015 como organización sin fines de lucro preocupada explícitamente porque una IA poderosa pudiera ser construida por una sola corporación sin supervisión pública. La ironía: OpenAI se convirtió en esa corporación. Su transición a un modelo de lucro limitado y la asociación con Microsoft habilitaron el cómputo necesario para construir GPT-4 y ChatGPT, productos que desencadenaron una carrera global de IA.",
    category: "company",
    x: 1380,
    y: 260,
  },
  {
    id: "deepmind",
    title: "DeepMind",
    description:
      "Un laboratorio londinense que creyó que el camino hacia la AGI pasaba por juegos y problemas científicos. Fundado en 2010, adquirido por Google en 2014. La cultura de DeepMind de combinar aprendizaje profundo con aprendizaje por refuerzo produjo AlphaGo, AlphaZero y AlphaFold, tres de los logros de IA más celebrados de la década de 2010.",
    category: "company",
    x: 1280,
    y: 120,
  },
  {
    id: "anthropic",
    title: "Anthropic",
    description:
      "Nacida de la desilusión con la dirección de OpenAI en materia de seguridad. En 2021, Dario Amodei, Daniela Amodei y colegas se fueron para construir un laboratorio de IA con la seguridad como principio fundamental. Su técnica de IA Constitucional entrena modelos para que critiquen y refinen sus propias respuestas según principios explícitos. Claude, su modelo insignia, es la encarnación directa de esta filosofía.",
    category: "company",
    x: 1480,
    y: 420,
  },

  // --- Modelos ---
  {
    id: "gpt",
    title: "Serie GPT",
    description:
      "La demostración de OpenAI de que la escala es una estrategia. GPT-1 (2018) mostró que los modelos de lenguaje podían transferir conocimiento. GPT-2 (2019) fue tan fluido que OpenAI inicialmente lo retuvo por miedo a usos maliciosos. GPT-3 (2020, 175B parámetros) exhibió sorprendentes capacidades few-shot. GPT-4 (2023) se acercó al desempeño humano experto en pruebas profesionales. Cada paso demostró que más cómputo y datos producen capacidades cualitativamente nuevas.",
    category: "model",
    x: 1500,
    y: 180,
  },
  {
    id: "chatgpt",
    title: "ChatGPT",
    description:
      "El momento en que la IA se volvió masiva. Lanzado en noviembre de 2022 como un modelo GPT-3.5 ajustado con RLHF (Aprendizaje por Refuerzo desde Retroalimentación Humana), ChatGPT llegó a 100 millones de usuarios en dos meses, más rápido que cualquier producto en la historia. No solo demostró la capacidad de la IA; obligó a cada gobierno, corporación e individuo a formarse una opinión sobre la inteligencia artificial.",
    category: "model",
    x: 1620,
    y: 320,
  },
  {
    id: "alphago",
    title: "AlphaGo / AlphaZero",
    description:
      "El momento en que la comunidad de IA dejó de subestimar lo que el RL profundo podía lograr. AlphaGo (2016) venció al campeón mundial de Go Lee Sedol, un hito que la mayoría de los expertos predecía aún a una década de distancia. AlphaZero luego dominó el Ajedrez, el Shogi y el Go partiendo únicamente de las reglas, usando auto-juego. Demostró que aprender desde cero, sin conocimiento humano, puede superar la experiencia humana acumulada.",
    category: "milestone",
    x: 1200,
    y: 600,
  },
  {
    id: "alphafold",
    title: "AlphaFold",
    description:
      "La primera contribución inequívoca del aprendizaje profundo a la ciencia dura. El plegamiento de proteínas —predecir la estructura 3D a partir de la secuencia de aminoácidos— había sido un problema sin resolver durante 50 años en biología. AlphaFold2 lo resolvió con precisión atómica en CASP14 (2020). Demostró que la IA no es solo una herramienta para empresas tecnológicas sino un instrumento transformador para el descubrimiento científico en todas las disciplinas.",
    category: "milestone",
    x: 1380,
    y: 680,
  },

  // --- Debates ---
  {
    id: "agi_debate",
    title: "Debate sobre AGI",
    description:
      "A medida que los LLMs superaban benchmark tras benchmark, la pregunta sobre la Inteligencia Artificial General —IA que iguala la cognición humana en todos los dominios— se volvió imposible de ignorar. Algunos investigadores argumentan que GPT-4 muestra señales tempranas; otros insisten en que es un sofisticado reconocedor de patrones sin comprensión real. Las apuestas son existenciales: los plazos para la AGI ahora moldean inversiones, políticas y geopolítica.",
    category: "debate",
    x: 1680,
    y: 540,
  },
  {
    id: "alignment",
    title: "Alineamiento de IA",
    description:
      "El desafío más profundo detrás de la capacidad: ¿cómo aseguramos que los sistemas de IA realmente quieran lo que nosotros queremos que quieran? A medida que los modelos se vuelven más poderosos, el desalineamiento entre los valores humanos y los objetivos del modelo podría causar daños catastróficos, no por malicia sino por optimización del objetivo equivocado. Este campo —que abarca interpretabilidad, RLHF e IA Constitucional— puede determinar si la IA avanzada es una herramienta o una amenaza.",
    category: "debate",
    x: 1700,
    y: 160,
  },
  {
    id: "regulation",
    title: "Regulación de la IA",
    description:
      "La tecnología rara vez espera a las leyes, pero ChatGPT comprimió los tiempos. La Ley de IA de la UE (2024) se convirtió en la primera legislación integral de IA del mundo, clasificando sistemas por riesgo e imponiendo obligaciones a los desarrolladores. Mientras tanto, EE.UU., Reino Unido y China siguen marcos divergentes. La tensión central: cómo prevenir daños sin ceder ventaja de IA a competidores dispuestos a tomar menos precauciones.",
    category: "debate",
    x: 1800,
    y: 420,
  },
  {
    id: "compute",
    title: "Cómputo y Leyes de Escala",
    description:
      "El paper de Kaplan et al. de 2020 reveló algo impactante: el rendimiento de la IA escala de forma predecible con cómputo, datos y parámetros, y no muestra un techo obvio. Esto transformó el desarrollo de IA en una competencia de infraestructura. Si más cómputo produce consistentemente mejores modelos, entonces quien controle más chips, energía y datos gana. También planteó preguntas incómodas sobre sostenibilidad y concentración de poder.",
    category: "concept",
    x: 1200,
    y: 340,
  },
  {
    id: "llm",
    title: "Grandes Modelos de Lenguaje",
    description:
      "La convergencia de Transformers, leyes de escala y enormes presupuestos de cómputo produjo una nueva clase de sistema: LLMs entrenados en billones de tokens de texto. Estos modelos exhiben capacidades emergentes —razonamiento, código, traducción, resumen— que no fueron entrenadas explícitamente. GPT-4, Gemini, Claude y Llama representan la frontera actual. Si sus capacidades constituyen comprensión o interpolación sofisticada sigue siendo el debate definitorio del campo.",
    category: "concept",
    x: 1420,
    y: 520,
  },
];

export const initialEdges: GraphEdge[] = [
  { id: "e1",  source: "logic",         target: "turing",        label: "fundamento matemático" },
  { id: "e2",  source: "turing",        target: "turing_test",   label: "propuesto en 1950" },
  { id: "e3",  source: "turing",        target: "dartmouth",     label: "linaje intelectual" },
  { id: "e4",  source: "mccarthy",      target: "dartmouth",     label: "organizó y nombró la IA" },
  { id: "e5",  source: "dartmouth",     target: "symbolic_ai",   label: "lanzó el campo" },
  { id: "e6",  source: "symbolic_ai",   target: "ai_winter1",    label: "prometió de más, entregó de menos", dashed: true },
  { id: "e7",  source: "ai_winter1",    target: "ai_winter2",    label: "patrón recurrente", dashed: true },
  { id: "e8",  source: "dartmouth",     target: "ml",            label: "paradigma alternativo" },
  { id: "e9",  source: "ml",            target: "neural_nets",   label: "técnica clave" },
  { id: "e10", source: "neural_nets",   target: "backprop",      label: "entrenadas con" },
  { id: "e11", source: "backprop",      target: "deep_learning", label: "habilitó el escalado" },
  { id: "e_cuda1", source: "nvidia",    target: "cuda",          label: "creó plataforma GPU" },
  { id: "e_cuda2", source: "cuda",      target: "deep_learning", label: "hizo viable el entrenamiento masivo" },
  { id: "e_cuda3", source: "deep_learning", target: "alexnet",   label: "demostrado en ImageNet 2012" },
  { id: "e_cuda4", source: "nvidia",    target: "alexnet",       label: "hardware GPU que lo corrió", dashed: true },
  { id: "e12", source: "deep_learning", target: "rl",            label: "combinado para IA en juegos" },
  { id: "e14", source: "rl",            target: "alphago",       label: "algoritmo central" },
  { id: "e15", source: "deep_learning", target: "nlp",           label: "revolucionó" },
  { id: "e16", source: "nlp",           target: "attention",     label: "innovación clave" },
  { id: "e17", source: "attention",     target: "transformer",   label: "formalizado en 2017" },
  { id: "e18", source: "transformer",   target: "gpt",           label: "base de la arquitectura" },
  { id: "e19", source: "transformer",   target: "compute",       label: "escala con cómputo" },
  { id: "e20", source: "gpt",           target: "chatgpt",       label: "ajuste fino con RLHF" },
  { id: "e21", source: "gpt",           target: "openai",        label: "producto insignia" },
  { id: "e22", source: "openai",        target: "chatgpt",       label: "lanzado nov 2022" },
  { id: "e23", source: "deepmind",      target: "alphago",       label: "creó" },
  { id: "e24", source: "deepmind",      target: "alphafold",     label: "creó" },
  { id: "e25", source: "alphago",       target: "alphafold",     label: "RL → ciencia", dashed: true },
  { id: "e26", source: "openai",        target: "anthropic",     label: "fundadores se fueron", dashed: true },
  { id: "e27", source: "chatgpt",       target: "agi_debate",    label: "reabrió el debate" },
  { id: "e28", source: "openai",        target: "alignment",     label: "misión central", dashed: true },
  { id: "e29", source: "anthropic",     target: "alignment",     label: "IA Constitucional" },
  { id: "e30", source: "chatgpt",       target: "regulation",    label: "disparó legislación" },
  { id: "e31", source: "agi_debate",    target: "regulation",    label: "impulsa la urgencia" },
  { id: "e32", source: "compute",       target: "gpt",           label: "justificó el escalado" },
  { id: "e33", source: "transformer",   target: "llm",           label: "arquitectura fundamental" },
  { id: "e34", source: "compute",       target: "llm",           label: "hace posible el tamaño" },
  { id: "e35", source: "llm",           target: "chatgpt",       label: "instancia del producto" },
  { id: "e36", source: "llm",           target: "agi_debate",    label: "capacidades emergentes" },
  { id: "e37", source: "alphafold",     target: "agi_debate",    label: "expandió el alcance", dashed: true },
  { id: "e38", source: "alignment",     target: "agi_debate",    label: "eleva las apuestas" },
  { id: "e39", source: "alexnet",       target: "deepmind",      label: "inspiró labs compute-first", dashed: true },
];
