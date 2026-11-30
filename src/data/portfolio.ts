export const SITE_TITLE = 'Erwin Wijaya';
export const SITE_DESCRIPTION =
  'Vice Chairman of Programming Teknokrat, Tenesys Division, Cybersecurity Enthusiast & CTF Player';

export const GITHUB_URL = 'https://github.com/0xTappen';
export const EMAIL = 'randomwinz37@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/erwnwijaya';
export const TENESYS_URL = 'https://ctftime.org/team/22044/';

export const SITE_AUTHOR = {
  name: 'Erwin Wijaya',
  handle: '0xTappen',
  greeting: "Hi, I'm",
  roles: [
    'Cybersecurity Enthusiast',
    'CTF Player',
    'Full-Stack Web Developer',
  ],
  tagline: 'Cybersecurity | Web Dev',
  avatar: '/images/avatar.png',
  logo: '/logo/logo.png',
  bio: 'Vice Chairman of Programming Teknokrat, Tenesys Division Chairman, CTF player, and full-stack developer based in Lampung, Indonesia.',
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
  email: EMAIL,
  tenesys: TENESYS_URL,
} as const;

export const MARQUEE_ITEMS = [
  'CYBERSECURITY',
  'DIGITAL FORENSICS',
  'INCIDENT RESPONSE',
  'DFIR',
  'CTF PLAYER',
  'FULL-STACK DEVELOPMENT',
] as const;

