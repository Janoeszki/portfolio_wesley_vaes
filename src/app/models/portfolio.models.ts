export type QuestLevel = 0 | 1 | 2 | 3 | 4;

export interface QuestRank {
  level: QuestLevel;
  label: string;
  description: string;
}

export const QUEST_RANKS: Record<QuestLevel, QuestRank> = {
  0: { level: 0, label: 'Queued', description: 'Upcoming in SyntraPXL' },
  1: { level: 1, label: 'Started', description: 'Theory and first exercises' },
  2: { level: 2, label: 'Practiced', description: 'Applied in class assignments' },
  3: { level: 3, label: 'Proven', description: 'Shipped in a live project or exam' },
  4: { level: 4, label: 'Mastered', description: 'Independent core strength' },
};

export const QUEST_RANK_LIST: readonly QuestRank[] = [
  QUEST_RANKS[0],
  QUEST_RANKS[1],
  QUEST_RANKS[2],
  QUEST_RANKS[3],
  QUEST_RANKS[4],
];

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
  title: string;
  detail: string;
}

export interface TechStackGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface HeroData {
  title: string;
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
  level?: QuestLevel;
  proofLabel?: string;
  proofHref?: string;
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
