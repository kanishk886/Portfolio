export interface PortraitConfig {
  /**
   * Drop Kanishk's background-removed portrait at `public/assets/kanishk-portrait.png`
   * and set `src` to "/assets/kanishk-portrait.png" to replace the neutral editorial slot.
   */
  src: string | null;
  alt: string;
  slotCode: string;
  statusLabel: string;
}

export const PORTRAIT_CONFIG: PortraitConfig = {
  src: "/Kanishk_i.png",
  alt: "Kanishk Chauhan — Aspiring Data Analyst and Data Science Enthusiast",
  slotCode: "SUBJECT // KC_001",
  statusLabel: "KANISHK CHAUHAN · VERIFIED PORTRAIT",
};

export const PROFILE = {
  id: "KC_001",
  name: "Kanishk Chauhan",
  firstName: "KANISHK",
  lastName: "CHAUHAN",
  roleLines: ["ASPIRING DATA ANALYST", "DATA SCIENCE ENTHUSIAST"],
  tagline: "Turning Data Into Meaning.",
  intro:
    "I'm a Computer Science undergraduate interested in Data Analytics, Machine Learning and building data-driven solutions.",
  status: {
    current:
      "Currently interning at Energy Efficiency Services Limited (EESL)",
    previous: "Previous experience at Axlero Innovative Solutions",
  },
  coreAreas: [
    "Data Analytics",
    "Data Science",
    "Machine Learning",
    "Predictive Analytics",
    "Business Intelligence",
    "Python",
    "SQL",
    "Power BI",
  ],
  aboutParagraphs: [
    "I'm Kanishk Chauhan, a Computer Science undergraduate at Bharati Vidyapeeth College of Engineering, graduating in 2027. My interests lie in Data Analytics, Data Science, Machine Learning and Artificial Intelligence.",
    "I have gained practical exposure through internships at Axlero Innovative Solutions and Energy Efficiency Services Limited (EESL), along with a Data Science Summer Trainee programme at my college.",
    "During my internship at Axlero, I worked on Supply Prescript, a prescriptive analytics platform for supply-chain decision support, involving predictive modelling, optimisation workflows, FastAPI and Snowflake.",
    "I have also worked on projects involving customer shopping behaviour analysis, smart-grid concepts and an EESL-inspired website. I continuously work on improving my technical skills and developing practical solutions through hands-on learning.",
  ],
};
