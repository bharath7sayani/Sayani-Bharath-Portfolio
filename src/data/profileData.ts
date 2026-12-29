import {
  ResearchPaper,
  Project,
  SkillCategory,
  ExperienceItem,
  EducationItem,
  Achievement,
  Certification,
} from '../types';

export const PROFILE = {
  name: 'Sayani Bharath',
  badge: 'Technology Intern Candidate • B.Tech CSE',
  role: 'Technology Intern Candidate | B.Tech Computer Science and Engineering',
  roles: [
    'Technology Intern Candidate',
    'B.Tech CSE Student (8.74/10 CGPA)',
    'Java, Python & LLM Systems Builder',
    'Explainable AI & Embedded Systems Developer',
  ],
  institution: 'SRM Institute of Science and Technology',
  cgpa: '8.74 / 10',
  cgpaShort: '8.74/10',
  location: 'Chennai, India',
  email: 'bharathsayani147@gmail.com',
  phone: '+91 7847047845',
  github: 'https://github.com/bharath7sayani',
  linkedin: 'https://www.linkedin.com/in/sayani-bharath-540b31354/',
  bio: 'B.Tech Computer Science and Engineering student (CGPA 8.74/10) with a strong foundation in Java, object-oriented programming, data structures and algorithms, and SQL and relational databases. Built an automated real-time monitoring system and a Python log-summarization tool that integrates an LLM API, with Git and GitHub Actions CI. Experienced in testing, debugging and teamwork, with working knowledge of Azure and cloud fundamentals. Seeking a Technology Internship to build reliable enterprise solutions.',
  summaryQuote:
    'B.Tech CSE student (CGPA 8.74/10) building reliable software, LLM-powered automation with GitHub Actions CI, Explainable AI pipelines, and real-time embedded systems.',
  stats: [
    { label: 'CGPA at SRM IST', value: '8.74/10' },
    { label: 'ANTIC 2025 Publications', value: '2' },
    { label: 'Featured Projects', value: '4' },
    { label: 'Awards & Prizes', value: '3+' },
  ],
};

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'mohan-transunet',
    title:
      'Adaptive MOHAN Activation for Enhanced Brain Tumor Segmentation Using TransUNet and Grad-CAM++',
    journal: 'ANTIC 2025 (Published July 2026)',
    date: 'July 2026',
    badge: '🏆 Best Paper Award (IIITM Gwalior)',
    abstract:
      'Introduces an Adaptive MOHAN activation function integrated into a TransUNet encoder-decoder architecture for enhanced MRI-based brain tumor segmentation, paired with Grad-CAM++ visual explanations for transparent clinical interpretability.',
    contribution:
      'Proposed the Adaptive MOHAN activation mechanism within TransUNet and combined it with Grad-CAM++ explainability to improve tumor boundary segmentation while providing interpretable visual attribution.',
    methodology:
      'TransUNet hybrid transformer-CNN segmentation pipeline enhanced with Adaptive MOHAN activation and Grad-CAM++ attribution maps.',
    architecture: 'TransUNet + Adaptive MOHAN Activation + Grad-CAM++',
    focusArea: 'MRI-Based Brain Tumor Segmentation & Explainable AI (XAI)',
    highlights: [
      { label: 'Conference', value: 'ANTIC 2025' },
      { label: 'Publication Date', value: 'July 2026' },
      { label: 'Recognition', value: 'Best Paper Award (IIITM Gwalior)' },
    ],
    pdfUrl: 'assets/resume.pdf',
    bibtex: `@inproceedings{sayani2026mohan,
  title={Adaptive MOHAN Activation for Enhanced Brain Tumor Segmentation Using TransUNet and Grad-CAM++},
  author={Sayani, Bharath},
  booktitle={Proceedings of ANTIC 2025},
  year={2026},
  month={July}
}`,
    githubUrl: 'https://github.com/bharath7sayani',
  },
  {
    id: 'retinal-unet',
    title:
      'Green Channel Enhanced Self-Attention U-Net++ for Multi-Lesion Retinal Segmentation with Uncertainty-Guided Explainability in Diabetic Retinopathy',
    journal: 'ANTIC 2025 (Published July 2026)',
    date: 'July 2026',
    badge: '🥈 Silver Medal (SRM Research Day)',
    abstract:
      'Presents a Green Channel Enhanced Self-Attention U-Net++ framework for multi-lesion retinal segmentation in diabetic retinopathy, incorporating uncertainty-guided explainability to support reliable and interpretable medical image analysis.',
    contribution:
      'Combined green-channel retinal preprocessing with self-attention nested U-Net++ pathways and uncertainty-guided explainability for multi-lesion diabetic retinopathy segmentation.',
    methodology:
      'Green-channel contrast enhancement coupled with a Self-Attention U-Net++ architecture and uncertainty-guided XAI visualizations.',
    architecture: 'Green Channel Enhanced Self-Attention U-Net++ + Uncertainty-Guided XAI',
    focusArea: 'Multi-Lesion Retinal Segmentation in Diabetic Retinopathy',
    highlights: [
      { label: 'Conference', value: 'ANTIC 2025' },
      { label: 'Publication Date', value: 'July 2026' },
      { label: 'Recognition', value: 'Silver Medal (SRM Research Day)' },
    ],
    pdfUrl: 'assets/resume.pdf',
    bibtex: `@inproceedings{sayani2026retinal,
  title={Green Channel Enhanced Self-Attention U-Net++ for Multi-Lesion Retinal Segmentation with Uncertainty-Guided Explainability in Diabetic Retinopathy},
  author={Sayani, Bharath},
  booktitle={Proceedings of ANTIC 2025},
  year={2026},
  month={July}
}`,
    githubUrl: 'https://github.com/bharath7sayani',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'ai-log-summarizer',
    title: 'AI Log Summarizer & Automation Script',
    category: 'ai',
    badge: 'Personal Project',
    shortDesc:
      'Python automation tool integrating an LLM API with engineered prompts to summarize system/application logs, flag errors automatically, and run automated CI tests.',
    problem:
      'Reviewing raw system and application logs manually to spot errors and diagnose incidents is slow and error-prone.',
    solution:
      'Built a Python automation tool that calls an LLM API with engineered prompts to summarize logs and flag errors automatically, backed by a GitHub Actions CI pipeline running automated tests on every commit for security and maintainability.',
    highlights: [
      'Built a Python automation tool that calls an LLM API with engineered prompts to summarize system and application logs and flag errors automatically.',
      'Set up a GitHub Actions CI pipeline running automated tests on every commit, ensuring security and maintainability with source control in Git and GitHub.',
    ],
    techStack: ['Python', 'LLM API', 'Prompt Engineering', 'Git', 'GitHub', 'GitHub Actions CI', 'Automated Testing'],
    architecture: 'Python Automation Script + LLM API Prompt Pipeline + GitHub Actions CI',
    results: 'Automated log summarization, error flagging, and commit-level CI test verification.',
    githubUrl: 'https://github.com/bharath7sayani',
    featured: true,
  },
  {
    id: 'multilingual-query-bot',
    title: 'Voice-Assisted Multilingual Query Bot',
    category: 'ai',
    badge: 'Hackathon — 3rd Prize',
    shortDesc:
      'Python application integrating speech recognition and Google APIs to process multilingual voice queries and generate responses, winning 3rd Prize at Hackathon.',
    problem:
      'Users communicating in regional languages face barriers when interacting with text-only digital query systems.',
    solution:
      'Developed a Python application integrating speech recognition and Google APIs to handle multilingual queries with speech input processing and response generation, collaborating across requirements, integration, debugging, and presentation.',
    highlights: [
      'Developed a Python application integrating speech recognition and Google APIs to handle multilingual queries, with logic for speech input processing and response generation.',
      'Collaborated with the team to define requirements, integrate components, debug functionality and present the working solution.',
    ],
    techStack: ['Python', 'Speech Recognition', 'Google APIs', 'Multilingual Processing', 'System Integration', 'Debugging'],
    architecture: 'Speech Input Pipeline + Google APIs Integration + Response Generation',
    results: 'Awarded 3rd Prize in Hackathon for end-to-end multilingual voice query handling.',
    githubUrl: 'https://github.com/bharath7sayani',
    featured: true,
  },
  {
    id: 'brain-tumor-xai',
    title: 'Explainable AI Agent for Brain Tumor Diagnosis',
    category: 'ai',
    badge: 'Deep Learning & XAI',
    shortDesc:
      'Deep learning pipeline for MRI-based brain tumor analysis that processes input data, generates predictions, and produces Grad-CAM visual explanations.',
    problem:
      'Deep learning models for medical imaging often act as black boxes without visual evidence supporting predictions.',
    solution:
      'Developed a deep learning pipeline for MRI-based brain tumor analysis that processes input data, generates predictions, and produces Grad-CAM visual explanations for interpretability; tested the pipeline thoroughly for reliability.',
    highlights: [
      'Developed a deep learning pipeline for MRI-based brain tumor analysis that processes input data, generates predictions and produces Grad-CAM visual explanations for interpretability.',
      'Tested the end-to-end diagnostic and explainability pipeline for reliability.',
    ],
    techStack: ['Python', 'Deep Learning', 'Grad-CAM', 'Explainable AI', 'MRI Analysis', 'Pipeline Testing'],
    architecture: 'MRI Preprocessing + Deep Learning Classifier + Grad-CAM Visual Attribution',
    results: 'Reliable, interpretable MRI brain tumor prediction pipeline with Grad-CAM heatmaps.',
    githubUrl: 'https://github.com/bharath7sayani',
    featured: true,
  },
  {
    id: 'mahasena-robot',
    title: 'MAHASENA — Autonomous Smart Waste Collection Robot',
    category: 'robotics',
    badge: 'Robotics & Hardware',
    shortDesc:
      'Autonomous smart waste collection robot combining software control logic with hardware through collaborative design, code reviews, testing, and debugging.',
    problem:
      'Autonomous waste collection requires tightly integrated hardware actuation, reliable control software, and disciplined debugging.',
    solution:
      'Contributed to design, integration, code reviews, enterprise applications, testing and debugging of an autonomous robot combining software control logic with hardware; worked with the team to analyze requirements and resolve technical issues.',
    highlights: [
      'Contributed to design, integration, code reviews, enterprise applications, testing and debugging of an autonomous robot combining software control logic with hardware.',
      'Worked collaboratively with the team to analyze requirements and resolve technical issues.',
    ],
    techStack: ['Robotics', 'Hardware-Software Integration', 'Control Logic', 'Code Reviews', 'Testing & Debugging'],
    architecture: 'Software Control Logic + Autonomous Hardware Actuation System',
    results: 'Integrated and debugged hardware-software robotic control workflow.',
    githubUrl: 'https://github.com/bharath7sayani',
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: 'Code',
    skills: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'JavaScript' },
      { name: 'SQL' },
      { name: 'C' },
      { name: 'Bash' },
    ],
  },
  {
    title: 'Core Concepts',
    icon: 'Layers',
    skills: [
      { name: 'Object-Oriented Programming (OOPS)' },
      { name: 'Data Structures & Algorithms' },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
      { name: 'React JS', tag: 'Familiar' },
      { name: 'Node JS', tag: 'Familiar' },
    ],
  },
  {
    title: 'Databases',
    icon: 'Database',
    skills: [
      { name: 'SQL' },
      { name: 'MySQL' },
      { name: 'Relational Databases' },
      { name: 'DBMS' },
    ],
  },
  {
    title: 'Cloud & Platforms',
    icon: 'Cloud',
    skills: [
      { name: 'Microsoft Azure', tag: 'Basics' },
      { name: 'AWS', tag: 'Basics' },
      { name: 'Docker' },
      { name: 'Linux' },
      { name: 'Microservices', tag: 'Concepts' },
    ],
  },
  {
    title: 'APIs & Integration',
    icon: 'Plug',
    skills: [
      { name: 'LLM API Integration' },
      { name: 'Google APIs' },
      { name: 'System Integration' },
      { name: 'Automation Scripting' },
    ],
  },
  {
    title: 'Development Tools & Testing',
    icon: 'Wrench',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'GitHub Actions' },
      { name: 'CI/CD', tag: 'Basics' },
      { name: 'Unit Testing' },
      { name: 'Software Testing' },
      { name: 'Debugging' },
      { name: 'Troubleshooting' },
      { name: 'Code Quality' },
    ],
  },
  {
    title: 'Web & AI',
    icon: 'Brain',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'GUI' },
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
      { name: 'LLMs' },
      { name: 'Prompt Engineering' },
      { name: 'Explainable AI' },
    ],
  },
  {
    title: 'Professional Skills',
    icon: 'Users',
    skills: [
      { name: 'Analytical Problem-Solving' },
      { name: 'Technical Communication' },
      { name: 'Collaboration' },
      { name: 'Adaptability' },
      { name: 'Agile / Scrum', tag: 'Basics' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Technical Intern — Automated Real-Time Monitoring and Counting System',
    company: 'National Institute of Technology Tiruchirappalli (NIT Trichy)',
    location: 'Tiruchirappalli, India',
    period: 'Apr 2025 – Dec 2025',
    description: [
      'Designed and built an automated real-time monitoring and counting system using ESP8266 and IR sensors, integrating software with hardware.',
      'Implemented and debugged automation logic to process live sensor data, improving accuracy and reliability under real-world operating conditions.',
      'Tested and troubleshot the system methodically, analyzing behavior and implementing fixes to improve uptime and reliability; iterated until the solution was dependable.',
    ],
    techStack: ['ESP8266', 'IR Sensors', 'Automation Logic', 'Hardware-Software Integration', 'Testing & Troubleshooting'],
    type: 'internship',
  },
  {
    role: 'Event Leadership — Hackathon & Ideathon Organizer',
    company: 'ACM-W SRM Student Chapter & Department of C. Tech, SRM',
    location: 'Chennai, India',
    period: '2026',
    description: [
      'Organized and coordinated the Code For Her 2026 hackathon (ACM-W SRM Student Chapter), managing event timelines and team tasks.',
      'Organized and coordinated the Map2Impact Ideathon (Department of C. Tech, SRM), overseeing execution, coordination, and team workflows.',
    ],
    techStack: ['Code For Her 2026', 'Map2Impact Ideathon', 'Timeline Management', 'Team Coordination', 'Leadership'],
    type: 'leadership',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech Computer Science and Engineering',
    institution: 'SRM Institute of Science and Technology',
    location: 'Chennai, India',
    period: '2024 – 2028',
    cgpa: '8.74 / 10',
    coursework: [
      'Object-Oriented Programming (OOPS)',
      'Data Structures & Algorithms',
      'Operating Systems',
      'Computer Networks',
      'Database Management Systems (DBMS)',
      'Machine Learning & Deep Learning',
    ],
    highlights: [
      'Maintaining CGPA of 8.74/10 in B.Tech Computer Science and Engineering.',
      'Best Paper Award at IIITM Gwalior conference & Silver Medal at SRM Research Day.',
      'Two ANTIC 2025 publications (July 2026) and Hackathon 3rd Prize winner.',
    ],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'best-paper-iiitm',
    title: 'Best Paper Award',
    event: 'IIITM Gwalior Conference',
    date: 'ANTIC 2025 / IIITM Gwalior',
    description:
      'Awarded Best Paper Award for "Adaptive MOHAN Activation for Enhanced Brain Tumor Segmentation" at the IIITM Gwalior conference.',
    awardBadge: '🏆 Best Paper Award',
    icon: 'Trophy',
  },
  {
    id: 'srm-research-day',
    title: 'Silver Medal',
    event: 'SRM Research Day',
    date: '2026',
    description:
      'Secured the Silver Medal at SRM Research Day for research contributions in explainable medical image segmentation.',
    awardBadge: '🥈 Silver Medal',
    icon: 'Medal',
  },
  {
    id: 'hackathon-3rd-prize',
    title: '3rd Prize — Hackathon',
    event: 'Voice-Assisted Multilingual Query Bot',
    date: 'Hackathon',
    description:
      'Won 3rd Prize for developing a Python application integrating speech recognition and Google APIs to handle multilingual queries.',
    awardBadge: '🥉 3rd Prize',
    icon: 'Code',
  },
  {
    id: 'event-leadership',
    title: 'Event Leadership & Coordination',
    event: 'ACM-W SRM Student Chapter & Dept. of C. Tech, SRM',
    date: '2026',
    description:
      'Organized and coordinated the Code For Her 2026 hackathon (ACM-W SRM Student Chapter) and the Map2Impact Ideathon (Department of C. Tech, SRM), managing timelines and team tasks.',
    awardBadge: '🎯 Event Leadership',
    icon: 'Award',
  },
];

export const CERTIFICATIONS: Certification[] = [];
