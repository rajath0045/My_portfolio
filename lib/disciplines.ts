import { caseStudyProjects } from './case-studies'
import type { Project } from './portfolio'

export type Discipline = {
  id: string
  title: string
  eyebrow: string
  intro: string
  projects: readonly Project[]
}

const groups = [
  {
    id: 'web-development',
    title: 'Web development',
    eyebrow: '01 / Build for the web',
    intro: 'Responsive interfaces and full-stack products, from property discovery and lending workflows to business dashboards.',
    projectIds: ['propertyhub', 'loan-platform', 'textile-erp', 'lead-crm', 'product-page', 'weather'],
  },
  {
    id: 'applied-ai',
    title: 'Applied AI',
    eyebrow: '02 / Intelligence in practice',
    intro: 'Investigation tools, agent workflows, and optimization systems that bring structured data into day-to-day decisions.',
    projectIds: ['smartforge', 'nexus-ai', 'aiops', 'calendar-mcp'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX & product design',
    eyebrow: '03 / Shape the experience',
    intro: 'Product flows and responsive interfaces, from translating a design into code to organizing travel and workspace tasks.',
    projectIds: ['pixel-perfect', 'travel-journal', 'seat-planner'],
  },
] as const

function projectsFor(ids: readonly string[]): Project[] {
  return ids.map(id => {
    const project = caseStudyProjects.find(item => item.id === id)
    if (!project) throw new Error(`Discipline project not found: ${id}`)
    return project
  })
}

export const disciplines: readonly Discipline[] = groups.map(({ projectIds, ...discipline }) => ({
  ...discipline,
  projects: projectsFor(projectIds),
}))

const assignedProjectIds = new Set(disciplines.flatMap(discipline => discipline.projects.map(project => project.id)))
const unassignedProjects = caseStudyProjects.filter(project => !assignedProjectIds.has(project.id))

if (unassignedProjects.length > 0) {
  throw new Error(`Projects missing discipline assignments: ${unassignedProjects.map(project => project.id).join(', ')}`)
}
