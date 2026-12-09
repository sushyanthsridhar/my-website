/*
 * SITE CONTENT
 * ------------------------------------------------------------------
 * Everything the site shows lives in this one file. To add a project,
 * copy an entry inside the right cluster's `projects` list. Projects
 * are sorted newest-first automatically using the `sort` field
 * (YYYY-MM). Links: add any of { doi, pdf, github, web, press } and
 * the matching icon appears on the card.
 */
window.SITE = {
  name: "Sushyanth Sridhar",
  role: "Ph.D. Candidate · Industrial & Systems Engineering",
  affiliation: "Virginia Tech · Blacksburg, Virginia",
  email: "sushyanthsridhar@gmail.com",
  linkedin: "https://www.linkedin.com/in/sushyanthsridhar",
  github: "https://github.com/sushyanthsridhar",
  cv: "", // optional: put a PDF at assets/cv.pdf and set this to "assets/cv.pdf"

  profile:
    "Ph.D. candidate in Industrial and Systems Engineering (Operations Research) at Virginia Tech, and " +
    "instructor of ISE 3004 Industrial Cost Control in Spring 2027. My research record includes one manuscript " +
    "under review, two in preparation, a published review, a patent and four conference presentations. " +
    "My work centers on cost- and budget-driven optimization, simulation and forecasting, backed by industry " +
    "experience in repair cost estimation and teaching experience in system dynamics. In the classroom I teach " +
    "accounting for decision analysis and cost control through applied, data-driven examples.",

  stats: [
    { value: "1", label: "Manuscript under review" },
    { value: "2", label: "Manuscripts in preparation" },
    { value: "30+", label: "Citations of published review" },
    { value: "1", label: "Patent" },
    { value: "4", label: "Conference presentations" }
  ],

  education: [
    {
      school: "Virginia Tech",
      place: "Blacksburg, Virginia",
      degree: "Ph.D., Industrial and Systems Engineering (Operations Research)",
      when: "Aug 2025 – Expected May 2027",
      notes: ["Advisor: Dr. Esra Büyüktahtakın Toy", "Ph.D. preliminary examination passed, March 2026"]
    },
    {
      school: "Virginia Tech",
      place: "Blacksburg, Virginia",
      degree: "Master of Engineering, Industrial and Systems Engineering (Operations Research)",
      when: "May 2025",
      notes: []
    },
    {
      school: "National Institute of Technology Warangal",
      place: "Warangal, India",
      degree: "Bachelor of Technology, Mechanical Engineering",
      when: "May 2023",
      notes: []
    }
  ],

  coursework: [
    {
      area: "Optimization & Production",
      items: "Optimization I and II, Integer Programming, Stochastic Programming, Dynamic Programming, Game Theory, Production Planning and Control, Manufacturing Systems Engineering"
    },
    {
      area: "Probability & Statistics",
      items: "Simulation I, Random Processes, Math, Probability and Statistics, Statistical Data Science, Statistical Inference"
    }
  ],

  experience: [
    {
      title: "Instructor, ISE 3004 Industrial Cost Control",
      org: "Grado Department of ISE, Virginia Tech · 3 credits",
      when: "Dec 25, 2026 – May 5, 2027",
      bullets: [
        "Instructor of record for an undergraduate course on financial, cost and activity-based accounting, cost control and the interpretation of accounting information for decision analysis.",
        "Topics: cost concepts, financial reports, budgeting, cost allocation and activity-based costing, job and process costing, standard costs, variance analysis and performance measurement.",
        "Designed a team project in which students build an activity-based costing model from a manufacturer's operating records, with every team given a different data set.",
        "Runs on my own lecture notes, slides and weekly worked practice problems, with no required textbook."
      ]
    },
    {
      title: "Graduate Teaching Assistant, ISE 4804 System Dynamics Modeling",
      org: "Grado Department of ISE, Virginia Tech (Instructor: Dr. Niyousha Hosseinichimeh)",
      when: "Spring 2024",
      bullets: [
        "Half-time GTA (10 hours per week) for a senior-level course applying system dynamics to production and distribution, maintenance, capacity planning, and defect and rework cycles.",
        "Graded five homework assignments with consistent rubrics and timely written feedback on modeling choices and interpretation.",
        "Held TA sessions and office hours on causal loop diagrams, stock-and-flow models and simulation in Vensim.",
        "Assisted with in-class exercises and simulation games, including the Beer Game supply chain exercise."
      ]
    },
    {
      title: "Mechanic and Consultant",
      org: "Volvo Cars · Kuwait",
      when: "Jan 2023",
      bullets: [
        "Prepared repair cost estimates and detailed reports on damage, methods and warranty coverage for more than 180 vehicles.",
        "Removed workflow bottlenecks to meet turnaround targets, securing $35,000 in service revenue."
      ]
    }
  ],
  teachingInterests:
    "Optimization I and II, Dynamic and Stochastic Programming, Simulation I, Statistical Data Science.",

  /* ---------------- RESEARCH CLUSTERS ---------------- */
  clusters: [
    {
      id: "ml",
      code: "03",
      title: "Machine Learning & Forecasting",
      icon: "neural",
      blurb:
        "Forecasting mosquito-borne disease risk with deep learning, constrained data synthesis and LLM-guided equation discovery, built to feed vector-control decisions.",
      projects: [
        {
          title: "Transferring Aedes albopictus Egg Seasonality from Italy to Réunion",
          sort: "2026-12",
          when: "Jan 2026 – Dec 2026",
          status: "In preparation",
          tags: ["Interpretable ML", "Transfer", "Epidemiology"],
          summary:
            "An interpretable, regime-gated, weather-only model of mosquito egg seasons, calibrated on 22 stations in Italy and Switzerland (2010–2017) and tested on 2018–2022.",
          bullets: [
            "Applied the frozen model to Réunion without refitting: rank correlation 0.67, the best of nine baselines, with peak timing within about a week.",
            "Partly recovered the seasonal pattern of Aedes aegypti in Córdoba, Argentina (0.59).",
            "Intensity ranges are designed as inputs to larviciding, spraying and source-reduction allocation models."
          ],
          metric: { value: "0.67", label: "rank correlation" },
          links: {}
        },
        {
          title: "LLM-Guided Discovery of Interpretable Dengue Models",
          sort: "2025-12",
          when: "Jan 2025 – Dec 2025",
          status: "To be submitted, INFORMS IJDS",
          tags: ["LLMs", "FunSearch", "Autoencoders"],
          summary:
            "A pipeline that discovers a single explicit transmission-rate equation for a 28-province dengue surveillance system in the Dominican Republic.",
          bullets: [
            "An autoencoder compresses 36 weekly covariates; provinces are clustered; an island-based FunSearch with a locally hosted LLM proposes terms, fit hierarchically by expectation-maximization.",
            "The LLM proposer beat a random proposer on every seed (test R² 0.443 vs. 0.353).",
            "ROC-AUC 0.835 for outbreak weeks and ~38% lower forecast error than climatology, matching gradient boosting and beating LSTM and SINDy baselines."
          ],
          metric: { value: "0.835", label: "ROC-AUC" },
          links: {}
        },
        {
          title: "Constrained Data Synthesis for Aedes aegypti Early Warning",
          sort: "2024-12",
          when: "Jan 2024 – Dec 2024",
          status: "Under review, INFORMS IJDS",
          tags: ["LSTM", "XGBoost", "SARIMAX"],
          summary:
            "A biologically constrained data synthesis framework for sparse ovitrap records from 158 traps in Córdoba, Argentina.",
          bullets: [
            "SARIMAX reconstruction of the 2014–2022 gap and Gaussian mixtures, validated with Fourier spectral checks.",
            "Two-stage LSTM–XGBoost forecaster with NASA POWER climate and LANDSAT-7 land-cover inputs: held-out R² 0.86 on 2023–2024.",
            "Augmentation lifted a standalone LSTM from 0.75 to 0.85; weekly breeding intensity classified into mild, moderate and severe phases."
          ],
          metric: { value: "0.86", label: "held-out R²" },
          links: {}
        }
      ]
    },
    {
      id: "optimization",
      code: "02",
      title: "Optimization & Heuristics",
      icon: "graph",
      blurb:
        "Mixed-integer, stochastic and metaheuristic models (ACO, GA) for siting, scheduling and budget allocation.",
      projects: [
        {
          title: "Dengue Testing-Center Location and Budget Allocation",
          sort: "2024-06",
          when: "CeZAP project · Córdoba, Argentina",
          status: "Graduate Research Assistant",
          tags: ["MIP", "Ant Colony", "Genetic Algorithm"],
          summary:
            "A mixed-integer programming and metaheuristic model to site dengue testing centers and distribute a fixed construction budget across them.",
          bullets: [
            "Combined exact MIP with Ant Colony Optimization and Genetic Algorithm heuristics.",
            "Projected a 40% reduction in dengue cases over a two-year planning horizon.",
            "Presented at the CeZAP Conference, Virginia Tech, 2024."
          ],
          metric: { value: "40%", label: "projected case reduction" },
          links: {}
        },
        {
          title: "Stochastic Optimization for Shrimp Farming Resource Management",
          sort: "2023-12",
          when: "Aug 2023 – Dec 2023",
          status: "Graduate Research Assistant",
          tags: ["Stochastic programming", "Scheduling", "Sustainability"],
          summary:
            "A non-convex capacitated inventory and production scheduling model that integrates the capital budget for eco-friendly ammonia absorption refrigerators.",
          bullets: [
            "Compared gear choices inside the scheduling model.",
            "Achieved a 30% reduction in production costs and a 50% reduction in carbon emissions."
          ],
          metric: { value: "−30%", label: "production cost" },
          links: {}
        },
        {
          title: "E-commerce Supply Chain Packaging Optimization",
          sort: "2023-05",
          when: "May 2023",
          status: "Student Project Lead, NIT Warangal",
          tags: ["Lean", "FEA", "Classification"],
          summary:
            "A joint project with the Departments of Management Studies and Mechanical Engineering applying Lean principles, design for manufacturability and FEA to packaging.",
          bullets: [
            "Classified customer reviews with logistic regression and Naive Bayes (93% accuracy).",
            "Redesigned packaging reached 90.1% positive customer sentiment."
          ],
          metric: { value: "93%", label: "classifier accuracy" },
          links: {}
        }
      ]
    },
    {
      id: "finance",
      code: "04",
      title: "Portfolio & Financial Optimization",
      icon: "chart",
      blurb:
        "Cost control, accounting for decisions, and simulation-based study of portfolio construction.",
      projects: [
        {
          title: "Teaching: ISE 3004 Industrial Cost Control",
          sort: "2027-01",
          when: "Dec 25, 2026 – May 5, 2027",
          status: "Instructor · Virginia Tech",
          tags: ["Cost accounting", "Activity-based costing", "Teaching"],
          summary:
            "An undergraduate course on financial, cost and activity-based accounting, with emphasis on using accounting information for decision analysis and cost control.",
          bullets: [
            "Covers cost behavior, financial statements, budgeting, cost allocation, job and process costing, standard costs, variance analysis and performance measurement.",
            "Team project: build an activity-based costing model for a manufacturer that currently assigns all overhead on a single rate."
          ],
          metric: { value: "ABC", label: "costing project" },
          links: {}
        },
        {
          title: "Equal- vs. Value-Weighted Portfolios: Extension of Qin and Singal (2022)",
          sort: "2026-10",
          when: "Oct 2026 – Present",
          status: "Independent research, Virginia Tech",
          tags: ["Monte Carlo", "Python", "Asset pricing"],
          summary:
            "A parallel Python Monte Carlo framework (up to 10,000 paths per setting) that reproduced all 72 cells of the paper's simulation table within 0.01 percentage points.",
          bullets: [
            "Showed the closed-form expected return is a large-portfolio approximation (2 stocks: simulated 1.142 vs. formula 1.287; 500 stocks: 1.2860 vs. 1.2866).",
            "Found equal weighting's advantage shrinks as dispersion in stock growth rates widens.",
            "Next: rebalancing rules that cut trading costs."
          ],
          metric: { value: "10k", label: "paths per setting" },
          links: {}
        }
      ]
    },
    {
      id: "mechanical",
      code: "01",
      title: "Mechanical & Thermal Systems",
      icon: "thermal",
      blurb:
        "Solar-powered thermoelectric cooling for farm produce and vaccines, and a review of renewable energy storage.",
      projects: [
        {
          title: "Sustainable Vaccine Cold Chain Transportation",
          sort: "2023-06",
          when: "Jun 2023",
          status: "Research Intern · Hyderabad, India",
          tags: ["Peltier", "Solar PV", "Cold chain"],
          summary:
            "Sized a solar-powered Peltier cooling system for vaccine transport in remote regions, balancing power requirements against component cost.",
          bullets: ["750 W solar array, 24 V system with battery backup."],
          metric: { value: "750 W", label: "solar array" },
          links: {}
        },
        {
          title: "Solar-Powered Peltier Cooling Chamber for Farm Produce",
          sort: "2022-10",
          when: "Oct 2022",
          status: "Australian Innovation Patent No. 2021105620 · Lead Inventor",
          tags: ["Patent", "Thermoelectric", "Biodegradable"],
          image: "assets/img/patent.jpg",
          summary:
            "A Government of India funded 5 L cooling chamber built from biodegradable farm-waste resin.",
          bullets: [
            "Achieved a 15 °C temperature reduction.",
            "Built at INR 8,000 lower cost than conventional alternatives."
          ],
          metric: { value: "15 °C", label: "temperature drop" },
          links: {
            web: "https://pericles.ipaustralia.gov.au/ols/auspat/applicationDetails.do?applicationNo=2021105620"
          }
        },
        {
          title: "Development and Future Scope of Renewable Energy and Energy Storage Systems",
          sort: "2022-04",
          when: "2022",
          status: "Published · Smart Cities 5(2)",
          tags: ["Review", "Energy storage", "Renewables"],
          summary:
            "A review of eight energy storage systems for renewables, from pumped hydro and compressed air to flywheels, batteries and hydrogen.",
          bullets: ["Cited in 30+ peer-reviewed articles."],
          metric: { value: "30+", label: "citations" },
          links: {
            doi: "https://doi.org/10.3390/smartcities5020035",
            pdf: "https://www.mdpi.com/2624-6511/5/2/35/pdf"
          }
        }
      ]
    }
  ],

  /* ---------------- NON-ACADEMIC ---------------- */
  writing: [
    {
      title: "Jon Oliver",
      sort: "2021-01",
      when: "January 2021",
      status: "Novel · Notion Press",
      tags: ["Fiction", "Thriller"],
      summary:
        "A psychological and historical thriller set across 1931 and 2018.",
      bullets: [],
      links: {
        press: "https://kuwaittimes.com/expat-youth-delves-into-historical-fantasy-to-write-debut-novel/"
      }
    }
  ],

  /* ---------------- PUBLICATIONS ---------------- */
  publications: {
    manuscripts: [
      {
        text:
          "<b>Sridhar, S.</b>, Büyüktahtakın Toy, E., et al. Constrained data synthesis with spectral validation for vector surveillance forecasting: application to Aedes aegypti early warning.",
        venue: "Under review, INFORMS Journal on Data Science (IJDS-2026-0274)"
      },
      {
        text:
          "<b>Sridhar, S.</b>, Büyüktahtakın Toy, E., et al. FunSearch and LLM-guided discovery of interpretable dengue models for public health decision support.",
        venue: "To be submitted, INFORMS Journal on Data Science, AI and Healthcare special issue, Nov 2026"
      },
      {
        text:
          "<b>Sridhar, S.</b>, Büyüktahtakın Toy, E., Robert, M. A., and Yin, X. Transferring the seasonal rhythm of Aedes albopictus egg abundance from Italy to Réunion with an interpretable weather-only model.",
        venue: "In preparation"
      }
    ],
    published: [
      {
        text:
          "<b>Sridhar, S.</b>, et al. (2022). Development and future scope of renewable energy and energy storage systems.",
        venue: "Smart Cities, 5(2). Cited in 30+ peer-reviewed articles.",
        links: { doi: "https://doi.org/10.3390/smartcities5020035" }
      },
      {
        text:
          "Lead Inventor. Solar-Powered Peltier Cooling Chamber for Farm Produce.",
        venue: "Australian Innovation Patent No. 2021105620, Oct 2022",
        links: {
          web: "https://pericles.ipaustralia.gov.au/ols/auspat/applicationDetails.do?applicationNo=2021105620"
        }
      }
    ],
    nonAcademic: [
      {
        text: "<b>Sridhar, S.</b> (2021). <i>Jon Oliver</i>, a psychological and historical thriller novel.",
        venue: "Notion Press, January 2021"
      }
    ]
  },

  talks: [
    { when: "2026", text: "Accepted: INFORMS Annual Meeting and INFORMS DMDA Workshop." },
    {
      when: "Oct 2025",
      text:
        "“Spatiotemporal ML Prediction of Egg Counts of the Dengue Vector Aedes aegypti in Córdoba, Argentina.” INFORMS Annual Meeting, Atlanta, GA. With E. Büyüktahtakın Toy and M. Robert."
    },
    {
      when: "Oct 2025",
      text:
        "“Hybrid Deep Learning Framework for Spatiotemporal Mosquito Forecasting via Constrained Data Augmentation.” 20th INFORMS DMDA Workshop, Atlanta, GA (workshop paper)."
    },
    {
      when: "2025",
      text:
        "Poster: “Spatio-Temporal Machine Learning Models for Predicting Aedes aegypti Breeding Trends in Urban Landscapes.” Distinguished Lecture Series (Montgomery Lecture), Virginia Tech."
    },
    {
      when: "2024",
      text:
        "“Enhancing Mosquito Control and Healthcare Expansion: An Integrated Climate-Driven Stochastic Modeling Approach.” CeZAP Conference, Virginia Tech."
    }
  ],

  awards: [
    { when: "2024", text: "First Place, ISE Graduate Student Research Poster Competition, Virginia Tech" },
    { when: "", text: "Contributed to securing the CeZAP interdisciplinary team-building pilot grant, Virginia Tech" },
    { when: "May 2025 – present", text: "Graduate research funding, Department of Mathematics, Virginia Tech" },
    { when: "In prep.", text: "Contributor, NIH grant proposal on dengue immunization advancements" },
    { when: "Spring 2026", text: "Vice President, INFORMS student recruiting, Virginia Tech" }
  ],

  skills: [
    { area: "Programming", items: ["Python", "NumPy", "pandas", "SimPy", "PySCeS", "R", "MATLAB", "Vensim"] },
    { area: "Optimization", items: ["Gurobi", "CPLEX", "Mixed-integer programming", "Stochastic programming", "Metaheuristics"] },
    { area: "Modeling", items: ["Monte Carlo simulation", "System dynamics", "Time-series forecasting", "Machine learning"] },
    { area: "Engineering & GIS", items: ["SolidWorks", "AutoCAD", "ANSYS", "COMSOL", "ArcGIS"] }
  ]
};