export const PROFILE_SUMMARY = [
  'Cybersecurity practitioner and CTF player focused on Digital Forensics and Incident Response (DFIR)—covering disk, memory, network packet, and log analysis to investigate security incidents. Currently serving as Vice Chairman of UKM Programming Teknokrat and mentoring within the Tenesys cybersecurity division.',
  'Beyond DFIR and security investigations, I build full-stack web and mobile applications using Laravel, Next.js, React, Express, and Flutter. My goal is to bridge forensic-grade security awareness with reliable software engineering.',
] as const;

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail' | 'shield';
  external?: boolean;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: GITHUB_URL, icon: 'github', external: true },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: 'linkedin', external: true },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: 'mail', external: false },
];

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  category: 'web' | 'fullstack' | 'security';
  featured?: boolean;
  link: string;
  demo?: string;
  image?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Elevate Apparel',
    description:
      'E-commerce apparel web application built with Laravel and Blade, featuring a storefront and admin dashboard for product management.',
    tags: ['Laravel', 'Blade', 'E-Commerce'],
    category: 'fullstack',
    featured: true,
    link: 'https://github.com/0xTappen/elevate-apparel',
  },
  {
    id: 2,
    title: 'Website HIMPENAS (ITSB)',
    description:
      'Official web portal and CMS for Himpunan Pengolahan Sawit (HIMPENAS) ITSB managing news, events, gallery, alumni, and organization profile.',
    tags: ['TypeScript', 'CMS', 'Organization'],
    category: 'web',
    featured: true,
    link: 'https://github.com/0xTappen/Website-HIMPENAS',
  },
  {
    id: 3,
    title: 'Mindfase — Smart Financial Advisor',
    description:
      'Personal finance management capstone app combining React + Vite, Express.js core backend, and Python FastAPI for ML expense analytics.',
    tags: ['React', 'Express', 'Python', 'FastAPI'],
    category: 'fullstack',
    featured: true,
    link: 'https://github.com/0xTappen/project-capstone-dbs2026',
  },
  {
    id: 4,
    title: 'Betaflix',
    description:
      'Anime streaming web application with a Netflix-inspired UI built using Next.js, TypeScript, and Tailwind CSS.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    category: 'web',
    featured: true,
    link: 'https://github.com/0xTappen/Betaflix',
    demo: 'https://betaflix.vercel.app',
  },
  {
    id: 5,
    title: 'WorkNest',
    description:
      'Full-stack employee management system built with Laravel featuring role-based access control, daily attendance tracking, and leave requests.',
    tags: ['Laravel', 'Blade', 'PHP'],
    category: 'fullstack',
    link: 'https://github.com/0xTappen/worknest',
  },
  {
    id: 6,
    title: 'Kopi Ceban',
    description:
      'Modern coffee ordering web application featuring a dark coffee aesthetic built with Next.js and React.',
    tags: ['Next.js', 'React', 'TypeScript'],
    category: 'web',
    link: 'https://github.com/0xTappen/kopi-ceban',
  },
  {
    id: 7,
    title: 'COMPTECH — Laptop Comparison',
    description:
      'Interactive laptop technology comparison web application built with Next.js and TypeScript.',
    tags: ['Next.js', 'TypeScript', 'Web App'],
    category: 'web',
    link: 'https://github.com/0xTappen/comparasion-technology-laptop-COMPTECH',
    demo: 'https://comptechlaptop.vercel.app/',
  },
  {
    id: 8,
    title: 'MyToko',
    description:
      'Online distro storefront web application built with Next.js and TypeScript.',
    tags: ['Next.js', 'TypeScript', 'Storefront'],
    category: 'web',
    link: 'https://github.com/0xTappen/MyToko',
    demo: 'https://mytokodistro.vercel.app/',
  },
  {
    id: 9,
    title: 'AgroPredict',
    description:
      'Agricultural harvest prediction web system built with TypeScript.',
    tags: ['TypeScript', 'Prediction', 'Web App'],
    category: 'web',
    link: 'https://github.com/0xTappen/sistem-prediksi-panen-agropredict',
  },
  {
    id: 10,
    title: 'Laris Buah',
    description:
      'Fruit store web application built with Laravel and Blade templating.',
    tags: ['Laravel', 'Blade', 'PHP'],
    category: 'fullstack',
    link: 'https://github.com/0xTappen/Laris-Buah',
  },
  {
    id: 11,
    title: 'DesainWeb Gematik 2025',
    description:
      'Web design competition project built with React, TypeScript, and Vite.',
    tags: ['React', 'TypeScript', 'Competition'],
    category: 'web',
    link: 'https://github.com/0xTappen/DesainWeb-Gematik2025',
    demo: 'https://desain-web-gematik2025.vercel.app',
  },
  {
    id: 12,
    title: 'CaptureTheFlag WriteUp',
    description:
      'Archive of CTF writeups, exploit scripts, solvers, and challenge notes across Cryptography, Web, Pwn, and Misc.',
    tags: ['CTF', 'Python', 'Security'],
    category: 'security',
    link: 'https://github.com/0xTappen/CaptureTheFlag-WriteUp',
  },
  {
    id: 13,
    title: 'Native CTF Platform',
    description:
      'A redesigned PHP Capture The Flag (CTF) platform with a darkmode UI, based on anton-ctf-php.',
    tags: ['PHP', 'Security', 'Web App'],
    category: 'security',
    link: 'https://github.com/0xTappen/Native-CTF-Platform',
  },
  {
    id: 14,
    title: 'GZCTF Discord Webhooks',
    description:
      'Webhook implementation for Discord server notifications related to CTF events or results from GZCTF.',
    tags: ['Python', 'Webhook', 'Discord'],
    category: 'security',
    link: 'https://github.com/0xTappen/GZCTF-Discord-Webhooks',
  },
  {
    id: 15,
    title: 'Caesar Cipher CLI',
    description:
      'Command Line Interface (CLI) tool for encryption and decryption using the Caesar Cipher algorithm.',
    tags: ['Python', 'Security', 'CLI Tool'],
    category: 'security',
    link: 'https://github.com/0xTappen/Caesar-Cipher-CLI',
  },
  {
    id: 16,
    title: 'Reddit Scraper',
    description:
      'Open-source Python scraper for extracting Reddit posts, full comment trees, and community metadata.',
    tags: ['Python', 'Automation', 'CLI Tool'],
    category: 'security',
    link: 'https://github.com/0xTappen/reddit-scrapping',
  },
];

