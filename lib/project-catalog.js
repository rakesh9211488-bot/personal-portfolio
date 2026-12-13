const unique = values => [...new Map(values.filter(value => typeof value === 'string' && value.trim()).map(value => [value.trim().toLowerCase(), value.trim()])).values()];
export const PROJECT_GROUPS = ['AI Automation', 'IT & Change', 'Data & Research', 'Digital Transformation'];
export function projectSkills(project) {
  return unique(project.skills || project.technologies || []);
}
export function projectGroup(project) {
  return PROJECT_GROUPS.includes(project.group) ? project.group : 'Digital Transformation';
}
export function projectCategories(project) {
  // One primary group per project: grouped views never duplicate a project.
  return [projectGroup(project)];
}
export function catalogOptions(projects) {
  return {
    categories: PROJECT_GROUPS.filter(group => projects.some(p => projectGroup(p) === group)),
    skills: unique(projects.flatMap(projectSkills)).sort((a,b) => a.localeCompare(b)),
  };
}
export function matchingProjects(projects, {category='All', skill='All', query=''}={}) {
  const search = query.trim().toLowerCase();
  return projects.filter(project =>
    (category === 'All' || projectGroup(project) === category) &&
    (skill === 'All' || projectSkills(project).includes(skill)) &&
    `${project.title} ${project.summary} ${projectGroup(project)} ${project.category || ''} ${projectSkills(project).join(' ')}`.toLowerCase().includes(search)
  );
}
