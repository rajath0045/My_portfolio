import { allProjects, type Project, type ProjectSnapshot } from './portfolio'

export type ProjectFeature = { title: string; detail: string; images: ProjectSnapshot[] }
const shot = (file: string, caption: string, width = 1440, height = 900): ProjectSnapshot => ({ src: `/projects/${file}.jpg`, caption, width, height })
const feature = (title: string, detail: string, ...images: ProjectSnapshot[]): ProjectFeature => ({ title, detail, images })

const assignments: Project[] = [
  {
    id: 'lead-crm', title: 'Lead CRM', category: 'Full-stack development assignment · Sankar Group', date: 'May 2026',
    summary: 'A mini CRM for tracking leads from Call, WhatsApp and Field channels.',
    problem: 'Small teams need a central list of prospects with a clear status and acquisition source.',
    build: 'I built a React dashboard and an Express API backed by PostgreSQL, covering lead creation, listing, deletion, search, filtering and status transitions.',
    decision: 'The API validates status and source, and binds filter values as PostgreSQL query parameters. The client debounces search and refreshes counts after a successful change.',
    stack: ['React', 'Vite', 'Axios', 'Express', 'PostgreSQL'],
    steps: ['Capture a lead', 'Filter the directory', 'Update status', 'Refresh pipeline totals'],
  },
  {
    id: 'pixel-perfect', title: 'Figma to Responsive Frontend', category: 'Frontend development assignment · Infotech Services', date: 'Aug 2026',
    summary: 'A responsive landing page implemented from a supplied Figma design.',
    problem: 'Translate the design into a usable page across desktop and handheld viewports.',
    build: 'I implemented the navigation, hero and supporting service sections with native HTML and CSS.',
    decision: 'The layout changes by viewport, and the mobile navigation exposes its open state with ARIA attributes.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    live: 'https://fastidious-cascaron-376046.netlify.app/',
    steps: ['Read the Figma layout', 'Build the desktop page', 'Adapt the mobile layout', 'Deploy on Netlify'],
  },
]

export const caseStudyProjects = [...allProjects, ...assignments]

