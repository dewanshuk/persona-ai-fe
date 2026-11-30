// Portfolio content. Edit the entries below to update the site.
// All text, links, dates and counts flow from this one file.

export const profile = {
  name: 'Divyanshu Khemot',
  initials: 'DK',
  role: 'Python Full Stack Developer',
  company: 'KPMG',
  tagline: 'Building scalable, cloud-native and AI-powered software.',
  location: 'India',
  yearsOfExperience: 4,
  resumeUrl: '/Divyanshu_Khemot_Resume_Python_React-267.pdf',
  email: 'dewanshu232@gmail.com',
  phone: '+91',
  links: {
    github: 'https://github.com/dewanshuk',
    linkedin: 'https://www.linkedin.com/in/divyanshu20/',
  },
}

export interface SkillGroup {
  title: string
  items: string[]
}

export const skills: SkillGroup[] = [
  { title: 'Languages', items: ['Python', 'JavaScript (ES6)', 'TypeScript', 'SQL'] },
  {
    title: 'Frameworks',
    items: ['FastAPI', 'Node.js', 'Express', 'React', 'Redux', 'SQLAlchemy', 'Alembic', 'REST APIs', 'Microservices'],
  },
  {
    title: 'Cloud',
    items: [
      'Azure Functions',
      'Azure Blob Storage',
      'AKS',
      'Azure AI Search',
      'Azure AI Foundry',
      'Document Intelligence',
      'AWS ECS',
      'EC2',
      'RDS',
      'ECR',
    ],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MS SQL Server', 'MongoDB', 'Redis'],
  },
  {
    title: 'AI',
    items: ['LLMs', 'RAG', 'LangChain'],
  },
  {
    title: 'DevOps & Tools',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'CI/CD', 'Git', 'GitHub', 'Bitbucket', 'Jira'],
  },
]

export interface Project {
  name: string
  summary: string
  highlights: string[]
  stack: string[]
  link?: string
  linkLabel?: string
}

export const projects: Project[] = [
  {
    name: 'Persona AI Live',
    summary:
      'An AI-powered portfolio assistant that answers recruiters’ and hiring managers’ questions about my projects and experience, so one shareable link replaces a static PDF resume.',
    highlights: [
      'End-to-end RAG pipeline: documents are ingested and the most relevant passages retrieved, so every answer is grounded in the actual source content.',
      'Fast, accurate semantic search that stays responsive as more documents are added.',
    ],
    stack: ['Python', 'pypdf', 'fastembed', 'bge-small-en-v1.5', 'PostgreSQL', 'HNSW index'],
    link: '/chat',
    linkLabel: 'Try it',
  },
  {
    name: 'Clothing Platform',
    summary:
      'A full-stack e-commerce platform covering product search, filtering, cart and checkout on desktop and mobile.',
    highlights: [
      'Containerized with Docker and deployed on AWS.',
      'Improved page load time by ~30% through query tuning, response caching and optimized asset delivery.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'Docker', 'AWS'],
  },
  {
    name: 'Movie Database',
    summary:
      'A website that shows detailed movie information, including ratings, cast, release date and plot summary.',
    highlights: [
      'Connected the app to a database of 10,000+ movies using the OMDB API to fetch real-time movie data.',
      'Designed a simple and clean interface so users can search and browse through movies quickly and easily.',
    ],
    stack: ['Python', 'HTML/CSS', 'JavaScript', 'OMDB API'],
  },
]

export interface ExperienceGroup {
  title?: string
  points: string[]
}

export interface Experience {
  company: string
  role: string
  period: string
  groups: ExperienceGroup[]
}

export const experience: Experience[] = [
  {
    company: 'KPMG',
    role: 'Python Full Stack Developer',
    period: 'July 2025 – Present',
    groups: [
      {
        title: 'Compliance web application for a leading Indian vehicle manufacturer',
        points: [
          'Built the application end-to-end; used daily by the client’s internal compliance team for workflows, reporting, audits and follow-ups.',
          'Architected FastAPI microservices exposing REST APIs to a React frontend; owned schema design, service boundaries and Azure deployment from design to release.',
          'Designed normalized SQL schemas and optimized queries and indexing, using SQLAlchemy and Alembic migrations for versioned, repeatable deployments.',
          'Developed a RAG-based “Ask AI” feature using LangChain, LLMs and Azure AI Search, delivering grounded, cited answers with ~96% accuracy in user acceptance testing.',
          'Engineered uploads of up to 5 GB per event using Azure Blob Storage pre-signed URLs, enabling direct browser-to-storage transfer and removing backend memory pressure and timeouts.',
          'Built document versioning with full audit history, and automated stale-record cleanup with scheduled Azure Functions.',
        ],
      },
    ],
  },
  {
    company: 'Cognizant',
    role: 'Software Engineer',
    period: 'June 2022 – July 2025',
    groups: [
      {
        title: 'UK supermarket chain · Financial processing',
        points: [
          'Developed and maintained Node.js financial processing applications, improving transaction throughput and reliability through code optimization and tuning of critical paths.',
          'Owned AWS deployments (ECS, EC2, RDS, ECR) and reduced infrastructure costs by ~15% through rightsizing and smarter environment allocation, without hurting production performance.',
        ],
      },
      {
        title: 'Telecom IT services',
        points: [
          'Built Python backend services integrating MS SQL Server and DynamoDB for transactional and high-volume lookup data under heavy load.',
          'Designed RESTful Node.js APIs for cross-system data exchange; ran recurring AWS security audits with Qualys and CloudWatch to close vulnerabilities.',
        ],
      },
    ],
  },
]

export interface Education {
  institution: string
  degree: string
  period: string
  score: string
}

export const education: Education[] = [
  {
    institution: 'University of Nashik',
    degree: 'Postgraduate',
    period: '2021 – 2023',
    score: '8/10',
  },
  {
    institution: 'Amravati University',
    degree: 'B.Sc. (Computer Science)',
    period: '2017 – 2021',
    score: '7.8/10',
  },
]

export interface Certification {
  name: string
  issuer: 'Azure' | 'GitHub'
  code: string
  url: string
}

export const certifications: Certification[] = [
  {
    name: 'Azure Fundamentals',
    issuer: 'Azure',
    code: 'AZ-900',
    url: 'https://learn.microsoft.com/en-us/certifications/azure-fundamentals/',
  },
  {
    name: 'Microsoft Azure',
    issuer: 'Azure',
    code: 'AB-730',
    url: 'https://drive.google.com/file/d/1yM9CzhWYl_S8sjg6kr2W-TmbZ7m1CL__/view',
  },
  {
    name: 'Microsoft Azure',
    issuer: 'Azure',
    code: 'AZ-901',
    url: 'https://drive.google.com/file/d/1qPe_JwhZGPRNbkdfUrhzkNzjSe63KZOc/view',
  },
  {
    name: 'GitHub Copilot',
    issuer: 'GitHub',
    code: 'GH-300',
    url: 'https://drive.google.com/file/d/1X8dulrR0psAnK1UEDAHT2kNP0A6T_9m1/view',
  },
  {
    name: 'GitHub Foundations',
    issuer: 'GitHub',
    code: 'GH-900',
    url: 'https://drive.google.com/file/d/1OzJsoCMmHUkxPR1hkSnMiL3gCVgq8Can/view',
  },
]
