export const PROFILE = {
  name: 'Amey Raut',
  fullName: 'Amey Kiran Raut',
  brand: 'amey.dev',
  availability: 'Open to Data Analyst, Business Analyst & ML Roles',
  roles: [
    'Data Analyst & BI Specialist',
    'Business Analyst & Storyteller',
    'Machine Learning & Explainable AI (XAI)',
    'Final-Year B.Tech CSE Student',
  ],
  tagline:
    'Turning raw data into actionable business insights through exploratory analysis, interactive KPI dashboards, and interpretable machine learning models that support smarter decision-making.',
  location: 'Wardha, Maharashtra, India',
  email: 'ameyraut086@gmail.com',
  phone: '+91 9067456526',
  github: 'https://github.com/AmeyRaut710',
  linkedin: 'https://linkedin.com/in/amey-raut-6511b5315',
  resumeUrl: '/Amey_Resume.pdf',
  portraitUrl: '/me.jpeg?v=2',
  stats: [
    { value: '7+', label: 'Projects Built', accent: 'cyan' },
    { value: '5', label: 'IEEE Papers', accent: 'violet' },
    { value: '2', label: 'Internships', accent: 'emerald' },
    { value: 'Top 5', label: 'TECH4GOOD 2025', accent: 'amber' },
  ],
  bio: [
    "I am a final-year B.Tech Computer Science and Engineering student at Adani Institute of Higher Education and Research, Faculty of Engineering and Technology, Wardha, specializing in Data Analytics, Business Intelligence, and Explainable Artificial Intelligence.",
    'During my internship at the National Remote Sensing Centre (NRSC), ISRO, I contributed to a cloud-native Earth Observation data platform enabling on-the-fly satellite imagery rendering without downloading complete datasets. Alongside engineering, I have authored 5 IEEE research publications spanning Explainable AI, customer churn prediction, document verification, and data mining.',
  ],
  careerVision:
    'To drive measurable business impact through data analytics, clear storytelling, and interpretable machine learning—turning complex datasets into transparent, decision-ready insights.',
  personalInfo: [
    { label: 'Full Name', value: 'Amey Kiran Raut' },
    { label: 'Degree', value: 'B.Tech in Computer Science & Engineering' },
    { label: 'Duration', value: '2023 – 2027 (Final Year)' },
    { label: 'Location', value: 'Wardha, Maharashtra, India' },
    { label: 'Nationality', value: 'Indian' },
    { label: 'Languages', value: 'English, Hindi, Marathi' },
    { label: 'Focus Areas', value: 'Data Analysis, Business Analytics, ML & XAI' },
    { label: 'Strengths', value: 'Analytical Thinking, Leadership, Adaptability' },
  ],
  terminalLines: [
    { key: 'name', val: '"Amey Kiran Raut"', type: 'str' },
    { key: 'role', val: '"Data Analyst | Business Analyst | ML"', type: 'str' },
    { key: 'education', val: '"B.Tech CSE (2023 - 2027)"', type: 'str' },
    { key: 'cgpa', val: '7.59', type: 'num' },
    { key: 'internship', val: '"NRSC, ISRO (Hyderabad)"', type: 'str' },
    { key: 'publications', val: '5  # IEEE Xplore indexed', type: 'num' },
    { key: 'stack', val: '["Python", "SQL", "Power BI", "SHAP", "FastAPI"]', type: 'arr' },
    { key: 'location', val: '"Wardha, India"', type: 'str' },
    { key: 'available', val: 'True', type: 'bool' },
  ],
}

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Adani Institute of Higher Education and Research, Faculty of Engineering & Technology',
    location: 'Wardha, Maharashtra',
    period: '2023 – 2027',
    highlight: 'CGPA: 7.59 / 10',
    details:
      'Relevant Coursework: Data Structures & Algorithms, DBMS, Machine Learning, Operating Systems, Computer Networks, Data Analytics, Software Engineering.',
  },
  {
    degree: 'Higher Secondary Certificate (Class XII)',
    institution: 'Dnyanbharati Junior College',
    location: 'Deoli, Maharashtra',
    period: '2023',
    highlight: 'Score: 67%',
    details: 'Built strong analytical foundations across Mathematics, Physics, and Computer fundamentals.',
  },
  {
    degree: 'Secondary School Certificate (Class X)',
    institution: 'Gurukul Vidya Niketan',
    location: 'Deoli, Maharashtra',
    period: '2020',
    highlight: 'Score: 80%',
    details: 'Strong academic performance with active participation in institutional activities.',
  },
]

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming & Data Analytics',
    accent: 'cyan',
    icon: 'Code2',
    skills: [
      'Python',
      'SQL',
      'Pandas',
      'NumPy',
      'Data Cleaning',
      'EDA',
      'Statistical Analysis',
      'Data Transformation',
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI, ML & Explainability',
    accent: 'violet',
    icon: 'BrainCircuit',
    skills: [
      'Scikit-learn',
      'Explainable AI (XAI)',
      'SHAP',
      'LIME',
      'NLP',
      'Predictive Analytics',
      'XGBoost',
      'Agentic AI',
    ],
  },
  {
    id: 'bi-viz',
    title: 'Visualization & BI',
    accent: 'emerald',
    icon: 'BarChart3',
    skills: [
      'Power BI',
      'Microsoft Excel',
      'Dashboard Dev',
      'KPI Reporting',
      'Data Storytelling',
      'Interactive Charts',
    ],
  },
  {
    id: 'tools-geo',
    title: 'Tools, Cloud & Geospatial Data',
    accent: 'amber',
    icon: 'Cloud',
    skills: [
      'FastAPI',
      'MinIO',
      'COG',
      'STAC / pgSTAC',
      'TiTiler',
      'Xarray',
      'Zarr',
      'Git / GitHub',
      'MySQL',
      'Jupyter',
    ],
  },
]