export const caseStudyFeatures: Record<string, readonly ProjectFeature[]> = {
  smartforge: [
    feature('Control tower and executive dashboard', 'The control tower surfaces operating context and the decisions requiring attention. The executive view connects delivery, output, capacity, penalties and profitability so managers can see the cost of changing a plan.', shot('smartforge', 'Factory control tower'), shot('forge-dashboard', 'Executive dashboard')),
    feature('Orders and capable-to-promise', 'Review the order book, then evaluate a proposed order against routing, capacity and commercial constraints. The acceptance screen explains the recommendation, confidence and financial trade-offs before an order is promised.', shot('forge-orders', 'Order portfolio'), shot('forge-acceptance', 'Order acceptance and financial decision')),
    feature('Scheduling and policy comparison', 'The schedule translates eligible resources, operation precedence and finite capacity into a machine timeline. Compare Cheapest, Most On-Time and Most Robust policies against different business objectives. A separately validated fallback keeps the planning workflow available when optimization cannot complete.', shot('forge-schedule', 'Production machine schedule'), shot('forge-plan-comparison', 'Schedule policy comparison')),
    feature('Risk, disruption and simulation', 'The risk center ranks exposure by severity and probability. Disruption control recalculates the plan after an event and explains output and cost changes. The simulator compares operational or investment what-if scenarios with a baseline.', shot('forge-risks', 'Problems and risk center'), shot('forge-disruptions', 'Disruption control center'), shot('forge-scenarios', 'Scenario simulator')),
    feature('Capacity and production execution', 'Capacity planning separates available and committed capacity to surface bottlenecks. The production board brings the plan down to shift-level operations and issues.', shot('forge-capacity', 'Capacity and bottleneck view'), shot('forge-today', 'Shift production board')),
    feature('Machines, workforce, energy and profitability', 'Machine and health views surface utilization and maintenance priorities. Workforce coverage tracks qualifications by skill. Energy decisions compare power limits and generator economics, while profitability links resource costs and delivery exposure to order margins.', shot('forge-machines', 'Machine fleet'), shot('forge-machine-health', 'Machine health and maintenance'), shot('forge-workforce', 'Workforce and skills'), shot('forge-energy', 'Energy and power planning'), shot('forge-profitability', 'Profitability and costs')),
  ],
  'nexus-ai': [
    feature('After sign-in: department dashboard', 'Signing in as a department user opens an operational dashboard scoped to that session. It counts the cases and incidents the user can access, then links into the case register, relationship network and investigation workspace. The screenshots below show that department role using seeded synthetic records.', shot('nexus-dashboard', 'Signed-in department dashboard and authorized workspace modules', 1440, 960)),
    feature('Cases, people and evidence', 'Open a case from the register to see its FIR reference, status, assigned department and case participants. The case detail connects evidence metadata and verification states to a filterable chronology of case, communication and evidence events. Authorized users can attach evidence and download protected files. The seeded example shows metadata only.', shot('nexus-cases', 'Case register restricted to the signed-in department', 1440, 960), shot('nexus-case-detail', 'Case summary and linked person for the synthetic FIR-109', 1440, 960), shot('nexus-evidence', 'Evidence record and case timeline with source links', 1440, 960)),
    feature('Incidents and relationship graph', 'The incident register provides a separate view of observations and verification. In the network console, selecting a person establishes a shared focus for the graph and timeline. Investigators can expand a limited number of hops and review related devices, locations and events. Cytoscape renders the connections. PostgreSQL is canonical, with Neo4j available as an optional projection.', shot('nexus-incidents', 'Authorized incident register', 1440, 960), shot('nexus-relationships', 'Relationship graph around a synthetic person, devices and locations', 1440, 960)),
    feature('Findings and Investigation Copilot', 'The investigation workspace filters saved findings by case, incident, person, verification level and review status. The Copilot panel is available within the signed-in workspace and supports opening or resuming a thread. The configured remote path retrieves only authorized records, cites supporting sources and requires human confirmation for relationship proposals. The local screenshot shows the panel with remote inference disabled.', shot('nexus-investigations', 'Findings queue and its review filters', 1440, 960), shot('nexus-copilot', 'Investigation Copilot opened inside the dashboard in limited-availability mode', 1440, 960)),
    feature('Report generation and provenance', 'An authorized user selects a case to generate an immutable report snapshot. The report preserves source verification states and separates reviewed findings from case records. It can be printed or saved as PDF, and generating a new version preserves the prior snapshot. The second screenshot shows the report produced during the synthetic run.', shot('nexus-reports', 'Report generator and authorized report history', 1440, 960), shot('nexus-report-detail', 'Generated report showing version, case context and evidence summary', 1440, 960)),
    feature('Public entry and role selection', 'The public entry page leads to credential sign-in. The role picker presents Administrator, Department and Investigator options, while the server enforces the authenticated user’s role and access scope.', shot('nexus-ai', 'Public NexusTrace entry page', 1024, 640), shot('nexus-login', 'Role-aware sign-in screen')),
  ],
  propertyhub: [
    feature('Discovery and listing', 'Visitors browse Mysuru stays, compare capacity and amenities, and open individual property pages. The typed data model keeps listing cards and details consistent.', shot('propertyhub', 'Public discovery landing page'), shot('property-listings', 'Property listing and discovery screen')),
    feature('Details, pricing and booking', 'Property pages show imagery, rules and availability context. Pricing uses base, weekend and seasonal tiers. Booking actions prepare a property-specific WhatsApp or email enquiry.', shot('property-detail', 'Property detail and photo gallery'), shot('property-booking', 'Seasonal pricing, amenities and WhatsApp enquiry')),
    feature('Maps and consent-aware analytics', 'Leaflet markers distinguish stays from landmarks, transport and yoga venues, with a static fallback. GA4 and Clarity instrumentation tracks interactions and performance through the site’s consent flow.'),
  ],
  'travel-journal': [
    feature('Quest dashboard and prioritization', 'Travel ideas are recorded with a priority, location, date and status. The dashboard supports search, sorting and progress review, with completed entries kept separate from active quests.', shot('travel-journal', 'Quest dashboard with sample offline entries')),
    feature('Quest details and completion', 'Each quest records its notes, photos and links. Completion updates its status and can contribute to streak and badge tracking. Map and accomplishment views offer separate ways to revisit a trip.', shot('travel-journal-detail', 'Sample quest details and completion action')),
    feature('Persistence and offline mode', 'The hosted path uses Supabase authentication, row-level security and storage. The frontend also has a local-storage mode. The screenshots use that mode and sample entries.'),
  ],
  'loan-platform': [
    feature('Borrower onboarding', 'The form collects borrower and guarantor information for the loan lifecycle. Protected routes and role-based checks limit access to workflows.', shot('loan-platform-borrower', 'Borrower onboarding form')),
    feature('Loan origination and repayment', 'Loan records and approvals lead to EMI generation. Expected payments are inserted transactionally, and the ledger records repayment events separately for reconciliation.', shot('loan-platform-origination', 'Loan creation form')),
    feature('Portfolio reports', 'Reporting summarizes the portfolio and exposes collection, delinquency and risk views. Export controls provide CSV and PDF outputs for review.', shot('loan-platform-reports', 'Portfolio reports and exports')),
  ],
  'textile-erp': [
    feature('Role-based administration', 'Administrators manage customers, suppliers, products, orders and raw materials through separate tools. Express routes use role-aware authentication against MySQL-backed records.', shot('textile-erp-admin', 'Administration dashboard')),
    feature('Customer storefront', 'Customers filter the catalog, check stock and price, select quantities and build orders through a cart.', shot('textile-erp-store', 'Customer product catalog')),
    feature('Sales reporting', 'Sales analytics reports units and revenue by product for a selected date range, combining a chart with the source totals.', shot('textile-erp-analytics', 'Sales analytics by product and date')),
  ],
  'product-page': [
    feature('Storefront hero', 'The landing page uses a reusable React navigation and hero layout, a footwear product image, primary actions and marketplace links. This project is a storefront presentation exercise.', shot('product-page', 'Rendered product landing page')),
  ],
  weather: [
    feature('Location search and conditions', 'A visitor can search by city, postcode or latitude and longitude. The frontend uses the result to show temperature, feels-like conditions, wind, humidity, air quality and the current condition theme.', shot('weather', 'Rendered weather dashboard with a sample Bengaluru response')),
    feature('Request and error states', 'The form validates input and the response path distinguishes loading, failed requests and successful weather data. The capture uses a sample API response.'),
  ],
  aiops: [
    feature('Read-only investigation', 'The Bedrock agent calls Lambda through an OpenAPI action group to look up CloudTrail activity. Structured responses and caching support audit questions.'),
    feature('Confirmation-gated operations', 'EC2 actions are separated from read-only lookups. Changes require confirmation, and IAM scope and CloudTrail visibility support oversight.'),
  ],
  'calendar-mcp': [
    feature('MCP client and Calendar operations', 'Compatible clients invoke tools over stdio to list, retrieve, create, update or delete Google Calendar events. OAuth 2.0 provides authorized Calendar access.'),
    feature('Local and container deployment', 'The server reads configuration from its environment. A Dockerfile and Compose configuration package dependencies for repeatable startup.'),
  ],
  'seat-planner': [
    feature('Workspace allocation', 'The documented workflow combines employee counts, workspace requirements and available seats to guide allocation. The planner was developed during the Hack-A-League 3.0 hackathon.'),
  ],
  'lead-crm': [
    feature('Pipeline dashboard', 'Dashboard totals break the pipeline into interested, converted and not interested leads. Counts are fetched from a dedicated aggregate endpoint.', shot('crm-dashboard', 'CRM dashboard and lead form using sample records')),
    feature('Lead capture and directory', 'The form validates contact information and source. The directory supports searching by name or phone, filtering by source and status, updating a lead’s status and deleting records.', shot('crm-directory', 'Lead directory using sample records', 865, 453)),
  ],
  'pixel-perfect': [
    feature('Desktop landing page', 'The implementation translates the supplied Figma composition into a desktop navigation, hero and supporting content blocks.', shot('figma-desktop', 'Rendered desktop hero and navigation'), shot('figma-services', 'Compliance services and benefits section')),
    feature('Mobile layout', 'Spacing and content reflow on narrow screens. The navigation changes to a collapsible menu while preserving access to the page links.', shot('figma-mobile', 'Rendered mobile landing page', 390, 844), shot('figma-menu', 'Expanded mobile navigation drawer', 390, 844)),
  ],
}

export const sourceNotes: Record<string, string> = {
  'nexus-ai': 'The signed-in screenshots come from an isolated local run with NexusTrace’s synthetic seed data. I opened the relationship graph and generated a sample report. Remote model calls and vector retrieval were outside this run.',
  propertyhub: 'I verified the public listings, detail pages and booking controls. The live map showed property markers, but its basemap returned a provider key error during review.',
  'lead-crm': 'I reviewed the README and frontend and API source. The screenshot uses the actual frontend with sample API responses.',
  'travel-journal': 'I reviewed the local frontend and captured its offline mode with sample quests.',
  weather: 'I rendered the supplied frontend with a sample response. These values are illustrative.',
  aiops: 'The portfolio résumé supplied the project description. The shared folders had no matching source or frontend to render.',
  'calendar-mcp': 'The portfolio résumé supplied the project description. The shared folders had no matching source or frontend to render.',
  'seat-planner': 'The portfolio résumé supplied the project description. The shared folders had no matching frontend to render.',
}
