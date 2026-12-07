export type ProjectDomain = 'All' | 'ML & Vision' | 'Backend & APIs' | 'Full-Stack AI';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  domain: Exclude<ProjectDomain, 'All'>;
  featured?: boolean;
  badge?: string;
  signature: string;
  summary: string;
  highlights: string[];
  pipeline: { step: string; detail: string }[];
  stack: string[];
  link: string;
  linkLabel: string;
}

export interface ExperienceItem {
  period: string;
  duration: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  details: string;
  link: string;
}

export interface AchievementItem {
  title: string;
  context: string;
  metric: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  score: string;
  years: string;
  location: string;
}

export const PROFILE = {
  name: 'Nandita Panchal',
  roleHeadline: 'Software Engineer · Data Science & AI',
  tagline: 'turns raw data into shipped systems.',
  bio: 'Software Engineer (Graduate Engineer Trainee) at Wipro and B.Tech Computer Science graduate building production FastAPI & NestJS backends, machine learning models, and automated document-intelligence pipelines.',
  aboutParagraphs: [
    "I'm a Software Engineer at Wipro and an aspiring Data Scientist & AI Engineer with a strong foundation in machine learning, data analytics, and backend architecture. I enjoy working across the full lifecycle of a data product: cleaning and exploring data, optimizing relational databases, building ML models, and shipping resilient REST APIs.",
    "My recent work spans 10+ production FastAPI endpoints, SQL query optimization, NestJS/TypeScript services with JWT refresh-token rotation, OCR-based document redaction, and deep learning classifiers. I graduated with a B.Tech in Computer Science & Engineering from Shobhit University, Gangoh in 2026 with an 8.7 CGPA.",
  ],
  location: 'Noida, Uttar Pradesh, India',
  email: 'nanditapanchalg@gmail.com',
  phone: '+91 93682 04833',
  github: 'https://github.com/nanditapanchal',
  linkedin: 'https://www.linkedin.com/in/nandita-panchal-916a9a2b9/',
  liveUrl: 'https://portfolio-three-brown-63.vercel.app',
  availability: 'Software Engineer at Wipro · Open to AI/ML, Data Science & Backend opportunities',
  stats: [
    { value: '10+', label: 'Production REST APIs Built', note: '40% less manual effort · 30% lower latency' },
    { value: '5', label: 'AI & Full-Stack Projects', note: 'Deployed on Vercel, Render & Railway' },
    { value: '200+', label: 'DSA Problems Solved', note: 'Java & Python' },
    { value: '8.7', label: 'B.Tech CSE CGPA', note: 'Out of 10.0 · Class of 2026' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'Aug 2026 — Present',
    duration: 'Current',
    role: 'Software Engineer – Graduate Engineer Trainee',
    company: 'Wipro',
    location: 'Noida, Uttar Pradesh',
    summary:
      'Building production Python/FastAPI microservices, optimizing SQL queries, and collaborating in Agile sprints to improve internal data workflows and API reliability.',
    highlights: [
      'Built 10+ RESTful APIs using Python and FastAPI to automate internal data processing, reducing manual effort by 40%.',
      'Optimized SQL database queries with proper indexing and joins to fetch, update, and validate structured records, reducing API response latency by 30% across internal tools.',
      'Collaborate with technical teams throughout application testing, defect resolution, and software quality improvement.',
      'Updated API documentation in Swagger UI and collaborated with senior developers in Agile sprints to debug issues, add error handling, and deploy updates.',
    ],
    stack: ['Python', 'FastAPI', 'SQL', 'Swagger UI', 'RESTful APIs', 'Agile'],
  },
  {
    period: 'Jan 2026 — Jun 2026',
    duration: '6 mos',
    role: 'Software Engineering Intern',
    company: 'Metasys',
    location: 'Remote',
    summary:
      'Developed scalable backend REST APIs, role-based access control, and JWT refresh-token rotation flows for core product workflows.',
    highlights: [
      'Developed and maintained scalable backend REST APIs using Nest.JS, TypeScript, PostgreSQL, and Prisma ORM to support core product features and client workflows.',
      'Implemented secure user authentication and role-based access control using JWT tokens and refresh-token rotation strategies to protect sensitive endpoints.',
      'Collaborated with frontend and product teams to integrate API endpoints, add input validation and error handling, and test endpoints using Postman and Swagger UI.',
    ],
    stack: ['Nest.JS', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'JWT Auth', 'Postman', 'Swagger UI'],
  },
  {
    period: 'Jul 2025 — Sep 2025',
    duration: '3 mos',
    role: 'Software Engineering Intern',
    company: 'Cloud Infotech Pvt. Ltd.',
    location: 'On-site / Hybrid',
    summary:
      'Built and integrated RESTful services in Python and FastAPI while improving latency and deployment workflows.',
    highlights: [
      'Developed and integrated REST APIs for web applications using Python and FastAPI.',
      'Improved application functionality through backend enhancements and code optimization.',
      'Participated in cross-functional debugging, performance optimization, and deployment activities.',
    ],
    stack: ['Python', 'FastAPI', 'REST APIs', 'Debugging', 'Deployment'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pii-detection',
    code: 'SYS-01',
    title: 'AI-Based PII Detection & Masking System',
    subtitle: 'Document Intelligence & Automated Privacy Compliance',
    domain: 'Full-Stack AI',
    featured: true,
    badge: 'SIH 2024 Selected',
    signature: 'pii_detection_system(ocr=Tesseract, api=FastAPI, rules=Regex)',
    summary:
      'Automated document-redaction service built with FastAPI and Tesseract OCR to detect and mask sensitive PII across multi-page PDFs and images while preserving original document layout.',
    highlights: [
      'Built an automated document-redaction service using FastAPI and Tesseract OCR to extract text and detect sensitive PII (Aadhaar, PAN, email, phone, address) across unstructured PDFs and images.',
      'Engineered custom Regex pattern-matching rules combined with coordinate-based masking to redact confidential fields while preserving original document layout and formatting.',
      'Exposed REST API endpoints with structured file validation to automate privacy compliance workflows for multi-page documents.',
    ],
    pipeline: [
      { step: 'Validate', detail: 'REST API structured file validation' },
      { step: 'OCR Parse', detail: 'Tesseract text + coordinate boxes' },
      { step: 'PII Match', detail: 'Custom Regex (Aadhaar, PAN, contact)' },
      { step: 'Masking', detail: 'Coordinate-based layout preservation' },
    ],
    stack: ['Python', 'FastAPI', 'Tesseract OCR', 'Regex'],
    link: 'https://pii-detector-and-redactor-app.vercel.app/',
    linkLabel: 'Live App',
  },
  {
    id: 'image-classifier',
    code: 'SYS-02',
    title: 'AI Image Classification API',
    subtitle: 'Deep Learning Vision Microservice on CIFAR-10',
    domain: 'ML & Vision',
    featured: true,
    badge: 'Containerized CNN',
    signature: 'image_classifier_api(model=CNN, data=CIFAR10)',
    summary:
      'Convolutional neural network image classifier served through an interactive Swagger-documented FastAPI endpoint and packaged in Docker.',
    highlights: [
      'Trained a deep learning image classifier on CIFAR-10 using PyTorch and PyTorch Lightning.',
      'Built real-time REST prediction endpoints with FastAPI, documented cleanly via Swagger UI.',
      'Containerized with Docker for reproducible inference across 10 object categories.',
    ],
    pipeline: [
      { step: 'Image Input', detail: 'RGB upload & tensor normalization' },
      { step: 'CNN Model', detail: 'PyTorch Lightning feature extraction' },
      { step: 'Inference API', detail: 'FastAPI + Swagger UI docs' },
      { step: 'Runtime', detail: 'Portable Docker container' },
    ],
    stack: ['PyTorch', 'PyTorch Lightning', 'FastAPI', 'Docker'],
    link: 'https://github.com/nanditapanchal/AI-Image-Classification',
    linkLabel: 'Source Repo',
  },
  {
    id: 'job-recommendation',
    code: 'SYS-03',
    title: 'AI-Powered Job Recommendation Platform',
    subtitle: 'Candidate-to-Role Matching Engine',
    domain: 'Full-Stack AI',
    badge: '100+ Concurrent Load',
    signature: 'job_match_platform(db=MongoDB, ui=React)',
    summary:
      'End-to-end hiring platform pairing candidates and recruiters using intelligent profile-to-listing matching.',
    highlights: [
      'Full-stack platform connecting job candidates and recruiters through intelligent matching.',
      'REST APIs built with FastAPI; candidate profiles and job postings managed in MongoDB.',
      'Load-tested with 100+ concurrent simultaneous interactions for responsive API throughput.',
    ],
    pipeline: [
      { step: 'React UI', detail: 'Candidate & recruiter workflows' },
      { step: 'FastAPI', detail: 'Matching & profile REST endpoints' },
      { step: 'MongoDB', detail: 'Flexible schema for jobs & skills' },
      { step: 'Load Tested', detail: '100+ concurrent requests' },
    ],
    stack: ['Python', 'FastAPI', 'MongoDB', 'React'],
    link: 'https://ai-powered-job-recommendation-appli-five.vercel.app/',
    linkLabel: 'Live App',
  },
  {
    id: 'nyc-airbnb',
    code: 'SYS-04',
    title: 'NYC Airbnb Room Type Predictor',
    subtitle: 'Multi-Class Listing Classification Service',
    domain: 'Backend & APIs',
    signature: 'nyc_airbnb_predictor(ml=Scikit-learn, api=FastAPI)',
    summary:
      'Classifies NYC Airbnb listings into Entire home/apt, Private room, or Shared room from pricing, location, and host telemetry.',
    highlights: [
      'Predicts Airbnb room categories using location, price, minimum nights, availability, reviews, and host attributes.',
      'Built and deployed a Scikit-learn classification pipeline behind a FastAPI backend for real-time inference.',
    ],
    pipeline: [
      { step: 'Features', detail: 'Geo, pricing & availability signals' },
      { step: 'Preprocess', detail: 'Pandas cleaning & encoding' },
      { step: 'Classifier', detail: 'Scikit-learn multi-class model' },
      { step: 'FastAPI', detail: 'Deployed on Render' },
    ],
    stack: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI'],
    link: 'https://nyc-airbnb-room-type-predictor-1-wmji.onrender.com/',
    linkLabel: 'Live API',
  },
  {
    id: 'diamond-price',
    code: 'SYS-05',
    title: 'Diamond Price Predictor',
    subtitle: 'Real-Time Regression Valuation App',
    domain: 'ML & Vision',
    signature: 'diamond_price_predictor(model=Regression, data=Diamonds)',
    summary:
      'Regression model estimating diamond valuations from physical cut, carat, clarity, and color features.',
    highlights: [
      'Built a machine learning regression pipeline to predict diamond prices from domain features.',
      'Developed a Flask web application delivering real-time valuation estimates.',
      'Implemented preprocessing, model serialization, and Docker containerization deployed on Railway.',
    ],
    pipeline: [
      { step: 'Attributes', detail: 'Carat, cut, color & clarity' },
      { step: 'Pipeline', detail: 'Feature scaling & regression' },
      { step: 'Flask UI', detail: 'Real-time prediction form' },
      { step: 'Docker', detail: 'Production deploy on Railway' },
    ],
    stack: ['Python', 'Scikit-learn', 'Flask', 'Docker'],
    link: 'https://diamondpricepredictor-production.up.railway.app/predict',
    linkLabel: 'Live App',
  },
];

export const SKILL_PILLARS = [
  {
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages for ML workflows, backend services, and querying.',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java'],
  },
  {
    index: '02',
    title: 'Backend & API Development',
    description: 'Scalable REST architectures, authentication, and interactive API docs.',
    items: [
      'FastAPI',
      'NestJS',
      'Flask',
      'Node.js',
      'RESTful APIs',
      'JWT Authentication',
      'Swagger UI',
    ],
  },
  {
    index: '03',
    title: 'Machine Learning & AI',
    description: 'Supervised modeling, deep learning, evaluation, and OCR pipelines.',
    items: [
      'Supervised Learning',
      'Classification',
      'Regression',
      'Deep Learning',
      'Model Evaluation',
      'Model Deployment',
      'Tesseract OCR',
    ],
  },
  {
    index: '04',
    title: 'Data Science & Analytics',
    description: 'Exploratory analysis, feature pipelines, and statistical insights.',
    items: [
      'Pandas',
      'NumPy',
      'Scikit-Learn',
      'Exploratory Data Analysis (EDA)',
      'Feature Engineering',
      'Data Cleaning',
      'Statistical Analysis',
    ],
  },
  {
    index: '05',
    title: 'Database Technologies',
    description: 'Relational & NoSQL modeling, ORM schemas, and latency tuning.',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM', 'Query Optimization'],
  },
  {
    index: '06',
    title: 'Tools, Deployment & BI',
    description: 'Containerization, API testing, version control, and reporting.',
    items: ['Git', 'Docker', 'Postman', 'Power BI', 'Jupyter Notebook', 'Linux'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Gen AI Academy — Generative AI, Vertex AI, Gemini APIs',
    issuer: 'Google Cloud',
    date: 'Aug 2025',
    details: '5 specialized courses covering Generative AI, Vertex AI, and Gemini API workflows',
    link: 'https://drive.google.com/file/d/1DYKmhU5Q4UPecu1Yz7_4oVCG0WsgKtJ1/view',
  },
  {
    title: 'Java Backend Development',
    issuer: 'GeeksforGeeks',
    date: 'Apr – Jul 2025',
    details: 'Backend architecture, data structures, and server-side Java development',
    link: 'https://media.geeksforgeeks.org/certificates/1753356343/5a8865bb6746e08cf6e6afca2535109b.pdf',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia · Forage',
    date: '2025',
    details: 'Data cleaning, analytical visualization, and actionable business insights',
    link: 'https://drive.google.com/file/d/1BzkgZ1Xf6_njBxfMbtV4KTbkmkRTQNGX/view',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    metric: 'SIH 2024',
    title: 'Selected for Smart India Hackathon (SIH) 2024',
    context: 'For the AI-powered PII Detection & Masking System tackling automated document privacy.',
  },
  {
    metric: '200+ DSA',
    title: 'Solved 200+ Data Structures & Algorithms problems',
    context: 'Practiced across competitive coding platforms in Java and Python.',
  },
  {
    metric: 'Wipro + 2 Internships',
    title: 'Software Engineer at Wipro & two prior engineering internships',
    context: 'Delivered production Python/FastAPI APIs, SQL optimizations, and NestJS/PostgreSQL systems.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: 'Shobhit University, Gangoh',
    degree: 'Bachelor of Technology — Computer Science & Engineering',
    score: 'CGPA 8.7 / 10',
    years: '2022 – 2026',
    location: 'Gangoh, UP',
  },
  {
    school: 'Geetagyan Sanskar Academy, Gangoh',
    degree: 'Higher Secondary School — Class XII',
    score: '71%',
    years: '2020 – 2022',
    location: 'Gangoh, UP',
  },
  {
    school: 'Nishan Public School, Karnal',
    degree: 'Secondary School — Class X',
    score: '76%',
    years: '2018 – 2020',
    location: 'Karnal, HR',
  },
];

export const COURSEWORK = [
  'Machine Learning',
  'Deep Learning',
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Statistics for Data Science',
  'Data Analytics',
  'Computer Vision',
  'Artificial Intelligence',
];