export const EXPERIENCES = [
  {
    id: 'isro',
    role: 'Web Development and Data Rendering Intern',
    organization: 'National Remote Sensing Centre (NRSC), ISRO',
    period: 'Apr 2026 – Oct 2026',
    location: 'Hyderabad, India',
    badge: 'Cloud-Native Earth Observation',
    highlights: [
      'High-resolution Earth Observation satellite datasets created significant storage and data transfer challenges. Contributed to developing a cloud-native platform for efficient satellite image ingestion, processing, discovery, and visualization.',
      'Worked with Python, FastAPI, MinIO, Cloud Optimized GeoTIFFs (COGs), SpatioTemporal Asset Catalog (STAC), and pgSTAC to support automated geospatial data processing and efficient data management.',
      'Contributed to on-the-fly map tile generation using TiTiler and HTTP Range Requests, enabling satellite image visualization without downloading complete datasets.',
      'Worked with dynamic band arithmetic, JavaScript Evalscript Editor, Xarray, and Zarr for advanced geospatial analysis and multidimensional data processing.',
      'Contributed to an efficient and scalable Earth Observation visualization workflow that improved geospatial data accessibility, interactive satellite imagery exploration, and reduced unnecessary network data transfers.',
    ],
    techChips: [
      {
        name: 'EO Platform Architecture',
        summary:
          'Cloud-native satellite imagery ingestion, catalog indexing, and dynamic browser-based map rendering pipeline built to replace full-scene downloads with on-demand streamed tiles.',
        stack: ['Python', 'FastAPI', 'MinIO', 'COG', 'STAC / pgSTAC'],
        ipNote:
          'Developed during tenure at NRSC, ISRO. Source code and live deployment remain restricted under organizational confidentiality and authorization policies.',
      },
      {
        name: 'TiTiler & HTTP Range Requests',
        summary:
          'Dynamic server-side tiling using Cloud Optimized GeoTIFF internal overviews so only the requested bounding-box byte ranges are read from object storage.',
        stack: ['TiTiler', 'COG', 'HTTP Range Requests', 'MinIO'],
        ipNote:
          'Internal institutional workflow. Publicly summarized at the architectural level only without proprietary source code.',
      },
      {
        name: 'Evalscript & Xarray/Zarr',
        summary:
          'Dynamic spectral band arithmetic, custom JavaScript Evalscript evaluation, and chunked multidimensional array processing for interactive satellite analytics.',
        stack: ['JavaScript Evalscript', 'Xarray', 'Zarr'],
        ipNote:
          'Contributed as part of the NRSC, ISRO internship project scope; restricted from public repository disclosure.',
      },
    ],
    certificate: {
      title: 'ISRO Internship Certificate',
      subtitle: 'NRSC, ISRO • Apr – Oct 2026',
      image: '/ISRO_Certificate_preview.png',
    },
  },
  {
    id: 'royals',
    role: 'Web Development Intern',
    organization: 'Royals Webtech Pvt. Ltd.',
    period: 'Apr 2025 – Jun 2025',
    location: 'Nagpur, India',
    badge: 'Frontend Engineering',
    highlights: [
      'Developed and deployed three responsive web interfaces using HTML, CSS, and JavaScript, focusing on usability, layout consistency, and cross-device responsiveness.',
      'Converted project requirements into functional UI components and collaborated with UI/UX designers for pixel-accurate implementation.',
      'Optimized interface elements and website loading performance to deliver project milestones on schedule.',
    ],
    techChips: [],
    certificate: null,
  },
]

