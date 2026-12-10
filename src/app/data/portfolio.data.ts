import {
  AccordionEntry,
  ContactLink,
  FooterBadge,
  HeroData,
  NavLink,
  PortfolioProfile,
  Project,
  SkillCategory,
  SyntraCategory,
} from '../models/portfolio.models';

export const PORTFOLIO_PROFILE: PortfolioProfile = {
  name: 'Wesley Vaes',
  avatarSrc: 'assets/Foto-VaesWesley-2.jpg',
  avatarAlt: 'Portretfoto Wesley Vaes',
  availabilityBadge: 'Beschikbaar voor werkplekleren!',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Overzicht', href: '#aboutme', active: true },
  { label: 'Projecten', href: '#projects' },
  { label: 'Werkplekleren', href: '#internship' },
  { label: 'Traject', href: '#education' },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Janoeszki',
    icon: 'fa-brands fa-github',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/wesleyvaes404',
    icon: 'fa-brands fa-linkedin',
    external: true,
  },
  {
    label: '+32 (4) 71 48 83 76',
    href: 'tel:+32471488376',
    icon: 'fa-solid fa-mobile-screen-button',
  },
  {
    label: 'wesleyvaes@outlook.be',
    href: 'mailto:wesleyvaes@outlook.be',
    icon: 'fa-regular fa-envelope',
  },
];

