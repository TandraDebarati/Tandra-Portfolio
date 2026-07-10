export type Project = {
  title: string;
  category: string;
  categoryIcon: 'brain' | 'scan' | 'database' | 'activity' | 'map';
  image: string;
  description: string;
  tags: string[];
  technologies: string[];
  github?: string;
  demo?: string;
  paper?: string;
};

export const projects: Project[] = [
  {
    title: 'Agentic AI-Based Medical Report Generation from Chest X-Rays',
    category: 'AI • Computer Vision • LLM',
    categoryIcon: 'brain',
    image: '/images/agentic.png',
    description:
      'An intelligent healthcare solution that automatically generates radiology reports from chest X-ray images using Computer Vision, Transformers, Large Language Models, and Agentic AI. The system extracts meaningful visual features from medical images, understands clinical context using ClinicalBERT/BioBERT, and produces accurate diagnostic reports.',
    tags: ['AI', 'Computer Vision', 'LLM'],
    technologies: ['Python', 'PyTorch', 'Transformers', 'Agentic AI', 'ClinicalBERT', 'BioBERT', 'DenseNet', 'Vision Transformer (ViT)', 'GANs'],
    github: 'https://github.com',
    paper: 'https://example.com',
  },
  {
    title: 'Smart Fuel Station System with Automatic Challan Detection',
    category: 'Computer Vision • Data Engineering',
    categoryIcon: 'scan',
    image: '/images/fuel.png',
    description:
      'A smart automation system designed to enhance fuel station operations by integrating Automatic Number Plate Recognition (ANPR) with real-time challan verification. The application detects vehicle license plates using Computer Vision and OCR, checks pending traffic violations, and automatically adds outstanding fines to the fuel bill.',
    tags: ['CV', 'Data', 'Automation'],
    technologies: ['Python', 'OpenCV', 'Tesseract OCR', 'SQL', 'Data Warehousing', 'Pattern Mining'],
    github: 'https://github.com',
    demo: 'https://example.com',
  },
  {
    title: 'LSTM-Based Real-Time Stress Detection Using the WESAD Dataset',
    category: 'Machine Learning • Healthcare AI',
    categoryIcon: 'activity',
    image: '/images/stress.png',
    description:
      'A deep learning application that predicts human stress levels from physiological sensor data using Long Short-Term Memory (LSTM) networks. Trained on the WESAD dataset, the model achieved 97% classification accuracy while significantly reducing misclassification compared to traditional approaches.',
    tags: ['ML', 'Healthcare', 'Deep Learning'],
    technologies: ['Python', 'TensorFlow', 'LSTM', 'Machine Learning', 'Deep Learning', 'WESAD Dataset'],
    github: 'https://github.com',
  },
  {
    title: 'METRO PATH – Shortest Route Finder',
    category: 'Algorithms • C++',
    categoryIcon: 'map',
    image: '/images/metro.png',
    description:
      'A graph-based simulation that computes the shortest travel route across a metro network using Dijkstra\'s Algorithm. The project models metro stations as graph nodes and railway connections as weighted edges, allowing users to visualize the network and determine the most efficient path between stations.',
    tags: ['Algorithms', 'C++', 'Graphs'],
    technologies: ['C++', 'Data Structures & Algorithms', 'Graph Theory', "Dijkstra's Algorithm", 'STL Vectors'],
    github: 'https://github.com',
  },
];
