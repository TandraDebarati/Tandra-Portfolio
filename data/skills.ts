export type SkillGroup = {
  title: string;
  icon: 'code' | 'brain' | 'boxes' | 'database' | 'server' | 'cloud' | 'cpu' | 'laptop';
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: 'Programming Languages',
    icon: 'code',
    items: ['Python', 'C++', 'C', 'HTML & CSS'],
  },
  {
    title: 'Artificial Intelligence & Machine Learning',
    icon: 'brain',
    items: ['Machine Learning', 'Deep Learning', 'Agentic AI', 'Large Language Models (LLMs)', 'Natural Language Processing (NLP)', 'Transformer Models', 'LSTM Networks', 'Computer Vision', 'Model Development'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: 'boxes',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'NumPy', 'Pandas', 'Tesseract OCR'],
  },
  {
    title: 'Data Engineering & Analytics',
    icon: 'database',
    items: ['Data Analysis', 'Exploratory Data Analysis (EDA)', 'ETL (Extract, Transform, Load)', 'Data Warehousing', 'Pattern Mining', 'Data Visualization'],
  },
  {
    title: 'Databases & Backend',
    icon: 'server',
    items: ['MySQL', 'REST APIs', 'Client-Server Architecture'],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    items: ['AWS (Basics)', 'Git', 'GitHub', 'CI/CD'],
  },
  {
    title: 'Core Computer Science',
    icon: 'cpu',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Problem Solving', 'Log Analysis'],
  },
  {
    title: 'Tools & Collaboration',
    icon: 'laptop',
    items: ['GitHub', 'Microsoft Excel', 'Microsoft Word', 'Microsoft PowerPoint', 'Discord', 'Email Communication'],
  },
];
