export type ProjectType =
  | "Internship Work"
  | "Personal Project"
  | "Conceptual Team Project"
  | "Independent Web Replica";

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  projectType: ProjectType;
  featured?: boolean;
  technologies: string[];
  summary: string;
  description: string;
  highlights: string[];
  contribution: string;
  liveDemoUrl?: string;
  disclaimer?: string;
  visualVariant: "prescript" | "shopping" | "smartgrid" | "eesl";
  architectureNotes: {
    label: string;
    detail: string;
  }[];
}

/**
 * Confirmed projects only.
 * Note: "Spam Email Prediction" is intentionally excluded pending owner confirmation.
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "supply-prescript",
    number: "01",
    title: "Supply Prescript",
    shortTitle: "SUPPLY PRESCRIPT",
    category: "Predictive Analytics / Prescriptive Analytics / Supply Chain Analytics",
    projectType: "Internship Work",
    featured: true,
    technologies: [
      "Python",
      "XGBoost",
      "LightGBM",
      "SciPy",
      "PuLP",
      "FastAPI",
      "Snowflake",
    ],
    summary:
      "Closed-loop prescriptive analytics platform combining disruption risk prediction with constrained optimisation for supply-chain decision support.",
    description:
      "Supply Prescript is a closed-loop prescriptive analytics platform developed for supply-chain decision support. It combines predictive modelling and optimisation workflows to identify potential disruption risks and recommend suitable actions while considering business constraints.",
    highlights: [
      "Predictive risk identification",
      "Optimisation workflows",
      "Business-constraint-based decision support",
      "FastAPI integration",
      "Snowflake-based write-back architecture",
      "Operational decision capture",
      "Outcome-based feedback",
      "Interactive dashboard workflows",
    ],
    contribution:
      "Contributed to predictive and optimisation workflows, backend architecture, and interactive dashboard functionality during the Data Analyst Internship at Axlero Innovative Solutions.",
    visualVariant: "prescript",
    architectureNotes: [
      {
        label: "01 / RISK ENGINE",
        detail: "Gradient-boosted risk scoring pipelines built with XGBoost and LightGBM.",
      },
      {
        label: "02 / SOLVER LAYER",
        detail: "Constrained prescriptive allocation modeled via SciPy and PuLP.",
      },
      {
        label: "03 / WRITE-BACK LOOP",
        detail: "FastAPI endpoints persisting operational decisions and outcomes to Snowflake.",
      },
    ],
  },
  {
    slug: "customer-shopping-analysis",
    number: "02",
    title: "Customer Shopping Behavior Analysis",
    shortTitle: "CUSTOMER ANALYTICS",
    category: "Data Analytics / Business Intelligence",
    projectType: "Personal Project",
    technologies: ["Python", "Pandas", "PostgreSQL", "SQL", "Power BI"],
    summary:
      "End-to-end behavioural and revenue analysis across 3,900+ customer records uniting Python preprocessing, PostgreSQL querying, and Power BI reporting.",
    description:
      "Analysed more than 3,900 customer records to understand customer shopping behaviour, revenue distribution, and product-level purchasing insights across segments.",
    highlights: [
      "Data cleaning & feature engineering in Python (Pandas)",
      "Structured relational querying in PostgreSQL & SQL",
      "Revenue & product performance analysis",
      "Power BI dashboard with KPI cards & sales insights",
      "Customer segmentation & purchasing behaviour breakdown",
    ],
    contribution:
      "Owned the full analytics workflow from raw record cleaning and SQL query design to interactive Power BI dashboard structuring.",
    visualVariant: "shopping",
    architectureNotes: [
      {
        label: "01 / INGESTION & CLEANING",
        detail: "3,900+ customer records normalized and feature-engineered in Pandas.",
      },
      {
        label: "02 / RELATIONAL LAYER",
        detail: "PostgreSQL aggregations isolating cohort, category, and revenue drivers.",
      },
      {
        label: "03 / BI LAYER",
        detail: "Power BI views featuring KPI cards, sales, customer, and product analytics.",
      },
    ],
  },
  {
    slug: "smart-grid",
    number: "03",
    title: "Smart Grid, Digital Twin & Load Forecasting",
    shortTitle: "SMART GRID TWIN",
    category: "Machine Learning / Energy Technology",
    projectType: "Conceptual Team Project",
    technologies: [
      "Machine Learning",
      "Smart Grid",
      "Digital Twin",
      "Load Forecasting",
      "Fault Detection",
    ],
    summary:
      "Conceptual framework exploring digital-twin grid topology, short-term load forecasting, and ML-assisted fault detection for intelligent power management.",
    description:
      "A conceptual framework exploring smart-grid, digital-twin and load-forecasting technologies to understand energy consumption patterns and machine-learning-based power management. Presented as part of a three-member team at Evo Tech 7.0.",
    highlights: [
      "Digital-twin grid topology & node modelling concept",
      "Load-forecasting approach for demand curve awareness",
      "ML-based fault detection conceptual workflow",
      "Presented at Evo Tech 7.0 in a three-member team",
    ],
    contribution:
      "Collaborated within a three-member team to structure and present the machine-learning and load-forecasting conceptual architecture at Evo Tech 7.0.",
    visualVariant: "smartgrid",
    disclaimer:
      "Conceptual framework presented at Evo Tech 7.0; schematic diagrams illustrate proposed architecture rather than a deployed utility system.",
    architectureNotes: [
      {
        label: "01 / GRID TOPOLOGY",
        detail: "Conceptual sensor-to-twin synchronization across distribution nodes.",
      },
      {
        label: "02 / LOAD FORECASTING",
        detail: "Time-series consumption pattern modelling for demand estimation.",
      },
      {
        label: "03 / FAULT SIGNALS",
        detail: "Anomaly-driven fault isolation concepts for grid resilience.",
      },
    ],
  },
  {
    slug: "eesl-replica",
    number: "04",
    title: "EESL Website Replica",
    shortTitle: "EESL PORTAL REPLICA",
    category: "Web Development / Backend Development",
    projectType: "Independent Web Replica",
    technologies: ["Google Antigravity", "FastAPI"],
    summary:
      "Independently developed web portal replica inspired by Energy Efficiency Services Limited, pairing a structured energy information UI with FastAPI backend connectivity.",
    description:
      "An independently developed replica inspired by the Energy Efficiency Services Limited website, focused on frontend architecture, FastAPI backend routes, and database connectivity for energy-related information interfaces.",
    highlights: [
      "Frontend interface development",
      "FastAPI backend integration",
      "Database connectivity architecture",
      "Energy-related information interface structure",
    ],
    contribution:
      "Independently built the frontend layout, FastAPI backend endpoints, and database connection workflow.",
    liveDemoUrl: "https://eesl-india-portal.netlify.app/",
    disclaimer:
      "Notice: This is an independently developed replica and is NOT the official EESL website. All figures currently displayed on the demo portal are dummy placeholder data and do not represent live official EESL information.",
    visualVariant: "eesl",
    architectureNotes: [
      {
        label: "01 / FRONTEND INTERFACE",
        detail: "Structured multi-section energy portal UI built with Google Antigravity.",
      },
      {
        label: "02 / FASTAPI BACKEND",
        detail: "RESTful API routing and database connectivity layer.",
      },
      {
        label: "03 / DATA DISCLAIMER",
        detail: "Demonstrates architecture using dummy data only; unaffiliated with official EESL systems.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
