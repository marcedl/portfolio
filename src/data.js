// All site content lives here, so it can be edited without touching components.

export const profile = {
  name: 'Marcela De Leon',
  role: 'Supply Chain Analytics & AI Transformation Leader',
  intro:
    'PhD biotechnologist with 15 years in brewing supply chain — leading quality, compliance and digital transformation across breweries in Mexico and globally, and now using data and AI to unlock savings and transform how supply chain decisions are made. Currently pursuing a Master\'s in AI for Industrial & Manufacturing Processes.',
  links: [
    { label: 'GitHub', href: 'https://github.com/marcedl' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/marcedl' },
  ],
}

// Domains that the hero bubbles gather into.
export const domains = [
  { id: 'quality', label: 'Quality & food safety', short: 'Quality' },
  { id: 'ci', label: 'Lean & continuous improvement', short: 'Lean' },
  { id: 'data', label: 'Data & BI', short: 'Data & BI' },
  { id: 'ai', label: 'AI products', short: 'AI' },
]

// lane: 'ops' = quality & compliance track, 'data' = data & AI track
export const roles = [
  {
    start: 2014, end: 2016, lane: 'ops',
    title: 'Microbiology Lab & Packaging Quality Coordinator',
    org: 'Heineken Mexico',
    points: [
      'Led laboratory teams and quality control across production and packaging',
      'Improved and validated microbiological testing methods',
      'Ran quality audits on packaging processes and raw materials, resolving issues directly with suppliers',
      'Reported weekly on quality issues, trends and losses, and trained operations and lab staff',
    ],
  },
  {
    start: 2016, end: 2019, lane: 'ops',
    title: 'Corporate Food Safety & Quality Leader',
    org: 'Heineken Mexico',
    points: [
      'Represented the company in national regulatory forums on beverage standards',
      "Governed quality systems (ISO 9001, FSSC 22000) across the operating company's breweries",
      'Lead auditor for ISO 9001:2015 certification and coordinator of technical and regulatory audits',
      'Led TPM teams and partnered with logistics, procurement, finance and NPI on improvement projects',
    ],
  },
  {
    start: 2019, end: 2021, lane: 'ops',
    title: 'Corporate Quality Assurance Manager',
    org: 'Heineken Mexico',
    points: [
      'Set the national quality strategy for 7 breweries, leading a team of 12',
      'Drove the digital transformation of quality across Mexico, from real-time line monitoring to automated KPI reporting',
      'Supported quality governance in the USA across systems, packaging, suppliers and labs',
      "Owned the department's budget and served as Global Center of Excellence leader in food safety and quality systems",
    ],
  },
  {
    start: 2021, end: 2022, lane: 'ops',
    title: 'Monterrey Brewery Quality Manager',
    org: 'Heineken Mexico',
    points: [
      "Led the brewery's quality digital transformation, replacing manual tracking with real-time reporting integrated with SAP",
      'Managed a department of up to 18 people across labs, packaging quality and quality systems, and its annual budget',
      'Global Center of Excellence lead, coordinating 19 specialists across countries',
      'Supported data-driven improvement projects in logistics, finance, sales and distribution',
    ],
  },
  {
    start: 2022, end: 2024, lane: 'data',
    title: 'Global Compliance Manager',
    org: 'Heineken Global Production, Amsterdam',
    points: [
      'Redesigned the global supply chain compliance strategy with the global leads of eight functions',
      'Standardized audit validation for every operating company and brought compliance KPIs for 50+ breweries into one view',
      'Ran the global audit program with regional directors and co-led the annual supply chain risk assessment with Global Audit',
      "Defined global criteria for audit findings and trained the company's supply chain auditors",
    ],
  },
  {
    start: 2024, end: 2027, lane: 'data',
    title: 'Data Science & Analytics Business Translator',
    org: 'Heineken Mexico',
    points: [
      'Created the Analytical Products Framework that governs how AI/ML use cases are scoped and scaled across six business functions, contributing to €15M in savings',
      "Co-authored the analytics function's 3-year strategic roadmap and presents its results to senior leadership",
      'Leads cross-functional squads of data engineers and data scientists as Product Owner and Scrum Master',
      'Built the upskilling program that grows data and AI literacy across business units',
    ],
  },
]

export const skills = [
  { id: 'python', label: 'Python', group: 'code' },
  { id: 'sql', label: 'SQL', group: 'code' },
  { id: 'llm', label: 'LLMs & prompting', group: 'ai' },
  { id: 'tools', label: 'Tool calling', group: 'ai' },
  { id: 'multi', label: 'Multi-provider APIs', group: 'ai' },
  { id: 'gradio', label: 'Gradio', group: 'ai' },
  { id: 'scraping', label: 'Web scraping', group: 'code' },
  { id: 'sqlite', label: 'SQLite', group: 'code' },
  { id: 'cv', label: 'OpenCV', group: 'ai' },
  { id: 'databricks', label: 'Databricks', group: 'data' },
  { id: 'powerbi', label: 'Power BI', group: 'data' },
  { id: 'product', label: 'Product ownership', group: 'strategy' },
  { id: 'hpo', label: 'HPO strategy', group: 'strategy' },
  { id: 'automation', label: 'Automation', group: 'code' },
  { id: 'optim', label: 'Optimization', group: 'data' },
  { id: 'agents', label: 'AI agents', group: 'ai' },
  { id: 'webapps', label: 'Web apps', group: 'code' },
]

export const projects = [
  {
    id: 'airline',
    name: 'FlightAI — airline assistant',
    summary:
      'Conversational assistant that answers customer questions and looks up ticket prices through OpenAI tool calling, with a Gradio chat UI.',
    skills: ['python', 'llm', 'tools', 'gradio'],
    repo: 'https://github.com/marcedl/AI_airline_assistant',
    kind: 'AI',
  },
  {
    id: 'multiagent',
    name: 'Three-model debate',
    summary:
      'GPT, Claude and Gemini hold a conversation with assigned personalities, sharing one history across three different provider SDKs.',
    skills: ['python', 'llm', 'multi'],
    repo: 'https://github.com/marcedl/multiagent_conversation',
    kind: 'AI',
  },
  {
    id: 'brochure',
    name: 'AI brochure generator',
    summary:
      'Scrapes a company landing page and streams a marketing brochure token by token, with a choice of OpenAI, Anthropic, Gemini or a local Llama model.',
    skills: ['python', 'llm', 'multi', 'scraping', 'gradio'],
    repo: 'https://github.com/marcedl/webpage_brochure',
    kind: 'AI',
  },
  {
    id: 'tours',
    name: 'Tour tracker',
    summary:
      'Bot that watches a tour-dates site, stores new events in SQLite and emails an alert the first time each one appears.',
    skills: ['python', 'scraping', 'sqlite', 'automation'],
    repo: 'https://github.com/marcedl/app10_web_scraping',
    kind: 'Automation',
  },
  {
    id: 'framework',
    name: 'Analytical Products Framework',
    summary:
      'Method for scoping, building and scaling AI/ML use cases across marketing, sales, legal, supply chain and procurement.',
    skills: ['product', 'hpo', 'databricks', 'sql', 'python'],
    kind: 'Work',
  },
  {
    id: 'compliance',
    name: 'Global compliance monitoring',
    summary:
      'Power BI dashboards and Power Automate flows tracking audit results and compliance KPIs for 50+ breweries.',
    skills: ['powerbi', 'automation', 'sql'],
    kind: 'Work',
  },
  {
    id: 'optimizer',
    name: 'Production decision model',
    summary:
      'Optimization model that recommends the best option for a key operational decision, replacing a slow manual comparison.',
    skills: ['optim', 'python', 'webapps'],
    kind: 'Work',
  },
  {
    id: 'portal',
    name: 'Self-service data portal',
    summary:
      'Web app where business teams discover available data and analytics products on their own.',
    skills: ['webapps', 'product', 'python'],
    kind: 'Work',
  },
  {
    id: 'assistant',
    name: 'AI assistant with custom skills',
    summary:
      'Enterprise AI assistant extended with custom skills to speed up recurring analytics tasks.',
    skills: ['agents', 'llm', 'product'],
    kind: 'Work',
  },
  {
    id: 'savings',
    name: 'Savings opportunity agent',
    summary:
      'AI agent that learns from past initiatives to suggest new cost-saving opportunities. In development.',
    skills: ['agents', 'llm', 'databricks'],
    kind: 'Work',
  },
]

export const learningLog = [
  { name: 'Webcam motion detector', note: 'OpenCV frame differencing', repo: 'https://github.com/marcedl/app_web_monitoring' },
  { name: 'Weather forecast app', note: 'Streamlit + OpenWeatherMap API', repo: 'https://github.com/marcedl/app07_weather_app' },
  { name: 'Hotel booking system', note: 'Object-oriented Python', repo: 'https://github.com/marcedl/app11_hotel_booking' },
  { name: 'Flask job form', note: 'Flask + SQLAlchemy', repo: 'https://github.com/marcedl/app16_flask_form' },
  { name: 'PDF invoice generator', note: 'pandas + fpdf from Excel files', repo: 'https://github.com/marcedl/app04_pdf_invoices_generator' },
  { name: 'Daily news by email', note: 'REST API + SMTP', repo: 'https://github.com/marcedl/app05_news_api_email' },
  { name: 'Emotion detector', note: 'IBM Watson NLP, IBM course final project', repo: 'https://github.com/marcedl/Final_project_Emotion_Detector_AI' },
  { name: 'Funny website summarizer', note: 'First OpenAI API project', repo: 'https://github.com/marcedl/Basico_LLM_OPENAI' },
]

export const education = [
  { year: 'In progress', title: "Master's in AI for Industrial & Manufacturing Processes", org: 'UNIR (Universidad Internacional de La Rioja)',
    topics: ['Generative AI', 'Autonomous AI agents', 'MLOps & digital twins', 'NLP', 'Computer vision', 'Data engineering'] },
  { year: '2012–2016', title: 'PhD in Biotechnology', org: 'Universidad Autónoma de Nuevo León' },
  { year: '2005–2009', title: 'B.S. Chemist Pharmaceutical Biologist', org: 'Universidad Autónoma de Nuevo León' },
  { year: '2024–2025', title: 'AI Developer & Data Science Professional Certificates', org: 'IBM' },
  { year: '2025', title: 'Scrum Master & Product Owner', org: 'Certification' },
  { year: '2017', title: 'ISO 9001:2015 Lead Auditor', org: 'SGS · IRCA' },
]

export const languages = ['Spanish (native)', 'English (C1/C2)', 'French (basic)']
