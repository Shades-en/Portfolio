import data from '@/data/personal-info.json';

export type Project = (typeof data.projects)[number];
export type Role = (typeof data.experience)[number];
export type Publication = (typeof data.publications)[number];
export type Award = (typeof data.achievements)[number];
export type Certification = (typeof data.certifications)[number];
export type Skill = (typeof data.skills.languages)[number];

export const profile = data.personal;
export const social = data.social;
export const education = data.education;
export const experience = data.experience;
export const awards = data.achievements;
export const certifications = data.certifications;
export const seo = data.seo;

export const projects = [...data.projects].sort((a, b) => a.priority - b.priority);

export const research = data.publications.filter((item) => item.category === 'research');
export const articles = data.publications.filter((item) => item.category === 'blog');

export const skillGroups = [
  { title: 'Languages', skills: data.skills.languages },
  { title: 'AI & agents', skills: data.skills.ai_ml },
  { title: 'Cloud & data', skills: data.skills.cloud_databases },
  { title: 'Backend', skills: data.skills.backend },
  { title: 'Frontend', skills: data.skills.frontend },
];

export const highlights = [
  `${data.stats.yearsExperience} years`,
  `${data.stats.projects} projects`,
  `${research.length} IEEE papers`,
  `${awards.length} awards`,
];

export const projectFilters = [
  { label: 'All', category: null },
  { label: 'AI & ML', category: 'AI/ML' },
  { label: 'Computer vision', category: 'Computer Vision' },
  { label: 'Full-stack', category: 'Fullstack Development' },
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Writing', href: '#writing' },
];

export const externalLinks = [
  { label: 'GitHub', href: data.social.github.url },
  { label: 'LinkedIn', href: data.social.linkedin.url },
  { label: 'Medium', href: data.social.medium.url },
  { label: 'Resume', href: data.social.resume },
];

export function startYear(duration: string) {
  return duration.match(/\d{4}/)?.[0] ?? '';
}

export function githubRepoPath(url: string) {
  return url.replace('https://', '');
}

export function formatList(items: readonly string[]) {
  return items.join(' · ');
}
