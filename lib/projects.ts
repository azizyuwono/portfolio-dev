export interface Project {
  id: string
  slug: string
  title: string
  role: string
  year: number
  description: string
  thumbnail?: string
  link?: string
}

export interface ContentSection {
  title: string
  content: string
  imageUrl?: string
}

export interface MetadataItem {
  label: string
  value: string
}

export interface CaseStudy {
  sections: ContentSection[]
  metadata: MetadataItem[]
  nextProject?: string
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'project-one',
    title: 'Project One',
    role: 'Full-Stack Developer',
    year: 2025,
    description: 'A beautiful web application showcasing modern design patterns.',
    thumbnail: '/images/projects/project-one.jpg',
  },
  {
    id: '2',
    slug: 'project-two',
    title: 'Project Two',
    role: 'Lead Developer',
    year: 2025,
    description: 'An innovative solution for a complex technical challenge.',
    thumbnail: '/images/projects/project-two.jpg',
  },
  {
    id: '3',
    slug: 'project-three',
    title: 'Project Three',
    role: 'Creative Technologist',
    year: 2024,
    description: 'A thoughtfully designed digital experience.',
    thumbnail: '/images/projects/project-three.jpg',
  },
  {
    id: '4',
    slug: 'project-four',
    title: 'Project Four',
    role: 'Full-Stack Developer',
    year: 2024,
    description: 'Pushing boundaries of web technology and design.',
    thumbnail: '/images/projects/project-four.jpg',
  },
]

export const projectDetails: Record<string, CaseStudy> = {
  'project-one': {
    metadata: [
      { label: 'Client', value: 'Tech Startup' },
      { label: 'Role', value: 'Full-Stack Developer' },
      { label: 'Year', value: '2025' },
      { label: 'Status', value: 'Launched' },
    ],
    sections: [
      {
        title: 'The Challenge',
        content: 'Lorem ipsum dolor sit amet. This is where you describe the client challenge and project context. Focus on the problem, not the solution yet.',
      },
      {
        title: 'Our Approach',
        content: 'Lorem ipsum dolor sit amet. Describe your approach, methodology, and how you tackled the problem. Showcase your thinking and process.',
      },
      {
        title: 'The Solution',
        content: 'Lorem ipsum dolor sit amet. Highlight the solution, key features, and technical decisions. Show the final product.',
      },
      {
        title: 'Results & Impact',
        content: 'Lorem ipsum dolor sit amet. Share measurable results: performance improvements, user engagement, revenue impact, etc. Numbers tell the story.',
      },
    ],
    nextProject: 'project-two',
  },
  'project-two': {
    metadata: [
      { label: 'Client', value: 'Enterprise Solutions' },
      { label: 'Role', value: 'Lead Developer' },
      { label: 'Year', value: '2025' },
      { label: 'Status', value: 'In Progress' },
    ],
    sections: [
      {
        title: 'The Challenge',
        content: 'Scaling a monolithic application into a microservices architecture while maintaining zero downtime during the transition.',
      },
      {
        title: 'Our Approach',
        content: 'We utilized a strangler fig pattern, gradually replacing functionality with new microservices built on Node.js and deployed using Docker.',
      },
      {
        title: 'The Solution',
        content: 'A fully decentralized system with automated CI/CD pipelines, robust monitoring, and improved developer experience.',
      },
    ],
    nextProject: 'project-three',
  },
  'project-three': {
    metadata: [
      { label: 'Client', value: 'Creative Agency' },
      { label: 'Role', value: 'Creative Technologist' },
      { label: 'Year', value: '2024' },
      { label: 'Status', value: 'Archived' },
    ],
    sections: [
      {
        title: 'The Challenge',
        content: 'Creating a highly interactive and visually stunning promotional website that performs smoothly across all devices.',
      },
      {
        title: 'Our Approach',
        content: 'Leveraging WebGL and Framer Motion for complex animations, while maintaining strict performance budgets and lazy loading assets.',
      },
    ],
    nextProject: 'project-four',
  },
  'project-four': {
    metadata: [
      { label: 'Client', value: 'Open Source' },
      { label: 'Role', value: 'Maintainer' },
      { label: 'Year', value: '2024' },
      { label: 'Status', value: 'Active' },
    ],
    sections: [
      {
        title: 'The Challenge',
        content: 'Building a modern UI component library accessible to all users and easily customizable by developers.',
      },
      {
        title: 'Our Approach',
        content: 'Starting with strict a11y requirements (WCAG AAA) and building headless components styled with Tailwind CSS.',
      },
    ],
  }
}
