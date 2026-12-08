export type ProjectSnapshot = { src: string; caption: string; width?: number; height?: number }

export type Project = {
  id: string
  title: string
  category: string
  date: string
  problem: string
  build: string
  decision: string
  stack: readonly string[]
  live?: string
  screenshots?: readonly ProjectSnapshot[]
  summary: string
  steps?: readonly string[]
}

export const profile = {
  name: 'Rajath K',
  initials: 'RK',
  role: 'Software Engineer · Full-stack · Applied AI',
  intro: 'I build web applications that help people make decisions with data. I work across React interfaces, backend APIs, and databases, and I’m especially interested in how AI agents can use those systems.',
  location: 'Bengaluru, India',
  portrait: '/rajath.jpg',
  resume: '/rajath-k-resume.pdf',
  email: 'rajathkiran2004@gmail.com',
  phone: '+916366682969',
  github: 'https://github.com/rajath0045',
  linkedin: 'https://www.linkedin.com/in/rajath-k-/',
  greetings: [{ text: 'ನಮಸ್ಕಾರ', lang: 'kn' }, { text: 'Hello', lang: 'en' }, { text: 'नमस्ते', lang: 'hi' }],
}

export const smartforge: Project = {
  id: 'smartforge', title: 'SmartForge', category: 'Manufacturing decision intelligence', date: 'Aug 2026',
  screenshots: [{ src: '/projects/smartforge.jpg', caption: 'Manufacturing control tower with schedule status and the management queue' }],
  summary: 'A manufacturing control tower for order acceptance, finite-capacity scheduling, and disruption recovery.',
  steps: ['Customer orders', 'Constrained solver', 'Production schedule'],
  problem: 'How do you schedule 96 operations across 14 machines when only certain operators can run each step?',
  build: 'I built a manufacturing control tower that plans work for 25 customer orders and 40 operators. Its 17 dashboards cover order acceptance, capacity, profitability, and disruption recovery, with financial trade-offs shown in INR.',
  decision: 'I modelled operation order, finite machine capacity, and operator skill eligibility in OR-Tools CP-SAT. I independently validated a fallback so scheduling could continue when the solver couldn’t return a plan.',
  stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'OR-Tools', 'Docker'],
  live: 'https://smartforge-ai.vercel.app/control-tower',
}

export const projects: Project[] = [
  {
    id: 'nexus-ai', title: 'NexusTrace AI', category: 'Investigation & relationship analysis', date: 'Sep 2026',
    screenshots: [{ src: '/projects/nexus-ai.jpg', caption: 'Public landing page and workspace entry' }],
    summary: 'An AI-assisted investigation workspace for reviewing evidence, exploring relationships, and drafting findings.',
    problem: 'How can investigators navigate evidence and potential relationships while keeping provenance and human review visible?',
    build: 'I built a full-stack workspace for cases, people, incidents, evidence, communications, financial activity, and versioned reports. The AI Investigator Copilot persists conversations, retrieves authorized context with pgvector, cites sources from the server, and runs bounded investigation tools. Cytoscape visualizes relationships with evidence provenance and verification states.',
    decision: 'I kept canonical records in PostgreSQL and treated Neo4j as an optional graph projection. Search and retrieval follow workspace permissions, AI-proposed relationships require human confirmation, and audit logs record key actions. I validated behavior with automated unit and component tests.',
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Neo4j', 'OpenRouter', 'pgvector', 'Cytoscape'],
    steps: ['Authorized case evidence', 'Cited copilot suggestions', 'Human verification'],
    live: 'https://nexustrace-ai.vercel.app/',
  },
  {
    id: 'propertyhub', title: 'PropertyHub Insight', category: 'Property discovery & visitor analytics', date: 'Jul 2026',
    screenshots: [{ src: '/projects/propertyhub.jpg', caption: 'Public property discovery landing page with booking actions' }],
    summary: 'A map-first property discovery and booking experience with seasonal pricing and visitor analytics.',
    problem: 'How can visitors find a property, understand the rate for their dates, and start a booking?',
    build: 'I built Leaflet discovery, dynamic property pages with galleries, seasonal and weekend pricing, and a WhatsApp booking flow.',
    decision: 'I paired consent-aware GA4 events for marker and page interactions with Microsoft Clarity session context to help trace where visitors engaged and where they stopped.',
    stack: ['Next.js', 'TypeScript', 'Leaflet', 'GA4', 'Microsoft Clarity'],
    steps: ['Select map marker', 'Open property', 'Check seasonal rate', 'Start WhatsApp booking'],
    live: 'https://property-listing-tau-eight.vercel.app/',
  },
  {
    id: 'aiops', title: 'AIOps Agent for AWS Operations', category: 'Applied AI & cloud operations', date: 'Apr 2026',
    summary: 'An AWS operations assistant for audit lookups and confirmation-gated EC2 actions.',
    problem: 'How can an operations assistant answer audit questions and keep changes deliberate?',
    build: 'I built a Bedrock agent with OpenAPI action schemas, Python Lambda handlers, and CloudFormation infrastructure.',
    decision: 'I separated read-only CloudTrail queries from EC2 start, stop, and reboot actions that require confirmation, with least-privilege IAM permissions and audit visibility.',
    stack: ['AWS Bedrock', 'Lambda', 'Python', 'CloudFormation', 'OpenAPI'],
  },
  {
    id: 'loan-platform', title: 'Integrated Loan Processing & Risk Assessment Platform', category: 'Financial workflows & reporting', date: 'Nov 2025',
    screenshots: [
      { src: '/projects/loan-platform-reports.jpg', caption: 'Reports and analytics with portfolio totals and export controls' },
      { src: '/projects/loan-platform-borrower.jpg', caption: 'New borrower form with personal and guarantor fields' },
    ],
    summary: 'A lending platform for borrower onboarding, EMI schedules, repayment tracking, and portfolio risk.',
    problem: 'How can a lender track every expected instalment and connect repayments to portfolio risk?',
    build: 'I built protected React routes, Express APIs, a repayment ledger, and reports for delinquency, collection efficiency, and risk distribution.',
    decision: 'I grouped expected-payment inserts in a PostgreSQL transaction so a failed insert rolls back the batch and leaves no partial EMI schedule.',
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'JWT'],
    steps: ['Onboard borrower', 'Generate EMI schedule', 'Record ledger repayment', 'Report collections and risk'],
  },
]

