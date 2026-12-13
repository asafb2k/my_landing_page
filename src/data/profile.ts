/** All site copy lives here, so content edits never touch layout code. */

export const profile = {
  name: 'Asaf Ishay Berreby',
  role: 'Machine Learning Engineer',
  focus: 'Computer Vision & ML Infrastructure',
  location: 'Israel',
  email: 'asafb2k@gmail.com',
  intro: 'I take deep learning systems from data labeling and PyTorch training to real-time production inference.',
  now: 'Rakuten Viber · Data Infrastructure · Israel',
  /** Shown on the portrait, styled like an object-detection label. */
  detectionLabel: 'ml_engineer 0.99',
  links: {
    github: 'https://github.com/asafb2k',
    linkedin: 'https://www.linkedin.com/in/asaf-ishay-bereby-data-science/',
    kaggle: 'https://www.kaggle.com/asafberreby',
  },
};

export const stats = [
  { value: '10+', label: 'deep learning models in one real-time pipeline' },
  { value: '4+', label: 'years of production ML & computer vision' },
  { value: '1st', label: 'in class in 2 of 4 Kaggle challenges' },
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
      'Developed a real-time tennis data extractor on the computer vision team: 10+ deep learning models (YOLO, MMOCR, X3D) trained in PyTorch that turn match video into match and player statistics.',
      'Built a 3D U-Net ball ground-hit detector end to end, from data labeling through training to deployment.',
      'Deployed the multi-model pipeline on NVIDIA Triton Inference Server with TensorRT, orchestrating parallel and chained models for real-time inference.',
      'Shipped microservices to Kubernetes on AWS and GCP using Docker, Kafka, and Redis.',
      'Built automation tools for training, annotation, and model testing; versioned code and model weights with Git LFS and covered the code with Pytest.',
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

export type ProjectArtKind = 'trade' | 'groundhit' | 'triton' | 'kaggle';

export type Project = {
  art: ProjectArtKind;
  title: string;
  description: string;
  tags: string[];
  url?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    art: 'trade',
    title: 'RapidTradeView',
    description:
      'Stock and ETF research app for web and Android combining market data, technical indicators, analyst consensus, news and social sentiment, and daily ranked picks.',
    tags: ['Next.js', 'Rust', 'PostgreSQL', 'React Native'],
    url: 'https://www.rapidtradeview.trade/',
    featured: true,
  },
  {
    art: 'groundhit',
    title: 'Ground-hit Detector',
    description: '3D U-Net ball ground-hit detector built end to end, from data labeling through PyTorch training to deployment.',
    tags: ['PyTorch', '3D U-Net', 'Video'],
  },
  {
    art: 'triton',
    title: 'Triton Orchestration',
    description: '10+ deep learning models served in real time on NVIDIA Triton with TensorRT, orchestrating parallel and chained inference.',
    tags: ['NVIDIA Triton', 'TensorRT', 'Docker'],
  },
  {
    art: 'kaggle',
    title: 'Kaggle Challenges',
    description: 'Ranked 1st in class in 2 of 4 competitive ML challenges.',
    tags: ['Kaggle', 'Competitive ML'],
    url: 'https://www.kaggle.com/asafberreby',
  },
];

/** Item names double as keys for the icons in components/Skills.tsx. */
export const skills = [
  { group: 'Languages', items: ['Python', 'C++', 'SQL'] },
  { group: 'ML & vision', items: ['PyTorch', 'YOLO', '3D CNNs', 'X3D', '3D U-Net', 'MMOCR'] },
  { group: 'Serving', items: ['NVIDIA Triton', 'TensorRT', 'Docker', 'Kubernetes', 'AWS', 'GCP'] },
  { group: 'Engineering', items: ['Microservices', 'Kafka', 'Redis', 'Git & Git LFS', 'Pytest'] },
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
  title: 'Staff sergeant, Givati Brigade',
  detail: 'Combat soldier (full service). 300+ days of reserve duty since October 7, 2023.',
};
