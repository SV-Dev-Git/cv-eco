import type {
  Education,
  Experience,
  Interest,
  Language,
  Profile,
  Project,
  SkillGroup,
} from '@/app/lib/definitions';
import photo from '@/public/photo-cv.jpg';

export const profile: Profile = {
  name: 'Simon Szczesny',
  title: 'Étudiant en BUT Informatique - 3e année',
  location: 'Douai, Hauts-de-France',
  email: 'szczesnysim@gmail.com',
  phone: '06 11 07 79 77',
  photo,
  about:
    "Étudiant en dernière année de BUT Informatique, intéressé par le développement web et le numérique.",
  mobility: ['Permis B - véhiculé', 'Mobile sur les Hauts-de-France'],
};

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Stage en développement',
    company: 'CAF du Nord, Douai',
    period: 'Avril - Juin 2026 (8 semaines)',
    details: [
      "Contribution en développement frontend sur une application interne permettant d'offrir une interface de gestion des organigrammes.",
      "Développement de fonctionnalités et démonstration auprès d'un autre pôle lors de réunions.",
    ],
    tags: ['Symfony', 'VueJS', 'PostgreSQL'],
  },
  {
    id: 'exp-2',
    role: "Job d'été - Aide mécanicien",
    company: 'GSK, Saint-Amand',
    period: 'Août 2026 (2 semaines)',
    details: [
      "Nettoyage et remplacement des filtres des centrales de traitement d'air, garantissant le niveau de pureté d'air requis pour un site de production de vaccins.",
    ],
    tags: [],
  },
];

export const education: Education[] = [
  {
    id: 'edu-1',
    degree: "BUT Informatique, parcours Réalisation d'applications",
    school: 'IUT de Lens - 3e année en cours',
    period: '2024 - 2027',
  },
  {
    id: 'edu-2',
    degree: 'Baccalauréat général, section européenne anglais',
    school: 'Lycée Arthur Rimbaud, Sin-le-Noble',
    period: '2023 - 2024',
    details:
      'Spécialités Mathématiques & Numérique et Sciences Informatiques, mention Assez Bien.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'skills-languages',
    label: 'Langages',
    skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'PHP', 'HTML / CSS'],
  },
  {
    id: 'skills-frameworks',
    label: 'Frameworks',
    skills: ['React', 'VueJS', 'Laravel', 'Symfony', 'Flask', 'Spring', 'Angular'],
  },
  {
    id: 'skills-db',
    label: 'Bases de données',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'skills-tools',
    label: 'Outils & méthodes',
    skills: ['Git', 'Podman', 'Linux / Windows', 'Agile / Scrum', 'UML'],
  },
];

export const studyProjects: Project[] = [
  {
    id: 'proj-sae-marathon',
    name: 'SAE - Marathon du web',
    period: 'BUT 2 - Décembre 2025',
    details: [
      "Développement backend en équipe de 4, en coordination technique avec un autre pôle de l'IUT chargé du frontend et de la communication.",
      'Réalisé dans le cadre d’un marathon de 48 h, en développement continu.',
    ],
    tags: ['Laravel', 'Blade', 'MySQL'],
  },
  {
    id: 'proj-sae-rdv',
    name: 'SAE - Application de prise de rendez-vous médicaux',
    period: 'BUT 2 - Avril 2026',
    details: [
      "Développement d'une application web de prise de rendez-vous avec des médecins, incluant la gestion des agendas en temps réel.",
      "Mise en place de la conteneurisation de l'application avec Podman.",
    ],
    tags: ['Angular', 'Laravel', 'PostgreSQL', 'Podman'],
  },
];

export const personalProjects: Project[] = [
  {
    id: 'proj-portfolio',
    name: 'Portfolio personnel',
    period: '2026',
    details: [
      'Conception et développement d’un site portfolio pour présenter mes projets, compétences et parcours.',
      "Développement full-stack from scratch, incluant l'interface et son intégration responsive.",
    ],
    tags: ['React'],
  },
];

export const languages: Language[] = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'B2' },
  { name: 'Espagnol', level: 'B1' },
];

export const interests: Interest[] = [
  { label: 'Développement web' },
  { label: 'Sports', detail: 'Football en club, musculation' },
  { label: 'Voyages' },
];