export const HERO_DATA: HeroData = {
  title: 'Wesley Vaes - Full Stack & AI Automation Developer',
  summary:
    'Student Full Stack & AI Automation Developer aan SyntraPXL. Ik werk met Angular, Node.js, MySQL en AI-tooling zoals Antigravity en Ollama, en zoek een stageplek om mee te draaien in een echt ontwikkelteam.',
  workflowHeading: 'Hoe ik werk',
  workflowSteps: [
    {
      title: 'Eerst plannen',
      detail: 'Een groter redeneermodel werkt de structuur uit; taken houd ik bij in Trello en Obsidian volgens Scrum.',
    },
    {
      title: 'Bouwen met agents',
      detail: 'Lichtere modellen voeren deelstappen uit in VS Code en Warp via Antigravity, Gemini, ChatGPT en lokale Ollama-modellen.',
    },
    {
      title: 'Nakijken en online zetten',
      detail: 'Testen met Vitest, API- en databankchecks in Insomnia en TablePlus, en deploy via GitHub Pages en Vercel.',
    },
  ],
  techStackGroups: [
    {
      title: 'Frontend & 3D',
      icon: 'fa-solid fa-code',
      items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'Three.js'],
    },
    {
      title: 'Backend & Data',
      icon: 'fa-solid fa-database',
      items: ['Node.js', 'MySQL', 'TablePlus', 'Insomnia', 'PHP (OOP)', 'REST API'],
    },
    {
      title: 'Tools, Platforms & AI Agents',
      icon: 'fa-solid fa-gears',
      items: [
        'Git & GitHub',
        'VS Code',
        'Warp',
        'Vite / Vitest',
        'Vercel',
        'Ollama',
        'Antigravity',
        'Gemini',
        'ChatGPT',
        'Trello',
        'Obsidian',
        'Scrum',
      ],
    },
  ],
  intro:
    'Voor mijn opleiding ben ik op zoek naar een periode van werkplekleren. In de periode van 29 maart tot en met 14 mei ben ik fulltime beschikbaar om gedurende 235 uur praktijkervaring op te doen op uw werkvloer, mee te draaien met de dagelijkse werking en uw team te ondersteunen.',
  periodsHeading: 'Periode van werkplekleren',
  periods: [
    {
      title: 'Officiële periode van werkplekleren',
      period: '12/04 t.e.m. 11/05 (160 uur)',
    },
    {
      title: 'Uitgebreide periode van werkplekleren',
      period: '29/03 t.e.m. 14/05 (~235 uur)',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend',
    icons: ['fa-solid fa-code'],
    items: [
      { name: 'JavaScript (JS)' },
      { name: 'Angular' },
    ],
  },
  {
    title: 'Backend',
    icons: ['fa-solid fa-database'],
    items: [
      { name: 'PHP (OOP)' },
      { name: 'Laravel (basiskennis)' },
      {
        name: 'Databases',
        subItems: [
          'Ontwerp',
          'Normalisatie',
          'SQL / MySQL / Relatieve databestanden',
        ],
      },
      { name: "API's & REST-integratie" },
    ],
  },
  {
    title: 'AI & Automation',
    icons: ['fa-solid fa-brain', 'fa-solid fa-gears'],
    items: [
      { name: 'AI Automation' },
      { name: 'Agent Orchestration & Harnessing' },
      { name: 'Forward Deployed Engineering' },
    ],
  },
  {
    title: 'Methodologie',
    icons: ['fa-solid fa-chart-diagram'],
    items: [
      { name: 'Agile & Scrum' },
      { name: 'Prince2' },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Dungeon Delver - Chronicles of Phusza',
    category: 'AI & 3D',
    badge: 'Antigravity & Three.js',
    descriptions: [
      'Een tweede opdracht met Antigravity in Three.js. Ook hier maakte ik gebruik van Architect & Building Crew methodiek.',
    ],
    imageSrc: 'assets/dungeon-delver_template.png',
    imageAlt: 'Dungeon Delver - Chronicles of Phusza project',
    linkUrl: 'https://dungeon-delver-janoeszki.vercel.app/',
    linkLabel: 'Speel Dungeon Delver - Chronicles of Phusza',
  },
  {
    title: "Santa's Workshop",
    category: 'AI & 3D',
    badge: 'Antigravity & Three.js',
    descriptions: [
      'De eerste opdracht met Antigravity in Three.js. Om dit project tot stand te brengen zorgde ik ervoor dat een zwaar Agentmodel een plan opmaakte, om deze vervolgens door andere, lichtere modellen, te laten uitvoeren.',
    ],
    imageSrc: 'assets/santa-workshop_template.png',
    imageAlt: "Santa's Workshop project",
    linkUrl: 'https://janoeszki.github.io/antigravity_three.js_santa-workshop/',
    linkLabel: "Bezoek Santa's Workshop",
  },
  {
    title: 'Storms & Dragons',
    category: 'Web & Angular',
    badge: 'Angular & TypeScript',
    descriptions: [
      'Angular-opdracht met twee componenten: actuele datum, tijd en live weerdata naast de Chinese horoscoop en het bijhorende element.',
    ],
    linkUrl: 'https://janoeszki.github.io/storms-and-dragons/',
    linkLabel: 'Bekijk Storms & Dragons live',
  },
  {
    title: 'Examen - Griezelnacht',
    category: 'Web & Angular',
    badge: 'HTML, CSS & Bootstrap',
    descriptions: [
      'Examen Fundamentals & tooling, voor deze opdracht diende wij een webpagina uit te werken voor een griezelnacht gebruikmakende van alles wat we geleerd hebben.',
      'Voor dit examen behaalde ik 83/100.',
    ],
    imageSrc: 'assets/examen_griezelnacht_template.png',
    imageAlt: 'Examen - Griezelnacht opdracht',
    linkUrl: 'https://janoeszki.github.io/examen_griezelnacht/',
    linkLabel: 'Bekijk de Griezelnacht webpagina!',
  },
  {
    title: 'Polestar6 Pre-Order Website',
    category: 'Web & Angular',
    badge: 'HTML & CSS',
    descriptions: [
      'Onze eerste échte Compound Exercise: Maak een webpagina aan met een inschrijvingsformulier.',
    ],
    imageSrc: 'assets/polestar6_template.png',
    imageAlt: 'Polestar6 pre-order website opdracht',
    linkUrl: 'https://janoeszki.github.io/polestar6/',
    linkLabel: 'Bekijk Polestar6 live demo',
  },
  {
    title: 'Halloween Inschrijvingspagina',
    category: 'Web & Angular',
    badge: 'HTML & CSS',
    descriptions: [
      'Één van de eerste opdrachten die wij kregen om HTML & CSS in te oefenen.',
    ],
    imageSrc: 'assets/halloween_inschrijvingspagina_template.png',
    imageAlt: 'Halloween Inschrijvingspagina opdracht',
    linkUrl: 'https://janoeszki.github.io/halloween_inschrijvingsform/',
    linkLabel: 'Bezoek de inschrijvingspagina!',
  },
  {
    title: 'Witch Hunt',
    category: 'Basis',
    badge: 'Scratch Project',
    descriptions: [
      'Een opdracht waarbij we een object diende te koppelen aan een besturingsinput. Daarnaast diende wij ook een snelheidswijziging van voorwerpen te configureren.',
    ],
    imageSrc: 'assets/witch_hunt.png',
    imageAlt: 'Witch Hunt Scratch-project',
    linkUrl: 'https://scratch.mit.edu/projects/1384920378/',
    linkLabel: 'Speel Witch Hunt op Scratch',
  },
  {
    title: 'SyntraPXL bal',
    category: 'Basis',
    badge: 'Scratch Project',
    descriptions: [
      'Een opdracht waarbij wij bewegende voorwerpen diende in te stellen.',
    ],
    imageSrc: 'assets/syntrapxl_bal.png',
    imageAlt: 'SyntraPXL bal Scratch-project',
    linkUrl: 'https://scratch.mit.edu/projects/1384123061/',
    linkLabel: 'Speel SyntraPXL Bal op Scratch',
  },
];

export const HIGHER_EDUCATION: AccordionEntry[] = [
  {
    header: '2016 - 2018 | Educatieve Bachelor: Lerarenopleiding Secundair Onderwijs (PXL)',
    subtitle: '132 verworven Studiepunten',
    open: true,
    items: [
      {
        label: 'Microsoft Office',
        children: ['Word', 'Excel', 'PowerPoint', 'Outlook'],
      },
      { label: 'Planmatig werken' },
    ],
  },
  {
    header: '2018 - 2022 | Educatieve Bachelor: Lerarenopleiding Kleuteronderwijs (PXL)',
    subtitle: '93 verworven Studiepunten',
    items: [
      { label: 'Coaching (basis)' },
      { label: 'Planmatig werken' },
    ],
  },
  {
    header: '2022 - 2023 | Professionele Bachelor: Sociaal Werk (PXL)',
    subtitle: '38 verworven Studiepunten',
    items: [
      { label: 'Telefoon-etiquette (basis)' },
      { label: 'Gepaste handelingen in conflictsituaties' },
    ],
  },
];

export const WORK_EXPERIENCE: AccordionEntry[] = [
  {
    header: 'Oktober 2023 - Februari 2025 (Voltijds) | Bpost Group',
    subtitle: 'Commercieel Medewerker - Interventieteam, Cluster Mol',
    open: true,
    items: [
      { label: 'Klantgerichtheid' },
      { label: 'Zorgvuldig omgaan met gevoelige gegevens' },
      { label: 'Organisatie eenmanskantoor (stock, onderhoud, fondsenbeheer)' },
    ],
  },
  {
    header: 'Augustus 2025 - April 2026 (Voltijds) | WEngage Hasselt',
    subtitle: 'Adviseur Onroerende Voorheffing, Verkeersbelasting & immoweb',
    items: [
      { label: 'Administratieve dossieropvolging' },
      { label: 'Professionele telefoon etiquette' },
      { label: 'Professionele communicatie (mail)' },
      { label: 'Burger- en servicegericht denken als handelen' },
    ],
  },
];

export const SYNTRAPXL_SKILLS: SyntraCategory[] = [
  {
    title: 'Frontend',
    open: true,
    items: [
      {
        name: 'JavaScript (JS)',
        level: 2,
        proofLabel: 'Dungeon Delver',
        proofHref: 'https://dungeon-delver-janoeszki.vercel.app/',
      },
      {
        name: 'Angular',
        level: 3,
        proofLabel: 'Storms & Dragons',
        proofHref: 'https://janoeszki.github.io/storms-and-dragons/',
      },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'PHP (OOP)', level: 0 },
      { name: 'Laravel (basiskennis)', level: 0 },
      {
        name: 'Databases',
        children: [
          { name: 'Ontwerp', level: 0 },
          { name: 'Normalisatie', level: 4 },
          { name: 'SQL / MySQL / Relatieve databestanden', level: 2 },
        ],
      },
      { name: "API's & REST-integratie", level: 0 },
    ],
  },
  {
    title: 'AI & Automation',
    items: [
      { name: 'AI Automation', level: 1 },
      {
        name: 'Agent Orchestration & Harnessing',
        level: 3,
        proofLabel: "Santa's Workshop",
        proofHref: 'https://janoeszki.github.io/antigravity_three.js_santa-workshop/',
      },
      { name: 'Forward Deployed Engineering', level: 0 },
    ],
  },
  {
    title: 'Methodologie',
    items: [
      { name: 'Agile & Scrum', level: 2 },
      { name: 'Prince2', level: 0 },
    ],
  },
];