type ListEntry = { title: string; detail: string; date: string; link?: string }
export const moreProjects: Project[] = [
  {
    id: 'calendar-mcp', title: 'Google Calendar MCP Server', category: 'AI tooling & integrations', date: 'Apr 2026',
    summary: 'A TypeScript MCP server that connects compatible clients to Google Calendar.',
    problem: 'How can an MCP client work with calendar events through a consistent interface?',
    build: 'I built tools to list, retrieve, create, update, and delete Google Calendar events, with OAuth 2.0 helpers and environment-based configuration.',
    decision: 'I used stdio for the MCP transport and provided a Dockerfile and Compose configuration for repeatable local or containerized setup.',
    stack: ['TypeScript', 'Node.js', 'MCP SDK', 'Google Calendar API', 'OAuth 2.0', 'Docker'],
    steps: ['MCP client', 'OAuth-authorized server', 'Calendar events'],
  },
  {
    id: 'travel-journal', title: 'Quest-Based Travel Journal', category: 'Travel & journaling', date: 'Jun 2026',
    screenshots: [
      { src: '/projects/travel-journal.jpg', caption: 'Quest dashboard in offline mode with sample trips, priorities, and statuses' },
      { src: '/projects/travel-journal-detail.jpg', caption: 'Sample quest detail with location, journal notes, and completion action' },
    ],
    summary: 'A React travel journal with mapped quests, photo uploads, and personal milestones.',
    problem: 'How can travelers organize plans and turn completed trips into a searchable journal?',
    build: 'I built quest creation, search, sorting, and completion workflows with priority, places, dates, notes, media links, and completion photos. The journal also tracks badges and streaks.',
    decision: 'I used Supabase authentication, row-level security, and storage for personal entries. React Query invalidates stale data after updates, and a local-storage mode supports offline fallback.',
    stack: ['React', 'TypeScript', 'Supabase', 'React Query', 'Leaflet', 'Vite'],
    steps: ['Create quest', 'Record trip & photos', 'Complete and review'],
    live: 'https://let-s-go-digital-adventure-journal.vercel.app/',
  },
  {
    id: 'product-page', title: 'Product Landing Page', category: 'Frontend development', date: 'Feb 2026',
    screenshots: [
      { src: '/projects/product-page.jpg', caption: 'Footwear storefront with product hero and marketplace links' },
    ],
    summary: 'A React storefront landing page for showcasing a footwear product.',
    problem: 'How can a storefront introduction make the product and buying options clear from the first screen?',
    build: 'I built a Vite and React landing page using branded imagery, primary calls to action, and marketplace availability indicators.',
    decision: 'I split the page into reusable navigation and hero components and kept product imagery and CSS separate from the layout.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS'],
    steps: ['Product imagery', 'Product information', 'Marketplace options'],
  },
  {
    id: 'weather', title: 'Real-Time Weather Intelligence Dashboard', category: 'Data visualization', date: 'Oct 2025',
    screenshots: [
      { src: '/projects/weather.jpg', caption: 'Weather and air-quality dashboard displaying a sample Bengaluru response' },
    ],
    summary: 'A responsive dashboard for current weather and air quality powered by WeatherAPI.',
    problem: 'How can visitors look up local conditions using a city, postcode, or coordinates?',
    build: 'I built a single-page dashboard that fetches current conditions and air quality, then presents temperature, humidity, wind, AQI, and the time of the last update.',
    decision: 'I separated loading, validation, and API error states from successful results and used CSS variables to change the visual theme with weather conditions.',
    stack: ['HTML', 'CSS', 'JavaScript', 'WeatherAPI'],
    steps: ['City, postcode or coordinates', 'Weather API lookup', 'Conditions and AQI'],
  },
  {
    id: 'seat-planner', title: 'Office Seat Occupancy Planner', category: 'Hack-A-League 3.0', date: 'Feb 2025',
    summary: 'A workspace allocation workflow developed during a 24-hour national hackathon.',
    problem: 'How can an office allocate workspaces when team headcounts, requirements, and seat availability vary?',
    build: 'I developed a structured seat-planning workflow during Hack-A-League 3.0 to match employee needs with available workspaces.',
    decision: 'I made headcount, workspace requirements, and availability explicit inputs so they could guide allocation together.',
    stack: ['Requirements analysis', 'Workflow design', 'Resource allocation'],
    steps: ['Team headcount', 'Workspace needs', 'Seat allocation'],
  },
  {
    id: 'textile-erp', title: 'Textile ERP and Inventory Management System', category: 'Inventory & operations', date: 'Oct 2024',
    screenshots: [
      { src: '/projects/textile-erp-admin.jpg', caption: 'Admin dashboard with inventory, ordering, and reporting controls' },
      { src: '/projects/textile-erp-store.jpg', caption: 'Customer storefront with category filters, stock levels, and cart actions' },
      { src: '/projects/textile-erp-analytics.jpg', caption: 'Sales analytics with product volumes and revenue by date range' },
    ],
    summary: 'A role-based inventory and ordering system for textile customers, suppliers, and administrators.',
    problem: 'How can a textile operation manage orders and raw materials while giving each role the tools it needs?',
    build: 'I built role-specific dashboards, product and supplier management, a cart and ordering flow, raw-material tracking, and analytics for orders and revenue.',
    decision: 'I used MySQL-backed Express APIs and JWT-protected frontend routes. Registration and login distinguish user roles, and bcrypt protects stored passwords.',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'Material UI'],
    steps: ['Suppliers & materials', 'Product inventory', 'Orders and reporting'],
  },
]

