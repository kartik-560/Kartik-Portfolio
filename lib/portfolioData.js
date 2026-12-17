import Image1 from '../E-commerce.png';
import Image2 from '../Travel.png';
import Image3 from '../hackgenx.png';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://kartikkanzode.dev';

export const PERSON_INFO = {
  name: 'Kartik Kanzode',
  jobTitle: 'Student & Freelance Full-Stack Web Developer',
  email: 'kartikkanzode@gmail.com',
  phone: '+91 9356851845',
  location: 'India',
  github: 'https://github.com/kartik-560',
  linkedin: 'https://www.linkedin.com/in/kartik-kanzode',
  skills: [
    'Next.js',
    'React',
    'Three.js',
    'WebGL',
    'Node.js',
    'Express',
    'Tailwind CSS',
    'PostgreSQL',
    'Supabase',
  ],
};

export const PROJECTS_DATA = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'Built using Next.js with responsive UI and optimized performance.',
    image: Image1,
    alt: 'E-Commerce Platform web application built with Next.js and Tailwind CSS by Kartik Kanzode',
    technologies: ['Next.js', 'JavaScript', 'Tailwind CSS'],
    demoUrl: 'https://home-town-frontend-blush.vercel.app/',
    category: 'Website',
  },
  {
    id: 2,
    title: 'Travel Website',
    description:
      'Modern React-based website with smooth UI and responsive design.',
    image: Image2,
    alt: 'Better Backpacking India travel website built with React and Tailwind CSS',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    demoUrl: 'https://betterbackpackingindia.com/',
    category: 'Website',
  },
  {
    id: 3,
    title: 'Hackathon Website',
    description:
      'Clean UI with efficient state management using Next.js.',
    image: Image3,
    alt: 'Hackathon event website built with Next.js, React, and Tailwind CSS',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    demoUrl: '#',
    category: 'Website',
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description: 'API-based weather app with modern UI.',
    image:
      'https://images.pexels.com/photos/1431822/pexels-photo-1431822.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Weather Dashboard web application displaying real-time forecast data',
    technologies: ['React', 'APIs', 'Tailwind CSS'],
    demoUrl: '#',
    category: 'Dashboards',
  },
  {
    id: 5,
    title: 'Landing Page',
    description:
      'Built using Next.js, responsive UI, and optimized for performance. Modern design with conversion-focused layout.',
    image:
      'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Conversion-focused responsive landing page built with Next.js and Tailwind CSS',
    technologies: ['Next.js', 'Tailwind CSS', 'JavaScript'],
    demoUrl: 'https://example.com',
    category: 'Frontend',
  },
  {
    id: 6,
    title: 'Restaurant Website',
    description:
      'Built using React, responsive UI, and optimized for performance. Features modern design and mobile-first approach.',
    image:
      'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Mobile-first restaurant website built with React and Tailwind CSS',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    demoUrl: 'https://example.com',
    category: 'Frontend',
  },
  {
    id: 7,
    title: 'Photography Website',
    description:
      'Responsive photography showcase website built with modern frontend architecture, clean gallery layout, and fast image loading.',
    image:
      'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Photography showcase website built by Kartik Kanzode',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    demoUrl: 'https://photo-website-liard.vercel.app/',
    category: 'Website',
  },
];

export const FAQ_DATA = [
  {
    question: 'What technologies does Kartik Kanzode specialize in?',
    answer:
      'Kartik Kanzode specializes in full-stack web development using Next.js, React, JavaScript, Tailwind CSS, Node.js, Express, PostgreSQL, and Supabase, as well as interactive 3D web experiences powered by Three.js, React Three Fiber, and WebGL.',
  },
  {
    question: 'Is Kartik Kanzode available for freelance web development projects?',
    answer:
      'Yes. Kartik Kanzode is available for freelance web development projects, landing pages, frontend architecture, UI optimization, and software engineering internships. Inquiries can be submitted directly through the contact form or via email.',
  },
  {
    question: 'What types of web applications and websites has Kartik built?',
    answer:
      'Kartik has built production e-commerce storefronts, travel websites (such as Better Backpacking India), hackathon event platforms, API-driven weather dashboards, conversion-focused landing pages, and mobile-first restaurant websites.',
  },
  {
    question: 'How can I contact or hire Kartik Kanzode?',
    answer:
      'You can reach Kartik Kanzode directly by email at kartikkanzode@gmail.com, by phone at +91 9356851845, via the contact form on this website, or through GitHub (@kartik-560) and LinkedIn (/in/kartik-kanzode).',
  },
];