export const FOOTER_LINKS: ContactLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Janoeszki',
    icon: 'fa-brands fa-github',
    external: true,
  },
  {
    label: ' LinkedIn',
    href: 'https://www.linkedin.com/in/wesleyvaes404',
    icon: 'fa-brands fa-linkedin',
    external: true,
  },
  {
    label: '3970, Leopoldsburg',
    href: 'https://www.google.com/maps/search/?api=1&query=Leopoldsburg+Belgium',
    icon: 'fa-solid fa-location-dot',
    external: true,
    rel: 'noreferrer',
  },
  {
    label: '+32 (4) 71 48 83 76',
    href: 'tel:+32471488376',
    icon: 'fa-solid fa-mobile-screen-button',
  },
  {
    label: 'wesleyvaes@outlook.be',
    href: 'mailto:wesleyvaes@outlook.be',
    icon: 'fa-regular fa-envelope',
  },
];

export const FOOTER_BADGE: FooterBadge = {
  href: 'https://madewithjev.com/free-tools/ai-slop-detector/report/janoeszki.github.io~f362b0',
  imageSrc: 'https://madewithjev.com/free-tools/ai-slop-detector/badge/janoeszki.github.io~f362b0',
  alt: '24% AI slop, checked by Jev',
  height: 20,
};
