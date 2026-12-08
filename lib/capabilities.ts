export type CapabilityGroup = {
  id: string
  label: string
  summary: string
  practices: readonly string[]
  tools: readonly string[]
  projectIds: readonly string[]
}

export const capabilities: readonly CapabilityGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend development',
    summary: 'Responsive product interfaces that make information and next steps clear.',
    practices: ['Responsive interface implementation', 'Interactive maps and data views', 'Accessible navigation and forms'],
    tools: ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Leaflet'],
    projectIds: ['propertyhub', 'pixel-perfect', 'lead-crm', 'travel-journal'],
  },
  {
    id: 'backend',
    label: 'Backend development',
    summary: 'APIs and workflow logic that keep product behavior predictable.',
    practices: ['REST API design', 'Authentication and role-based access', 'Validated workflows and integrations'],
    tools: ['Node.js', 'Express', 'FastAPI', 'Python', 'JWT', 'OAuth 2.0'],
    projectIds: ['loan-platform', 'textile-erp', 'lead-crm', 'calendar-mcp'],
  },
  {
    id: 'databases',
    label: 'Database engineering',
    summary: 'Structured data, transaction boundaries, and scoped retrieval for product workflows.',
    practices: ['Relational data modeling', 'Transactional writes and reporting', 'Permission-aware retrieval'],
    tools: ['PostgreSQL', 'MySQL', 'Prisma', 'Supabase', 'pgvector'],
    projectIds: ['nexus-ai', 'loan-platform', 'textile-erp', 'travel-journal'],
  },
  {
    id: 'applied-ai',
    label: 'Applied AI & retrieval',
    summary: 'AI workflows that connect model suggestions to source data and human review.',
    practices: ['Cited investigation assistance', 'Confirmation-gated cloud actions', 'Constraint-based production scheduling'],
    tools: ['OpenRouter', 'AWS Bedrock', 'pgvector', 'MCP', 'OR-Tools CP-SAT'],
    projectIds: ['nexus-ai', 'aiops', 'calendar-mcp', 'smartforge'],
  },
  {
    id: 'tools',
    label: 'Tools & technologies',
    summary: 'The libraries and platforms used to build, validate, and ship these projects.',
    practices: ['Containerized local development', 'Design-to-code implementation', 'Product analytics and mapping'],
    tools: ['Docker', 'Figma', 'Netlify', 'GA4', 'Microsoft Clarity', 'Cytoscape'],
    projectIds: ['smartforge', 'pixel-perfect', 'propertyhub', 'nexus-ai'],
  },
]
