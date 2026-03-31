export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  number: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  period: string;
  description: string;
  isCurrent?: boolean;
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  icon: string;
  linkText: string;
}
