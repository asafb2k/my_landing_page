/** All site copy lives here, so content edits never touch layout code. */

export const profile = {
  name: 'Asaf Ishay Berreby',
  role: 'Machine Learning Engineer',
  location: 'Israel',
  email: 'asafb2k@gmail.com',
  intro: 'I build computer vision systems and run them in production.',
  now: 'ML Engineer at Rakuten Viber',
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
  { value: '4+', label: 'years of computer vision in production' },
  { value: '1st', label: 'place in Kaggle class competitions' },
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
      'Built the real-time tennis data extractor on the computer vision team.',
      'Took the ground-hit detector from data labeling to deployment.',
      'Automated training, annotation, and model testing.',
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
    stack: ['PyTorch', 'Triton', 'TensorRT', 'Kubernetes', 'AWS', 'GCP', 'Docker', 'Kafka', 'Redis'],
  },
];

export type ProjectArtKind = 'trade' | 'groundhit' | 'triton' | 'kaggle' | 'crypto';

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
      'Stock and ETF research in one fast view: prices, indicators, analyst consensus, sentiment, and daily ranked picks. Web and Android, built in my free time.',
    tags: ['Next.js', 'Rust', 'PostgreSQL', 'React Native'],
    url: 'https://www.rapidtradeview.trade/',
    featured: true,
  },
  {
    art: 'groundhit',
    title: 'Ground-hit Detector',
    description: 'A 3D U-Net that finds the moment a tennis ball hits the ground in match video.',
    tags: ['PyTorch', '3D U-Net', 'Video'],
  },
  {
    art: 'triton',
    title: 'Triton Orchestration',
    description: 'Ten-plus networks served as one real-time pipeline, some in parallel and some chained.',
    tags: ['Triton', 'TensorRT', 'Docker'],
  },
  {
    art: 'kaggle',
    title: 'Kaggle Competitions',
    description: 'First-place and other top-four finishes in class competitions.',
    tags: ['Kaggle', 'Competitive ML'],
    url: 'https://www.kaggle.com/asafberreby',
  },
  {
    art: 'crypto',
    title: 'Crypto Price Prediction',
    description: 'An LSTM that predicts crypto prices from Twitter and Binance data.',
    tags: ['LSTM', 'NLP', 'Web scraping'],
  },
];

/** Item names double as keys for the icons in components/Skills.tsx. */
export const skills = [
  { group: 'Languages', items: ['Python', 'C++', 'SQL'] },
  { group: 'ML & vision', items: ['PyTorch', 'YOLO', '3D CNNs', 'MMOCR', 'LSTM'] },
  { group: 'Serving', items: ['NVIDIA Triton', 'TensorRT', 'Docker', 'Kubernetes', 'AWS', 'GCP'] },
  { group: 'Engineering', items: ['Microservices', 'Kafka', 'Redis', 'Git LFS', 'Pytest'] },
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
  detail: 'Combat soldier. 300+ days of reserve duty since October 7, 2023.',
};
