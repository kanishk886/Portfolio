export interface CertificateRecord {
  title: string;
  issuer: string;
  /**
   * Drop the certificate file inside `public/certificates/` (PNG, JPG, WebP, or PDF)
   * and set `file` to its public path, e.g. `"/certificates/axlero-internship.pdf"`.
   */
  file: string | null;
  verifyUrl?: string;
}

export type AchievementCertificate = CertificateRecord;

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  shortOrg: string;
  role: string;
  duration: string;
  meta: string;
  project?: string;
  responsibilities: string[];
  technologies: string[];
  certificates?: CertificateRecord[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "eesl",
    index: "01",
    organization: "Energy Efficiency Services Limited (EESL)",
    shortOrg: "EESL",
    role: "Intern",
    duration: "November 2026 – Present",
    meta: "6-Month Internship · Ongoing",
    responsibilities: [
      "Strengthening data analytics fundamentals.",
      "Improving SQL skills.",
      "Exploring practical applications of AI tools.",
      "Understanding database management.",
      "Developing technical knowledge.",
    ],
    technologies: ["SQL", "DBeaver", "Database Management", "AI Tools"],
  },
  {
    id: "axlero",
    index: "02",
    organization: "Axlero Innovative Solutions",
    shortOrg: "AXLERO",
    role: "Data Analyst Intern",
    duration: "July 2026 – October 2026",
    meta: "Remote · Project: Supply Prescript",
    project: "Supply Prescript",
    responsibilities: [
      "Predictive and optimisation workflows.",
      "Python-based analytics.",
      "XGBoost and LightGBM.",
      "SciPy and PuLP.",
      "Supply-chain disruption risk analysis.",
      "FastAPI integration.",
      "Snowflake write-back architecture.",
      "Interactive dashboard workflows.",
    ],
    technologies: [
      "Python",
      "XGBoost",
      "LightGBM",
      "SciPy",
      "PuLP",
      "FastAPI",
      "Snowflake",
    ],
    certificates: [
      {
        title: "Axlero Training Certificate",
        issuer: "Axlero Innovative Solutions",
        file: "/certificates/Kanishk Chauhan-Axlero_Training.pdf",
      },
      {
        title: "Axlero Internship Completion Certificate",
        issuer: "Axlero Innovative Solutions",
        file: "/certificates/Kanishk Chauhan-Axlero_Internship_completion.pdf",
      },
    ],
  },
  {
    id: "bvcoe",
    index: "03",
    organization: "Bharati Vidyapeeth College of Engineering",
    shortOrg: "BVCOE",
    role: "Data Science Summer Trainee",
    duration: "June 2025 – July 2025",
    meta: "Summer Training Programme",
    responsibilities: [
      "Python data analysis.",
      "Power BI dashboards.",
      "DAX calculations.",
      "Machine learning algorithms.",
      "Pandas, NumPy and Scikit-learn.",
      "Exposure to CNN, RNN and LSTM.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Power BI",
      "DAX",
      "CNN / RNN / LSTM",
    ],
    certificates: [
      {
        title: "BVCOE Data Science Summer Training Certificate",
        issuer: "Bharati Vidyapeeth College of Engineering",
        file: "/certificates/Kanishk Chauhan-BVCOE_Summer_Training.pdf",
      },
    ],
  },
];

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  summary: string;
  items: { name: string; context: string }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    code: "CAT_01",
    title: "Programming",
    summary: "Core analytical scripting and relational query languages.",
    items: [
      { name: "Python", context: "Analytics, ML modeling & FastAPI services" },
      { name: "SQL", context: "Relational querying, joins & aggregations" },
    ],
  },
  {
    id: "databases",
    code: "CAT_02",
    title: "Databases",
    summary: "Relational databases and cloud analytical data warehousing.",
    items: [
      { name: "MySQL", context: "Relational schema & transactional storage" },
      { name: "PostgreSQL", context: "Analytical queries & dataset modeling" },
      { name: "Snowflake", context: "Cloud warehouse & write-back workflows" },
    ],
  },
  {
    id: "data-analytics",
    code: "CAT_03",
    title: "Data Analytics",
    summary: "Data preparation, exploratory diagnostics & BI reporting.",
    items: [
      { name: "Pandas", context: "Tabular transformation & cleaning" },
      { name: "NumPy", context: "Vectorized numerical computation" },
      { name: "Matplotlib", context: "Statistical & diagnostic plotting" },
      { name: "Seaborn", context: "Distribution & correlation visuals" },
      { name: "Microsoft Excel", context: "Spreadsheet modeling & pivoting" },
      { name: "Power BI", context: "Interactive BI dashboard design" },
      { name: "DAX", context: "Calculated measures & KPI logic" },
      { name: "Data Cleaning", context: "Null handling & normalization" },
      { name: "Exploratory Data Analysis", context: "Pattern & anomaly discovery" },
      { name: "Feature Engineering", context: "Domain variable construction" },
      { name: "Dashboard Development", context: "KPI & operational reporting" },
    ],
  },
  {
    id: "machine-learning",
    code: "CAT_04",
    title: "Machine Learning",
    summary: "Predictive modeling, gradient boosting & neural fundamentals.",
    items: [
      { name: "Scikit-learn", context: "Pipelines, classification & evaluation" },
      { name: "XGBoost", context: "Gradient-boosted risk prediction" },
      { name: "LightGBM", context: "High-efficiency tree ensembles" },
      { name: "Logistic Regression", context: "Interpretable binary classification" },
      { name: "Predictive Analytics", context: "Disruption & demand forecasting" },
      { name: "CNN", context: "Convolutional architecture exposure" },
      { name: "RNN", context: "Recurrent sequence modeling exposure" },
      { name: "LSTM", context: "Long short-term memory exposure" },
    ],
  },
  {
    id: "optimisation-backend",
    code: "CAT_05",
    title: "Optimisation & Backend",
    summary: "Mathematical constraint solvers & decision-support APIs.",
    items: [
      { name: "SciPy", context: "Scientific & numerical optimisation" },
      { name: "PuLP", context: "Linear programming & constraint solvers" },
      { name: "FastAPI", context: "High-speed Python API endpoints" },
      { name: "REST API Concepts", context: "Stateless service integration" },
      { name: "Database Connectivity", context: "Backend-to-warehouse pipelines" },
      { name: "Write-back Architecture", context: "Closed-loop operational capture" },
    ],
  },
  {
    id: "tools",
    code: "CAT_06",
    title: "Tools & Platforms",
    summary: "Development environments, version control & deployment workflows.",
    items: [
      { name: "VS Code", context: "Primary code editor" },
      { name: "Jupyter Lab", context: "Interactive notebooks & EDA" },
      { name: "DBeaver", context: "Universal SQL client & inspection" },
      { name: "Git", context: "Version control & branching" },
      { name: "Power BI", context: "BI authoring environment" },
      { name: "MS Excel", context: "Tabular inspection" },
      { name: "MS Word", context: "Technical documentation" },
      { name: "PowerPoint", context: "Executive presentations" },
      { name: "Vercel", context: "Frontend edge deployment" },
      { name: "Netlify", context: "Static & portal hosting" },
      { name: "Google Antigravity", context: "AI-assisted web engineering" },
      { name: "Replit", context: "Rapid cloud prototyping" },
    ],
  },
];

