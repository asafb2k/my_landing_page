/** All site copy lives here, so content edits never touch layout code. */

export const profile = {
  name: 'Asaf Ishay Berreby',
  role: 'Machine Learning & AI Engineer',
  focus: 'Agentic Systems, Computer Vision & ML Infrastructure',
  location: 'Israel',
  email: 'asafb2k@gmail.com',
  intro:
    'Taking deep learning and agentic AI systems from data, fine-tuning, and evaluation to real-time production inference.',
  bio: 'Currently in data infrastructure at Rakuten Viber; previously built real-time multi-model sports vision pipelines at LSports. Independently architecting AI recommendation engines, MCP tool servers, System-1 serving optimizations, and multi-agent orchestration.',
  now: 'Rakuten Viber · Data Infrastructure · Israel',
  /** Compact mono badge displayed above the framed portrait. */
  portraitBadge: 'ai_systems · ml_infra',
  links: {
    github: 'https://github.com/asafb2k',
    linkedin: 'https://www.linkedin.com/in/asaf-ishay-bereby-data-science/',
  },
};

export const stats = [
  { value: '13', label: 'production MCP tools & live S&P 500 AI eval scoreboard' },
  { value: '2.2×', label: 'System-1 model serving speed-up on a single 24 GB GPU' },
  { value: '10+', label: 'real-time deep learning models served on NVIDIA Triton' },
];

export type Pipeline = {
  input: string;
  models: { name: string; does: string }[];
  output: string;
  runtime: string;
};

export type Job = {
  role: string;
  company: string;
  place: string;
  period: string;
  current?: boolean;
  points: string[];
  pipeline?: Pipeline;
  stack: string[];
};

export const experience: Job[] = [
  {
    role: 'Machine Learning Engineer',
    company: 'Rakuten Viber',
    place: 'Tel Aviv',
    period: '2026 — Present',
    current: true,
    points: [
      'Part of the data infrastructure group, supporting data scientists with reliable, scalable production ML workflows.',
    ],
    stack: [],
  },
  {
    role: 'Machine Learning Engineer',
    company: 'LSports',
    place: 'Ashkelon',
    period: '2021 — 2026',
    points: [
      'Developed a real-time tennis data extractor on the computer vision team: 10+ deep learning models (YOLO, MMOCR, X3D) trained in PyTorch, turning live match video into structured match and player statistics.',
      'Built a 3D U-Net ball ground-hit detector end to end, from data labeling and training through production deployment.',
      'Deployed the multi-model inference pipeline on NVIDIA Triton Inference Server with TensorRT, orchestrating parallel and chained models for low-latency real-time video inference.',
      'Shipped scalable microservices to Kubernetes on AWS and GCP using Docker, Kafka, and Redis; built training, annotation, and evaluation automation versioned with Git LFS and tested with Pytest.',
    ],
    pipeline: {
      input: 'Match video',
      models: [
        { name: 'YOLO', does: 'objects' },
        { name: 'MMOCR', does: 'text' },
        { name: 'X3D', does: 'events' },
        { name: '3D U-Net', does: 'ground hits' },
      ],
      output: 'Live match stats',
      runtime: '10+ models served in real time on NVIDIA Triton + TensorRT',
    },
    stack: [
      'PyTorch',
      'NVIDIA Triton',
      'TensorRT',
      'Kubernetes',
      'AWS',
      'GCP',
      'Docker',
      'Kafka',
      'Redis',
      'Git LFS',
      'Pytest',
    ],
  },
];

export type ProjectArtKind = 'trade' | 'agents' | 'serving';

export type Project = {
  art: ProjectArtKind;
  title: string;
  meta: string;
  description: string;
  tags: string[];
  url?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    art: 'trade',
    title: 'RapidTradeView',
    meta: 'Web, Android & MCP · Production',
    description:
      'Full-stack US stock & ETF intelligence platform featuring an AI recommendation and multi-signal ranking engine that synthesizes market data, technicals, analyst consensus, SEC/congressional filings, and sentiment into daily ranked picks. Includes a live public S&P 500 evaluation scoreboard auditing realized P&L and hit rate, plus a production 13-tool MCP server (OAuth 2.1) for Claude, Cursor, and autonomous agents.',
    tags: ['Next.js', 'Rust', 'PostgreSQL', 'React Native', 'MCP (OAuth 2.1)', 'AI Evals'],
    url: 'https://www.rapidtradeview.trade/',
    featured: true,
  },
  {
    art: 'agents',
    title: 'Autonomous Multi-Agent Engineering Platform',
    meta: 'Local RTX 4090 & Cloud Agents',
    description:
      '4-agent local and cloud orchestration architecture via MCP (stdio & Streamable HTTP over Tailscale) with GitHub-backed shared memory, async task routing, coding-agent delegation, and desktop/browser automation with human-in-the-loop approval gates. Includes local RTX 4090 inference and LoRA fine-tuning pipelines for neural TTS, Whisper alignment, and automated visual QA.',
    tags: ['MCP', 'Multi-Agent', 'Tailscale', 'RTX 4090', 'LoRA', 'Whisper', 'Neural TTS'],
  },
  {
    art: 'serving',
    title: 'System-1 Decision-Model Serving',
    meta: 'RTX 4090 & AWS g6e',
    description:
      'Engineered System-1 decision-model serving optimizations on a single 24 GB RTX 4090 and AWS g6e: achieved 1.1–2.2× inference speed-ups (−3.8 GiB VRAM, probability-fidelity verified) on elephant-1 (9B) and served bison-1 (31B) entirely on-GPU.',
    tags: ['System-1 Models', 'Inference Serving', 'RTX 4090', 'AWS g6e', 'VRAM Optimization'],
    url: 'https://github.com/asafb2k/system_one_models_serving',
  },
];

export type SkillGroup = {
  group: string;
  items: string[];
  featured?: boolean;
};

/** Item names double as keys for the icons in components/Skills.tsx. */
export const skills: SkillGroup[] = [
  {
    group: 'AI & Agents',
    featured: true,
    items: [
      'LLMs',
      'System-1 Models',
      'Multi-Agent Orchestration',
      'MCP (OAuth 2.1)',
      'Tool Calling',
      'RAG',
      'Evals',
      'LoRA',
    ],
  },
  { group: 'Languages', items: ['Python', 'C++', 'SQL'] },
  {
    group: 'ML & Vision',
    items: ['PyTorch', 'YOLO', '3D CNNs (X3D, 3D U-Net)', 'MMOCR', 'Whisper', 'Neural TTS'],
  },
  { group: 'Serving', items: ['NVIDIA Triton', 'TensorRT', 'Docker', 'Kubernetes', 'AWS', 'GCP'] },
  {
    group: 'Engineering',
    items: ['Microservices', 'Kafka', 'Redis', 'PostgreSQL', 'Git & Git LFS', 'Pytest', 'Browser & Desktop Automation'],
  },
];

export const education = [
  {
    degree: 'M.Sc. in Computer Science',
    school: 'The Open University of Israel',
    period: '2025 — Present',
    current: true,
  },
  {
    degree: 'B.Sc. in Software Engineering',
    school: 'SCE College of Engineering · Data Science track',
    period: '2022',
    current: false,
  },
];

export const service = {
  title: 'Staff Sergeant & Combat Soldier, Givati Brigade',
  detail: 'Full service. 300+ days of reserve duty since October 7, 2023.',
};
