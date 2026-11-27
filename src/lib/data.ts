import ptProjects from '@/data/pt/projects.json';
import enProjects from '@/data/en/projects.json';
import type { Lang } from '@/content';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  technologies: string[];
  github: string;
  featured: boolean;
}

const data: Record<Lang, { projects: Project[] }> = {
  pt: { projects: ptProjects as Project[] },
  en: { projects: enProjects as Project[] },
};

export function getData(lang: Lang) {
  return data[lang];
}