export interface SkillItem {
  name: string;
  iconKey:
    | 'astro'
    | 'nextjs'
    | 'react'
    | 'tailwindcss'
    | 'html5'
    | 'css3'
    | 'laravel'
    | 'blade'
    | 'express'
    | 'typescript'
    | 'javascript'
    | 'python'
    | 'php'
    | 'flutter'
    | 'dart'
    | 'docker'
    | 'postgresql'
    | 'linux';
  color: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend & Static Web',
    subtitle: 'Modern web interfaces & static publishing',
    items: [
      { name: 'Astro', iconKey: 'astro', color: '#BC52EE' },
      { name: 'Next.js', iconKey: 'nextjs', color: '#000000' },
      { name: 'React', iconKey: 'react', color: '#61DAFB' },
      { name: 'Tailwind CSS', iconKey: 'tailwindcss', color: '#06B6D4' },
      { name: 'HTML5', iconKey: 'html5', color: '#E34F26' },
      { name: 'CSS3', iconKey: 'css3', color: '#1572B6' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Languages',
    subtitle: 'APIs, server frameworks & scripting',
    items: [
      { name: 'Laravel', iconKey: 'laravel', color: '#FF2D20' },
      { name: 'Blade', iconKey: 'blade', color: '#FF2D20' },
      { name: 'Express', iconKey: 'express', color: '#000000' },
      { name: 'PHP', iconKey: 'php', color: '#777BB4' },
      { name: 'Python', iconKey: 'python', color: '#3776AB' },
      { name: 'TypeScript', iconKey: 'typescript', color: '#3178C6' },
      { name: 'JavaScript', iconKey: 'javascript', color: '#F7DF1E' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    subtitle: 'Cross-platform mobile apps',
    items: [
      { name: 'Flutter', iconKey: 'flutter', color: '#02569B' },
      { name: 'Dart', iconKey: 'dart', color: '#0175C2' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & Data',
    subtitle: 'Containers, databases & systems',
    items: [
      { name: 'Docker', iconKey: 'docker', color: '#2496ED' },
      { name: 'PostgreSQL', iconKey: 'postgresql', color: '#336791' },
      { name: 'Linux', iconKey: 'linux', color: '#FCC624' },
    ],
  },
];

export interface ExperienceRecord {
  year: string;
  title: string;
  organization: string;
  detail: string;
}

export const WORK_EXPERIENCE_DATA: ExperienceRecord[] = [
  {
    year: 'Mar 2026 - Present',
    title: 'Vice Chairman of Teknokrat Programming Activity Unit',
    organization: 'Programming Teknokrat (PROTEK)',
    detail:
      'Assisted the Chairperson in leading strategic direction for 2025/2026, managing internal operations, and supervising division programs.',
  },
  {
    year: 'Feb 2026 - Jul 2026',
    title: 'Cohort Fullstack Web Developer',
    organization: 'Coding Camp powered by DBS Foundation',
    detail:
      'Intensive full-stack web development program building scalable, responsive web applications from front-end UI to back-end APIs.',
  },
  {
    year: 'Sep 2024 - Present',
    title: 'Cybersecurity (TENESYS) Member & Mentor',
    organization: 'Teknokrat Programming Activity Unit',
    detail:
      'Competitive CTF player and mentor in the TENESYS division, focusing on digital forensics, incident response (DFIR), artifact analysis, and team readiness.',
  },
  {
    year: 'Nov 2023 - Feb 2024',
    title: 'Student Internship (PKL)',
    organization: 'PT. Telkom Akses Lampung',
    detail:
      'Inputted technician evidence data into the bot system, validated daily work reports, and coordinated verification with internal teams.',
  },
];

export const EDUCATION_DATA: ExperienceRecord[] = [
  {
    year: 'Sep 2024 - Present',
    title: 'Informatics',
    organization: 'Universitas Teknokrat Indonesia',
    detail: '5th-semester Informatics student focusing on software development, cybersecurity, and system architecture.',
  },
  {
    year: 'Jul 2021 - May 2024',
    title: 'Computer Network and Telecommunication Engineering',
    organization: 'SMKN 1 Bandar Lampung',
    detail: 'Vocational High School graduate with a strong foundation in networking and computing.',
  },
];

export interface AchievementRecord {
  year: string;
  category: 'Competition' | 'Challenge Author' | 'Appreciation';
  title: string;
  issuer: string;
  detail: string;
  featured?: boolean;
}

export const ACHIEVEMENTS_DATA: AchievementRecord[] = [
  {
    year: 'Jun 2026',
    category: 'Competition',
    title: '1st Place FIT Competition 2026 (Cyber Security Category)',
    issuer: 'Faculty of Information Technology, Satya Wacana Christian University (UKSW)',
    detail: 'Solved cybersecurity challenges through technical analysis, problem-solving, and teamwork.',
    featured: true,
  },
  {
    year: 'Jun 2026',
    category: 'Competition',
    title: '3rd Place TeknoCom 2026 International Cyber Security Competition',
    issuer: 'Universitas Teknokrat Indonesia',
    detail: 'Collaborated in a team to solve international cybersecurity competition challenges.',
    featured: true,
  },
  {
    year: 'May 2026',
    category: 'Competition',
    title: '3rd Place CyberWave V2 CTF Competition 2026',
    issuer: 'JKTSec Analyst Group (JKT Coders)',
    detail: 'Solved challenges in web exploitation, cryptography, reverse engineering, forensics, pwn, and OSINT.',
    featured: true,
  },
  {
    year: 'Apr 2026',
    category: 'Competition',
    title: 'Finalis Lomba Waskita Manunggal Siber TA 2026',
    issuer: 'Pusat Siber dan Sandi TNI Angkatan Darat (Pussiberad)',
    detail: 'Selected as finalist in the national cybersecurity event organized by Indonesian Army Headquarters.',
    featured: true,
  },
  {
    year: 'Nov 2025',
    category: 'Appreciation',
    title: 'Full-Stack Web Developer — HIMPENAS Official Website CMS',
    issuer: 'Himpunan Mahasiswa Pengolahan Sawit',
    detail: 'Developed a full-stack CMS from scratch using Next.js, Prisma, and PostgreSQL.',
    featured: true,
  },
  {
    year: 'Nov 2025',
    category: 'Challenge Author',
    title: 'Problem Setter — GEMATIK 2025',
    issuer: 'BEM FTIK Universitas Teknokrat Indonesia',
    detail: 'Designed and developed CTF challenges in Reverse Engineering, Digital Forensics, and Binary Exploitation.',
    featured: true,
  },
  {
    year: 'Sep 2025',
    category: 'Competition',
    title: '1st Place Winner of Teknocom 2025',
    issuer: 'Universitas Teknokrat Indonesia',
    detail: 'Awarded 1st place in Teknocom 2025 technology competition.',
  },
  {
    year: 'Jul 2025',
    category: 'Competition',
    title: '1st Place — Capture The Flag (CTF) Competition',
    issuer: 'Diskominfo Pesawaran (18th Anniversary of Pesawaran Regency)',
    detail: 'Cyber Security Field',
  },
  {
    year: '2025',
    category: 'Challenge Author',
    title: 'Challenge Author — LaosCTF 2025',
    issuer: 'Universitas Jember',
    detail: 'Problem Setter / Challenge Creator in Cyber Security Field',
  },
  {
    year: '2024',
    category: 'Competition',
    title: '2nd Winner — Cyber Security Competition (GEMATIK 2024)',
    issuer: 'Universitas Teknokrat Indonesia',
    detail: 'Cyber Security Field',
  },
  {
    year: '2024',
    category: 'Appreciation',
    title: 'Certificate of Appreciation',
    issuer: 'CSIRT UTI (Universitas Teknokrat Indonesia)',
    detail: 'Cybersecurity contribution & incident response support',
  },
  {
    year: '2023',
    category: 'Competition',
    title: 'National Finalist — Cyber Security (LKS SMK 2023)',
    issuer: 'Indonesia Student Skills Competition',
    detail: 'National level Cyber Security finalist representing Lampung Province',
  },
  {
    year: '2023',
    category: 'Competition',
    title: '1st Place — Cyber Security (31st LKS SMK Provincial 2023)',
    issuer: 'Lampung Province',
    detail: 'Provincial Student Skills Competition in Cyber Security',
  },
];