export const PROJECT_CATEGORIES = ['All', 'AI & XAI', 'Data & BI', 'IoT & Robotics', 'Geospatial', 'Web']

export const PROJECTS = [
  {
    id: 'multilingual-bi',
    title: 'Adaptive Context-Aware Framework for Multilingual Conversational Dashboard Generation and Modification',
    shortTitle: 'Multilingual Conversational BI Dashboard',
    category: 'Data & BI',
    year: '2026 • Final-Year Major',
    image: '/projects/Dashboard.png',
    summary:
      'An intelligent conversational business intelligence system allowing users to generate, explore, and modify interactive dashboards via natural-language text and voice commands across English, Hindi, Marathi, and Hinglish.',
    metrics: ['4 Languages', 'Text & Voice', 'Context-Aware'],
    tags: ['Conversational BI', 'Multilingual NLP', 'Context-Aware AI', 'Data Visualization'],
    architecture: [
      'Multilingual natural-language interaction supporting English, Hindi, Marathi, and Hinglish.',
      'Conversational generation of charts, KPIs, and dataset filters from user queries.',
      'Context-aware intent recognition that resolves references to existing dashboard components.',
      'In-place dashboard modification without unnecessarily creating duplicate charts.',
    ],
    problem:
      'Traditional dashboard creation and updates require manual configuration and technical expertise, making data exploration less accessible to multilingual users.',
    impact:
      'Combines multilingual conversational interaction, automated visualization, and context-aware dashboard state management to make data analysis accessible and interactive.',
    githubUrl: null,
    demoUrl: null,
    restrictedNote: null,
  },
  {
    id: 'xai-grievance',
    title: 'XAI Grievance Classification & Urgency Scoring',
    shortTitle: 'XAI Grievance Classification',
    category: 'AI & XAI',
    year: '2025 – 2026',
    image: '/projects/XAI Grievance.png',
    summary:
      'Automated categorization of user grievances using NLP and machine learning with SHAP/LIME-based explainability and hybrid urgency scoring for transparent prioritization.',
    metrics: ['SHAP + LIME', 'Urgency Scoring', '80% Faster Triage'],
    tags: ['Python', 'NLP', 'SHAP', 'LIME', 'XAI'],
    architecture: [
      'Automated text preprocessing and multi-class categorization pipeline.',
      'Hybrid urgency scoring engine to prioritize high-impact grievances.',
      'Post-hoc explainability via SHAP and LIME for transparent decision auditing.',
    ],
    problem:
      'Manual analysis and prioritization of large volumes of grievances slows response times and lacks auditability.',
    impact:
      'Improved processing speed by 80% and provided interpretable insights increasing stakeholder trust in AI triage.',
    githubUrl: 'https://github.com/ameyraut710/xai-grievance-classifier',
    demoUrl: 'https://amey710minor.vercel.app?_vercel_share=fDP6PaZCPW3CPkgRMBgwbAx2trH5WgZS',
    restrictedNote: null,
  },
  {
    id: 'digital-twin',
    title: 'Smart Digital Twin – Robotic Arm',
    shortTitle: 'Smart Digital Twin – Robotic Arm',
    category: 'IoT & Robotics',
    year: '2025',
    image: '/projects/Digital.png',
    summary:
      'Real-time data synchronization between a physical robotic arm and its 3D digital counterpart for live telemetry monitoring, simulation, and predictive analysis.',
    metrics: ['Real-Time 3D', 'IoT Sync', 'Telemetry'],
    tags: ['IoT', 'Robotics', 'Digital Twin', '3D Visualization'],
    architecture: [
      'Bi-directional telemetry synchronization linking physical hardware and digital twin.',
      'Interactive 3D dashboard view for real-time joint and operation monitoring.',
      'Predictive maintenance analytics layered over live operational data.',
    ],
    problem:
      'Monitoring physical robotic operations without a real-time digital mirror limits visibility and simulation capability.',
    impact:
      'Reduced downtime diagnostics and improved simulation accuracy for robotic workflows.',
    githubUrl: 'https://github.com/ameyraut710/smart-digital-twin-robotic-arm',
    demoUrl: 'https://smart-digital-twin-robotic-arm-git-2e477d-ameyraut710s-projects.vercel.app/#/dashboard',
    restrictedNote: null,
  },
  {
    id: 'employee-attrition',
    title: 'Explainable AI-Based Employee Attrition Prediction',
    shortTitle: 'Employee Attrition Prediction',
    category: 'AI & XAI',
    year: '2025 – 2026',
    image: '/projects/hr.png',
    summary:
      'Workforce analytics platform analyzing 1,470 IBM HR employee records with classification models and SHAP explainability to identify high-risk attrition drivers.',
    metrics: ['87% Accuracy', '1,470 Records', 'SHAP Insights'],
    tags: ['Python', 'Scikit-learn', 'Power BI', 'SHAP'],
    architecture: [
      'End-to-end HR data preprocessing, feature engineering, and classification modeling.',
      'Global and local SHAP attribution explaining individual turnover risk factors.',
      'Interactive Power BI workforce dashboard for HR retention planning.',
    ],
    problem:
      'High employee turnover creates significant planning and hiring costs when key attrition drivers remain hidden.',
    impact:
      'Achieved 87% prediction accuracy and surfaced interpretable insights to guide proactive retention strategies.',
    githubUrl: 'https://github.com/ameyraut710/Employee-Attrition-Prediction',
    demoUrl: null,
    restrictedNote: null,
  },
  {
    id: 'data-viz-system',
    title: 'Data Visualization & Analytics System',
    shortTitle: 'Data Visualization & Analytics System',
    category: 'Data & BI',
    year: '2026',
    image: '/projects/Data Visualization.png',
    summary:
      'AI-powered analytics platform automating dataset cleaning, KPI dashboard generation, conversational exploration, and explainable insight discovery.',
    metrics: ['Automated EDA', 'KPI Dashboards', 'Natural Language'],
    tags: ['Python', 'Power BI', 'AI/ML', 'NLP'],
    architecture: [
      'Automated dataset profiling, cleaning, and preprocessing workflows.',
      'Conversational query interface for natural-language data exploration.',
      'Dynamic visual KPI dashboard generation for non-technical stakeholders.',
    ],
    problem:
      'Data preparation, cleaning, and dashboard assembly demand repetitive manual effort before insights can be acted on.',
    impact:
      'Reduced data wrangling time and empowered business users to interact with datasets seamlessly.',
    githubUrl: 'https://github.com/ameyraut710/Data-Visualization-and-Analytics-System-',
    demoUrl: 'https://data-visualization-and-analytics-sy.vercel.app?_vercel_share=qsTRhGtYfOBpM2b2QirqK9ylZjy3ATVa',
    restrictedNote: null,
  },
  {
    id: 'eo-platform',
    title: 'EO Platform (ISRO Internship)',
    shortTitle: 'EO Platform',
    category: 'Geospatial',
    year: '2026 • NRSC, ISRO',
    image: '/projects/EO.png',
    summary:
      'Cloud-native Earth Observation platform focusing on GeoTIFF-to-COG conversion, STAC/pgSTAC cataloging, and TiTiler dynamic tiling for large-scale satellite imagery.',
    metrics: ['COG Streaming', 'STAC / pgSTAC', 'NRSC, ISRO'],
    tags: ['FastAPI', 'MinIO', 'COG', 'STAC', 'TiTiler', 'Xarray'],
    architecture: [
      'Automated GeoTIFF to Cloud Optimized GeoTIFF (COG) ingestion workflow.',
      'SpatioTemporal Asset Catalog (STAC) and pgSTAC metadata indexing.',
      'On-the-fly tiling via TiTiler and HTTP Range Requests eliminating full downloads.',
    ],
    problem:
      'High-resolution satellite imagery poses major storage, bandwidth, and interactive browser rendering bottlenecks.',
    impact:
      'Improved geospatial accessibility, interactive imagery exploration, and reduced unnecessary network transfers.',
    githubUrl: null,
    demoUrl: null,
    restrictedNote:
      'This project was developed during my tenure at ISRO (Indian Space Research Organisation). Due to organizational confidentiality and authorization policies, the source code and live deployment cannot be made publicly available.',
  },
  {
    id: 'recipe-website',
    title: 'Recipe Website',
    shortTitle: 'Recipe Website',
    category: 'Web',
    year: '2025',
    image: '/projects/Recipe Website.png',
    summary:
      'Responsive frontend web application deployed on Vercel for discovering, filtering, and organizing culinary recipes with fast cross-device performance.',
    metrics: ['Responsive UI', 'Search & Filter', 'Vercel'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    architecture: [
      'Responsive mobile-first grid and intuitive recipe discovery flow.',
      'Client-side search and filtering across organized recipe collections.',
      'Lightweight static deployment hosted on Vercel for fast loads.',
    ],
    problem: 'Providing a clean, clutter-free interface to quickly search and browse recipes across screen sizes.',
    impact: 'Delivered a fast, user-friendly browsing experience optimized for both desktop and mobile.',
    githubUrl: 'https://github.com/ameyraut710/Recipe_website',
    demoUrl: 'https://recipe-website-virid-eta.vercel.app?_vercel_share=lvP7acBxQb5lax4NBAjaCQjhsF0bzGUZ',
    restrictedNote: null,
  },
]

export const PUBLICATIONS = [
  {
    id: 'pub-1',
    title: 'XAI-Based Document Verification System for Government Services',
    venue: 'IEEE ICMCSI',
    year: '2026',
    status: 'Published',
    authors: 'Amey Raut et al.',
    url: 'https://ieeexplore.ieee.org/document/11412546/',
    summary:
      'Presents an automated document verification pipeline combining Machine Learning with Explainable AI to streamline government services with transparent decision reasoning.',
  },
  {
    id: 'pub-2',
    title: 'Customer Churn Prediction Using Machine Learning and Explainable Artificial Intelligence',
    venue: 'IEEE ICMCSI',
    year: '2026',
    status: 'Published',
    authors: 'Amey Raut et al.',
    url: 'https://ieeexplore.ieee.org/document/11412808/',
    summary:
      'Explores classification models for telecom churn prediction paired with SHAP explanations to extract actionable, interpretable retention insights from black-box models.',
  },
  {
    id: 'pub-3',
    title: 'Explainable AI-Based Employee Attrition Prediction and Workforce Analytics System',
    venue: 'IEEE ICCVBIC',
    year: '2026',
    status: 'Published',
    authors: 'Amey Raut et al.',
    url: 'https://ieeexplore.ieee.org/document/11689091/',
    summary:
      'Introduces an interpretable machine learning framework for predicting employee attrition and quantifying workforce retention drivers to support HR decision-making.',
  },
  {
    id: 'pub-4',
    title: 'Predicting Bank Customer Churn with Interpretable Machine Learning Using SHAP',
    venue: 'ICESC',
    year: '2025',
    status: 'Published',
    authors: 'Amey Raut et al.',
    url: 'https://ieeexplore.ieee.org/document/11212534/',
    summary:
      'Comprehensive study on banking customer churn prediction utilizing XGBoost and SHAP, balancing strong predictive accuracy with human-readable interpretability.',
  },
  {
    id: 'pub-5',
    title: 'Transforming Education with Data Mining: Opportunities, Applications, and Challenges',
    venue: 'ICICT',
    year: '2025',
    status: 'Published',
    authors: 'Amey Raut, Shital Hajare',
    url: 'https://ieeexplore.ieee.org/document/11005098/',
    summary:
      'Presented at the 8th International Conference on Inventive Computation Technologies (ICICT 2025) in Lalitpur, Nepal, exploring educational data mining applications.',
  },
]

export const ACHIEVEMENTS = [
  {
    title: 'Top 5 – TECH4GOOD Hackathon',
    subtitle: 'Google Developer Groups DMIHER',
    year: '2025',
    detail: 'Led Team ResolveX to a Top 5 finish with an AI-based social impact solution.',
  },
  {
    title: 'NRSC, ISRO Research Intern',
    subtitle: 'Hyderabad, India',
    year: '2026',
    detail: 'Selected to contribute to cloud-native Earth Observation satellite data rendering workflows.',
  },
  {
    title: '5 IEEE Research Papers',
    subtitle: 'ICMCSI • ICCVBIC • ICESC • ICICT',
    year: '2025 – 2026',
    detail: 'Authored 5 indexed conference publications across XAI, ML, analytics, and data mining.',
  },
  {
    title: 'Vice Chairperson, Lensation',
    subtitle: 'FET, DMIHER',
    year: '2024 – 2025',
    detail: 'Led institutional photography & event documentation club across campus initiatives.',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'Data Labeling Job Simulation',
    issuer: 'Forage',
    date: 'Nov 2025',
    status: 'Completed',
    category: 'Data Analytics',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte • Forage',
    date: 'Oct 2025',
    status: 'Completed',
    category: 'Business Intelligence',
  },
  {
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL',
    date: 'Sep 2025',
    status: 'Completed',
    category: 'Machine Learning',
  },
  {
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM / Coursera',
    date: 'Completed',
    status: 'Completed',
    category: 'Data & AI',
  },
  {
    title: 'Generative AI Prompt Engineering Basics',
    issuer: 'IBM / Coursera',
    date: 'Completed',
    status: 'Completed',
    category: 'AI / ML',
  },
  {
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase • Forage',
    date: 'Completed',
    status: 'Completed',
    category: 'Software Engineering',
  },
]

export const CERTIFICATE_VAULT = [
  { title: 'ISRO Internship Certificate', category: 'Internship', src: '/ISRO_Certificate_preview.png' },
  { title: 'Deloitte Data Analytics Simulation', category: 'Data Analytics', src: '/certificates/deloitte-data-analytics.png' },
  { title: 'Data Labeling Job Simulation', category: 'Data Analytics', src: '/certificates/data-labeling.png' },
  { title: 'JPMorgan Software Engineering', category: 'Software Eng', src: '/certificates/jpmorgan-swe.png' },
  { title: 'Python for Data Science, AI & Dev', category: 'Data & AI', src: '/certificates/python-ds-ai.png' },
  { title: 'Generative AI Prompt Engineering', category: 'AI / ML', src: '/certificates/genai-prompt.png' },
  { title: 'Intro to HTML, CSS & JavaScript', category: 'Web Dev', src: '/certificates/intro-html-css-js.png' },
  { title: 'Coding for Everyone', category: 'Programming', src: '/certificates/coding-for-everyone.png' },
  { title: 'Explore Engineering Simulation', category: 'Engineering', src: '/certificates/explore-engineering.png' },
  { title: 'Artificial Intelligence – Module A', category: 'AI / ML', src: '/certificates/ai-a.png' },
  { title: 'Artificial Intelligence – Module B', category: 'AI / ML', src: '/certificates/ai-b.png' },
  { title: 'Artificial Intelligence – Module C', category: 'AI / ML', src: '/certificates/ai-c.png' },
  { title: 'MOOC Certificate', category: 'Coursework', src: '/certificates/mooc.png' },
  { title: 'Intro Certificate', category: 'Coursework', src: '/certificates/intro-ml.png' },
  { title: 'MRI Certificate', category: 'Domain', src: '/certificates/mri.png' },
  { title: 'TOC – Module A', category: 'CS Core', src: '/certificates/toc-a.png' },
  { title: 'TOC – Module B', category: 'CS Core', src: '/certificates/toc-b.png' },
  { title: 'NFLQ Certificate', category: 'Extra', src: '/certificates/nflq.png' },
  { title: 'Completion Certificate', category: 'Extra', src: '/certificates/completion.png' },
  { title: 'Amey Raut Certificate', category: 'Achievement', src: '/certificates/amey-raut-cert.png' },
  { title: 'Intro to Medical Software', category: 'Interdisciplinary', src: '/certificates/medical-software.png' },
  { title: 'Introductory Human Physiology', category: 'Interdisciplinary', src: '/certificates/human-physiology.png' },
  { title: 'Medical Terminology', category: 'Interdisciplinary', src: '/certificates/medical-terminology.png' },
]

export const LEADERSHIP = [
  {
    role: 'Vice Chairperson, Lensation Club',
    org: 'Faculty of Engineering and Technology, DMIHER',
    period: '2024 – 2025',
    badge: 'Campus Leadership',
    description:
      'Led the photography club in capturing and documenting institutional events, activities, and key moments. Coordinated team members to ensure complete event coverage and timely delivery of photographs.',
    tags: ['Club Leadership', 'Team Coordination', 'Event Documentation', 'Photography'],
  },
  {
    role: 'Team Lead – Team ResolveX',
    org: 'TECH4GOOD Hackathon • Google Developer Groups DMIHER',
    period: '2025',
    badge: 'Top 5 Finalist',
    description:
      'Led Team ResolveX to the Top 5 position with an Artificial Intelligence–based social impact solution organized by Google Developer Groups DMIHER.',
    tags: ['Artificial Intelligence', 'Social Impact', 'Team Leadership', 'Hackathon'],
  },
]