export interface AchievementItem {
  index: string;
  title: string;
  subtitle: string;
  detail: string;
  meta: string;
  certificate?: CertificateRecord;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: "01",
    title: "IIT Delhi Campus Ambassador",
    subtitle: "BECON '26",
    detail:
      "Represented the flagship entrepreneurship and technical festivals through outreach and promotional activities.",
    meta: "OUTREACH & REPRESENTATION",
    certificate: {
      title: "IIT Delhi Campus Ambassador Certificate",
      issuer: "IIT Delhi — BECON '26",
      file: "/certificates/Kanishk Chauhan_certificate.pdf",
    },
  },
  {
    index: "02",
    title: "Evo Tech 7.0",
    subtitle: "Smart Grid, Digital Twin & Load Forecasting",
    detail:
      "Presented the Smart Grid, Digital Twin and Load Forecasting conceptual project as part of a three-member team.",
    meta: "TEAM PRESENTATION · 3 MEMBERS",
    certificate: {
      title: "Evo Tech 7.0 Certificate",
      issuer: "Evo Tech 7.0",
      file: null,
    },
  },
];

export interface EducationItem {
  index: string;
  institution: string;
  degree: string;
  duration: string;
  status: string;
}

export const EDUCATION: EducationItem[] = [
  {
    index: "01",
    institution: "Bharati Vidyapeeth College of Engineering",
    degree: "B.Tech in Computer Science",
    duration: "September 2023 – June 2027",
    status: "Currently Pursuing",
  },
  {
    index: "02",
    institution: "Kendriya Vidyalaya, Sector 8, R.K. Puram",
    degree: "Class XII / 10+2 — PCM",
    duration: "April 2022 – May 2023",
    status: "Completed",
  },
];