export const allProjects = [smartforge, ...projects, ...moreProjects]

export const experience: (ListEntry & { company: string; projectId: string })[] = [
  { projectId: 'pixel-perfect', company: 'Infotech Services', title: 'Frontend Development Assignment', date: 'August 2026', detail: 'I turned a Figma landing page into a responsive HTML, CSS, and JavaScript site with accessible navigation, then deployed it on Netlify.', link: 'https://fastidious-cascaron-376046.netlify.app/' },
  { projectId: 'lead-crm', company: 'Sankar Group', title: 'Full-Stack CRM Development Assignment', date: 'May 2026', detail: 'I built a React, Express, and PostgreSQL CRM for tracking and filtering leads from Call, WhatsApp, and Field channels.' },
]

export const credentials: ListEntry[] = [
  { title: 'AI Fundamentals – LLM, Agentic AI, MCP', detail: 'Prompt engineering, RAG, AI agents, and MCP', date: 'Apr 2026', link: 'https://www.udemy.com/certificate/UC-0c621d3a-f5c4-4cf4-9942-497f5b05836e/' },
  { title: 'Networking Basics – Cisco Networking Academy', detail: 'Networking fundamentals', date: 'Feb 2026', link: 'https://www.credly.com/badges/81420c51-86e4-473d-b0d3-a9d09e14123a' },
]

export const technology = [
  ['React', '#propertyhub', 'react'],
  ['TypeScript', '#loan-platform', 'typescript'],
  ['Next.js', '#propertyhub', 'nextdotjs'],
  ['Tailwind CSS', '#propertyhub', 'tailwindcss'],
  ['Python', '#smartforge', 'python'],
  ['FastAPI', '#smartforge', 'fastapi'],
  ['Node.js', '#loan-platform', 'nodedotjs'],
  ['Express', '#loan-platform', 'express'],
  ['PostgreSQL', '#loan-platform', 'postgresql'],
  ['MySQL', '#textile-erp', 'mysql'],
  ['Supabase', '#travel-journal', 'supabase'],
  ['Docker', '#calendar-mcp', 'docker'],
  ['Leaflet', '#propertyhub', 'leaflet'],
] as const

export const skills = [
  { title: 'Interfaces', items: [['React', '#propertyhub'], ['Next.js', '#propertyhub'], ['TypeScript', '#loan-platform'], ['Leaflet', '#propertyhub']] },
  { title: 'APIs & data', items: [['FastAPI', '#smartforge'], ['Express', '#loan-platform'], ['PostgreSQL', '#loan-platform'], ['MySQL', '#textile-erp']] },
  { title: 'Applied AI & tooling', items: [['AWS Bedrock', '#aiops'], ['MCP', '#calendar-mcp'], ['Docker', '#calendar-mcp'], ['OR-Tools', '#smartforge']] },
] as const

export const education = {
  school: 'Dr. Ambedkar Institute of Technology',
  degree: 'B.E. in Computer Science and Business Systems',
  date: '2023–2027',
  cgpa: '8.53',
}

export const navigation = [['Work', '#work'], ['Experience', '#experience'], ['About', '#about'], ['Contact', '#contact']] as const
