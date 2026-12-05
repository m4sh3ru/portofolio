// -----------------------------------------------------------------------------
// SEMUA KONTEN WEBSITE ADA DI FILE INI.
// Ganti nama, email, link sosial, pengalaman, dan project di sini.
// Setelah edit, jalankan `npm run build` lalu upload folder `dist`.
// -----------------------------------------------------------------------------

export const site = {
  name: 'Heru Setyiawan',
  credential: 'S.Kom',
  fullName: 'Heru Setyiawan, S.Kom',
  initials: 'HS',
  role: 'Fullstack Web Developer',
  company: 'PT. Tri Cipta International',
  startYear: 2016,
  location: 'Indonesia',
  timezone: 'GMT+7 (WIB)',
  email: 'hello@herusetyiawan.dev', // ganti dengan email asli
  availability: 'Open to freelance & full-time',
  tagline: 'I turn complex requirements into clean, reliable web products.',
  intro:
    'Fullstack developer with a decade of hands-on experience building business applications — from database design and Laravel APIs to polished, responsive interfaces.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/', icon: 'github' }, // ganti username
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' }, // ganti username
    { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' }, // ganti username
  ],
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export const stats = [
  { value: new Date().getFullYear() - site.startYear, suffix: '+', label: 'Years of experience' },
  { value: 40, suffix: '+', label: 'Projects delivered' },
  { value: 8, suffix: '', label: 'Core technologies' },
]

