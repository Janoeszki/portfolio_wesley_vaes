export type ProficiencyLevel = 'untrained' | 'trained' | 'expert';

export interface ProficiencyBadge {
  label: string;
  cssClass: 'badge-u' | 'badge-t' | 'badge-e';
}

export const PROFICIENCY_BADGES: Record<ProficiencyLevel, ProficiencyBadge> = {
  untrained: { label: 'Untrained', cssClass: 'badge-u' },
  trained: { label: 'Trained', cssClass: 'badge-t' },
  expert: { label: 'Expert', cssClass: 'badge-e' },
};

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface ContactLink {
  label: string;
  href: string;
  icon: string;
  external?: boolean;
  rel?: string;
}

export interface PortfolioProfile {
  name: string;
  avatarSrc: string;
  avatarAlt: string;
  availabilityBadge: string;
}

export interface InternPeriod {
  title: string;
  period: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
  accent?: 'teal' | 'warm';
}

export interface TechStackGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface HeroData {
  eyebrow: string;
  title: string;
  headline: string;
  summary: string;
  workflowHeading: string;
  workflowSteps: WorkflowStep[];
  techStackGroups: TechStackGroup[];
  intro: string;
  periodsHeading: string;
  periods: InternPeriod[];
}

export interface SkillItem {
  name: string;
  subItems?: string[];
}

export interface SkillCategory {
  title: string;
  icons: string[];
  items: SkillItem[];
}

export type ProjectCategory = 'Alle' | 'AI & 3D' | 'Web & Angular' | 'Basis';

export interface Project {
  title: string;
  category: Exclude<ProjectCategory, 'Alle'>;
  badge: string;
  descriptions: string[];
  imageSrc?: string;
  imageAlt?: string;
  linkUrl: string;
  linkLabel: string;
}

export interface AccordionItem {
  label: string;
  children?: string[];
}

export interface AccordionEntry {
  header: string;
  subtitle?: string;
  open?: boolean;
  items: AccordionItem[];
}

export interface SyntraSkillItem {
  name: string;
  proficiency?: ProficiencyLevel;
  children?: SyntraSkillItem[];
}

export interface SyntraCategory {
  title: string;
  open?: boolean;
  items: SyntraSkillItem[];
}

export interface FooterBadge {
  href: string;
  imageSrc: string;
  alt: string;
  height: number;
}
