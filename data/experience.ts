export type ExperienceItem = {
  role: string;
  company: string;
  duration: string;
  location?: string;
  description: string;
  technologies: string[];
  highlights: string[];
  icon: 'database' | 'briefcase';
};

export const experiences: ExperienceItem[] = [
  {
    role: 'Data Engineering Intern',
    company: 'Bay Consolidation Pvt. Ltd.',
    duration: 'June 2025 – August 2025',
    location: 'Remote / India',
    description:
      'During my internship at Bay Consolidation Pvt. Ltd., I gained hands-on experience working with real-world business data and data engineering workflows. I contributed to transforming raw datasets into meaningful insights by developing efficient data processing pipelines, performing exploratory analysis, and automating reporting tasks that supported faster business decision-making.\n\nI worked extensively with Python, SQL, Pandas, NumPy, and Excel to clean, validate, and analyze structured data while ensuring its quality and consistency. I also assisted in ETL processes, data aggregation, and dashboard reporting, collaborating with different teams to deliver reliable and actionable analytics. By automating repetitive reporting tasks, I helped improve operational efficiency and reduce manual effort across the reporting workflow.\n\nThis experience strengthened my understanding of data engineering principles, data analytics, and business intelligence while enhancing my ability to solve practical problems using data-driven approaches.',
    technologies: ['Python', 'SQL', 'Pandas', 'NumPy', 'Excel', 'ETL', 'Data Analysis', 'Data Visualization'],
    highlights: [
      'Developed efficient data processing workflows.',
      'Cleaned, validated, and transformed business datasets.',
      'Automated reporting processes to reduce manual effort.',
      'Assisted in ETL pipeline development.',
      'Performed exploratory data analysis.',
      'Collaborated with cross-functional teams.',
      'Delivered actionable business insights.',
    ],
    icon: 'database',
  },
];