export const skillGroups = [
  {
    id: 'backend',
    index: '01',
    label: 'Backend',
    summary: 'The engine room — APIs, business logic, and data modelling.',
    icon: 'server',
    skills: [
      { name: 'Laravel', level: 92, note: 'Advanced' },
      { name: 'PHP', level: 90, note: 'Advanced' },
      { name: 'MySQL', level: 86, note: 'Advanced' },
      { name: 'REST API', level: 82, note: 'Advanced' },
      { name: 'ExpressJS', level: 58, note: 'Early – mid' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    label: 'Frontend',
    summary: 'Interfaces that stay fast, accessible, and pleasant to use.',
    icon: 'layout',
    skills: [
      { name: 'HTML5', level: 95, note: 'Advanced' },
      { name: 'CSS3', level: 92, note: 'Advanced' },
      { name: 'Tailwind CSS', level: 80, note: 'Advanced' },
      { name: 'JavaScript', level: 72, note: 'Intermediate' },
      { name: 'ReactJS', level: 48, note: 'Early' },
    ],
  },
  {
    id: 'workflow',
    index: '03',
    label: 'Workflow',
    summary: 'The habits and tools that keep delivery predictable.',
    icon: 'workflow',
    skills: [
      { name: 'Git & GitHub', level: 82, note: 'Advanced' },
      { name: 'Deployment & cPanel', level: 78, note: 'Advanced' },
      { name: 'Agile Collaboration', level: 85, note: 'Advanced' },
      { name: 'Postman', level: 76, note: 'Intermediate' },
      { name: 'Vite', level: 62, note: 'Intermediate' },
    ],
  },
]

// Catatan: jabatan & periode di bawah adalah placeholder yang masuk akal.
// Sesuaikan dengan riwayat kerja Anda yang sebenarnya.
export const experience = {
  company: 'PT. Tri Cipta International',
  period: '2016 — Present',
  location: 'Indonesia',
  summary:
    'A decade-long journey from maintaining legacy interfaces to architecting fullstack business applications. One company, many products, and a lot of production bugs fixed along the way.',
  roles: [
    {
      period: '2016 — 2019',
      title: 'Web Developer',
      type: 'Full-time',
      description:
        'Started with the fundamentals: semantic HTML, CSS layouts, JavaScript interactivity, and PHP. Maintained internal tools and learned how real business requirements translate into software.',
      highlights: [
        'Built and maintained internal web dashboards used daily by operations teams.',
        'Improved legacy interfaces with responsive layouts and cleaner CSS architecture.',
        'Collaborated with senior developers to ship features on schedule.',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    },
    {
      period: '2019 — 2022',
      title: 'Fullstack Web Developer',
      type: 'Full-time',
      description:
        'Moved into end-to-end delivery. Laravel became my home base for APIs and business logic, while JavaScript and modern CSS shaped the front end.',
      highlights: [
        'Delivered Laravel applications with authentication, reporting, and role-based access.',
        'Designed relational databases and optimised slow queries for day-to-day operations.',
        'Integrated third-party services and built reusable internal UI components.',
      ],
      tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Tailwind CSS'],
    },
    {
      period: '2022 — Present',
      title: 'Fullstack Web Developer',
      type: 'Full-time',
      description:
        'Focused on building more interactive products: Laravel APIs on the back end, React interfaces on the front, and Express services where a lighter touch fits. Still learning in public.',
      highlights: [
        'Building React interfaces backed by Laravel REST APIs.',
        'Exploring ExpressJS for focused services and integrations.',
        'Reviewing code, documenting decisions, and helping teammates grow.',
      ],
      tech: ['Laravel', 'ReactJS', 'ExpressJS', 'REST API', 'Tailwind CSS'],
    },
  ],
}

// Slot project dummy — ganti data, gambar, dan link sesuai project asli.
export const projects = [
  {
    id: 'nusantara-analytics',
    title: 'Nusantara Analytics',
    category: 'Dashboard',
    year: '2025',
    role: 'Fullstack Developer',
    image: 'project-saas.svg',
    description:
      'A multi-tenant analytics workspace that turns operational data into clear, actionable dashboards. Built to stay fast even when the numbers get heavy.',
    overview:
      'Designed the database schema, built the Laravel API, and developed a React dashboard with reusable chart components. Includes role-based access, scheduled reports, and a responsive layout for desktop and tablet.',
    highlights: [
      'Custom KPI widgets and filterable reporting',
      'Role-based access for admins and clients',
      'Optimised aggregate queries for large datasets',
    ],
    tech: ['Laravel', 'ReactJS', 'MySQL', 'Tailwind CSS'],
    links: { live: '#', source: '#' }, // isi link asli nanti
  },
  {
    id: 'aria-commerce',
    title: 'Aria Commerce',
    category: 'E-commerce',
    year: '2025',
    role: 'Fullstack Developer',
    image: 'project-ecommerce.svg',
    description:
      'An editorial storefront for a small fashion brand — calm, product-first, and built around a checkout that gets out of the way.',
    overview:
      'Implemented the product catalogue, cart, and order flow with Laravel and MySQL, paired with a lightweight JS layer for interactions. The interface was designed mobile-first with a strong focus on product imagery.',
    highlights: [
      'Product catalogue with variants and inventory',
      'Cart and checkout flow with order tracking',
      'Mobile-first, image-led shopping experience',
    ],
    tech: ['Laravel', 'JavaScript', 'MySQL', 'Tailwind CSS'],
    links: { live: '#', source: '#' },
  },
  {
    id: 'meridian-group',
    title: 'Meridian Group',
    category: 'Corporate',
    year: '2024',
    role: 'Fullstack Developer',
    image: 'project-corporate.svg',
    description:
      'A corporate profile and content platform for a growing services group, balancing a serious brand with an approachable tone.',
    overview:
      'Built a custom content management layer so the internal team can publish news and pages without touching code. Focused on clear information architecture, performance, and accessibility.',
    highlights: [
      'Custom CMS for pages, news, and careers',
      'Structured content architecture and SEO basics',
      'Accessible, responsive components',
    ],
    tech: ['Laravel', 'HTML', 'CSS', 'JavaScript'],
    links: { live: '#', source: '#' },
  },
  {
    id: 'fleettrack',
    title: 'FleetTrack',
    category: 'Web App',
    year: '2024',
    role: 'Fullstack Developer',
    image: 'project-logistics.svg',
    description:
      'A fleet and delivery tracking workspace that gives operations teams one clear view of every route and every parcel.',
    overview:
      'Combined Laravel with a small Express service for location events, then surfaced everything in a real-time React dashboard. Built for quick scanning: statuses, exceptions, and route progress at a glance.',
    highlights: [
      'Live delivery status and route progress',
      'Exception flags and operational reporting',
      'Express service for GPS event ingestion',
    ],
    tech: ['Laravel', 'ExpressJS', 'ReactJS', 'MySQL'],
    links: { live: '#', source: '#' },
  },
  {
    id: 'kasirku-pos',
    title: 'KasirKu POS',
    category: 'Web App',
    year: '2023',
    role: 'Fullstack Developer',
    image: 'project-pos.svg',
    description:
      'A point-of-sale and inventory app for small retail teams. Fast to learn, forgiving under pressure, and usable on a tablet.',
    overview:
      'Built the transaction flow, stock movements, and daily reports with Laravel. The front end is a touch-friendly React interface designed around the rhythm of a busy counter.',
    highlights: [
      'Touch-friendly sales and checkout flow',
      'Stock adjustments and low-stock alerts',
      'Daily sales recap and printable reports',
    ],
    tech: ['Laravel', 'ReactJS', 'MySQL', 'Tailwind CSS'],
    links: { live: '#', source: '#' },
  },
  {
    id: 'payflow',
    title: 'PayFlow',
    category: 'Dashboard',
    year: '2023',
    role: 'Fullstack Developer',
    image: 'project-fintech.svg',
    description:
      'A mobile-first payments dashboard concept for tracking balances, spending, and transfers in one calm interface.',
    overview:
      'A front-end exploration of a fintech product: React components, an Express REST API, and a design system built to make dense financial data feel simple. Mobile-first from the first sketch.',
    highlights: [
      'Balance, spending, and transfer views',
      'Reusable React component system',
      'REST endpoints built with ExpressJS',
    ],
    tech: ['ReactJS', 'ExpressJS', 'REST API', 'Tailwind CSS'],
    links: { live: '#', source: '#' },
  },
]

export const projectFilters = ['All', 'Dashboard', 'Web App', 'E-commerce', 'Corporate']
