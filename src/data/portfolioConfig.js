/**
 * Central configuration for Thenamudhan's portfolio.
 * Swap any background photo, portrait, link, demo video, or copy string here.
 */

export const PORTFOLIO_CONFIG = {
  identity: {
    name: 'Thenamudhan',
    heroName: 'THENAMUDHAN',
    tagline: 'Aspiring Forward Deployed Engineer · AI & Computer Vision · Full-Stack Builder',
    siteTitle: 'Thenamudhan — Aspiring Forward Deployed Engineer',
    copyrightYear: 2026,
    resumePath: '/resume.pdf',
  },

  images: {
    // Swap any file inside /public/images/ or change the path here
    heroBg: '/images/bg-sunset-stars.jpg',
    aboutPortrait: '/images/portrait.jpg',
    aboutTextBg: '/images/bg-glacier-milkyway.jpg',
    specialtiesBg: '/images/bg-alpine-night.jpg',
    demosBg: '/images/bg-milkyway-lake.jpg',
    certificatesBg: '/images/bg-sunset-stars.jpg',
    servicesBg: '/images/bg-deep-space-ridge.jpg',
    contactBg: '/images/bg-glacier-milkyway.jpg',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Builds', href: '#demos' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Engineering', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    heading: 'About Me',
    paragraphs: [
      "I'm Thenamudhan, a software engineer focused on becoming a Forward Deployed Engineer (FDE) — bridging deep technical execution with real-world customer impact. I thrive on stepping into ambiguous problems, building rapid end-to-end prototypes, and shipping reliable software under production constraints.",
      'My work spans real-time computer vision, applied AI, and full-stack web systems using Python, React, TypeScript, Node.js, and cloud tooling. Currently based in Chennai, India, and actively open to relocation to Europe (international roles) or Bengaluru for high-impact FDE and software engineering opportunities.',
    ],
    relocationBadge: 'Based in Chennai, India · Open to Relocation: Europe & Bengaluru',
    ctaLabel: 'See Portfolio',
    ctaHref: '#demos',
  },

  specialties: [
    {
      id: 'demos',
      icon: 'rocket',
      title: 'Featured Builds',
      description: 'Flagship FDE playbooks, real-time computer vision tools, and interactive demos.',
      href: '#demos',
    },
    {
      id: 'certificates',
      icon: 'award',
      title: 'Certifications',
      description: 'Verified academic & technical credentials synced live with interactive preview.',
      href: '#certificates',
    },
    {
      id: 'projects',
      icon: 'code',
      title: 'Engineering & Stack',
      description: 'End-to-end system design, core technologies, and live GitHub repositories.',
      href: '#projects',
    },
  ],

  featuredBuilds: {
    heading: 'Featured Builds & Demos',
    subtitle: 'Want to inspect the source code and architecture? Explore my repositories on GitHub!',
    ctaLabel: 'Explore GitHub',
    ctaHref: 'https://github.com/Thenamudhan666',
    // Tip: Whenever you record a YouTube demo video, add its URL to `youtubeUrl` below
    // and the card will automatically render an embedded responsive video player!
    items: [
      {
        id: 'pathway-to-fde',
        title: 'Pathway To FDE — Forward Deployed Engineer',
        category: 'FDE Systems & Playbook',
        description:
          'Structured engineering roadmap, architecture drills, and customer-deployment workflows built specifically around Forward Deployed Engineering.',
        highlights: ['Customer-First Architecture', 'Rapid Prototyping', 'Production Delivery'],
        stack: ['Systems Design', 'Python', 'Cloud', 'FDE'],
        repoUrl: 'https://github.com/Thenamudhan666/Pathway-To-FDE-Forward-Deployed-Engineer',
        liveUrl: '',
        youtubeUrl: '',
        accent: '#e06c38',
      },
      {
        id: 'air-drawing-cv',
        title: 'Air Drawing with Hand Tracking (Snap-to-Clear)',
        category: 'Real-Time Computer Vision',
        description:
          'Touchless spatial canvas powered by live hand-landmark tracking and custom gesture recognition with instant snap-to-clear interaction.',
        highlights: ['21-Point Hand Tracking', 'Low-Latency Frame Loop', 'Gesture Controls'],
        stack: ['Python', 'OpenCV', 'MediaPipe'],
        repoUrl: 'https://github.com/Thenamudhan666/Air-Drawing-with-Hand-Tracking-Snap-to-Clear',
        liveUrl: '',
        youtubeUrl: '',
        accent: '#38bdf8',
      },
      {
        id: 'doctor-strange-fx',
        title: 'Doctor Strange Magic Circle — Real-Time FX',
        category: 'Applied CV & Visual Effects',
        description:
          'Real-time augmented visual effects engine that anchors rotating geometric runes dynamically to dual-hand pose geometry via webcam feed.',
        highlights: ['Dual-Hand Pose Mapping', 'Dynamic Scaling & Rotation', 'Real-Time Compositing'],
        stack: ['Python', 'OpenCV', 'MediaPipe', 'CV'],
        repoUrl: 'https://github.com/Thenamudhan666/Doctor-Strange-Magic-Circle-Real-Time-Hand-Tracking-FX',
        liveUrl: '',
        youtubeUrl: '',
        accent: '#f59e0b',
      },
      {
        id: 'expense-tracker',
        title: 'Expense Tracker — Personal Finance App',
        category: 'Full-Stack Web Application',
        description:
          'Clean, responsive personal budgeting and expense analytics interface built for fast entry, category clarity, and real-time balance tracking.',
        highlights: ['Clean State Architecture', 'Interactive Analytics', 'Responsive UI'],
        stack: ['React', 'JavaScript', 'CSS'],
        repoUrl: 'https://github.com/Thenamudhan666/EXPENSE-TRACKER',
        liveUrl: '',
        youtubeUrl: '',
        accent: '#34d399',
      },
    ],
  },

  certificates: {
    heading: 'Certifications & Visual Gallery',
    subtitle: 'Verified academic and industry milestones — click any card for the interactive Lightbox viewer.',
    ctaLabel: 'View on LinkedIn',
    ctaHref: 'https://www.linkedin.com/in/thenamudhan-s-a4b008326',
    scriptUrl:
      'https://script.google.com/macros/s/AKfycbwwXNk-UcqyHtr3sKFPndo4qP3WE468Ac00m0ThM6omR3sfsOdFbjZlCMrfcTxxYdUCOQ/exec',
    initialDisplayCount: 4,
  },

  engineering: {
    heading: 'Forward Deployed Engineering',
    subtitle: 'Bridging complex AI, data, and full-stack software directly with mission-critical outcomes.',
    ctaLabel: 'Get in Touch',
    ctaHref: '#contact',
    githubUsername: 'Thenamudhan666',
    pinnedRepos: [
      'Pathway-To-FDE-Forward-Deployed-Engineer',
      'Air-Drawing-with-Hand-Tracking-Snap-to-Clear',
      'Doctor-Strange-Magic-Circle-Real-Time-Hand-Tracking-FX',
      'EXPENSE-TRACKER',
      'MOVIE-LIST',
    ],
    excludedRepos: [],
    services: [
      {
        icon: 'compass',
        title: 'Forward Deployed Delivery',
        description:
          'Embedding directly with technical and non-technical stakeholders to scope ambiguous requirements, iterate rapidly, and deploy production-ready solutions.',
      },
      {
        icon: 'cpu',
        title: 'AI & Computer Vision',
        description:
          'Building real-time perception pipelines with Python, OpenCV, MediaPipe, and deep learning architectures that perform reliably outside lab demos.',
      },
      {
        icon: 'layers',
        title: 'Full-Stack & Cloud Systems',
        description:
          'Designing resilient web interfaces, REST APIs, relational data layers, and containerized deployments across React, Node.js, SQL, Docker, and AWS.',
      },
    ],
    skills: [
      { name: 'Python', category: 'AI / Backend' },
      { name: 'JavaScript', category: 'Frontend' },
      { name: 'TypeScript', category: 'Frontend' },
      { name: 'React', category: 'Frontend' },
      { name: 'Node.js', category: 'Backend' },
      { name: 'SQL', category: 'Database' },
      { name: 'OpenCV & MediaPipe', category: 'Computer Vision' },
      { name: 'REST APIs', category: 'Backend' },
      { name: 'Docker', category: 'DevOps' },
      { name: 'AWS', category: 'Cloud' },
      { name: 'Linux', category: 'Systems' },
      { name: 'Git & GitHub', category: 'Workflow' },
      { name: 'C / C++', category: 'Systems' },
    ],
  },

  contact: {
    heading: 'Contact',
    subheading: 'Open to Forward Deployed Engineer & Software Engineering roles',
    email: 'thenamudhan24@gmail.com',
    currentLocation: 'Chennai, Tamil Nadu, India',
    relocation: 'Open to Relocation: Europe (International) & Bengaluru, India',
    targetRole: 'Forward Deployed Engineer (FDE) / Software Engineer',
    responseNote: 'I typically reply to all email inquiries within 24 hours.',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Chennai%2C%20India&t=&z=11&ie=UTF8&iwloc=&output=embed',
    // Optional: Paste a free Web3Forms access key (from https://web3forms.com)
    // or set VITE_WEB3FORMS_ACCESS_KEY in your .env file to deliver form messages directly.
    // While empty, submitting cleanly opens a pre-filled email draft to your inbox.
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
  },

  socials: [
    {
      name: 'GitHub',
      href: 'https://github.com/Thenamudhan666',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/thenamudhan-s-a4b008326',
      icon: 'linkedin',
    },
    {
      name: 'Email',
      href: 'mailto:thenamudhan24@gmail.com',
      icon: 'mail',
    },
  ],
};

export default PORTFOLIO_CONFIG;
