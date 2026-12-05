export const profile = {
  name: 'Ankush Pramanik',
  role: 'AI Engineer',
  resumeFile: 'Ankush_Pramanik_Resume.pdf',
  summary: 'I build GenAI applications with LLM workflows, chatbots, retrieval-augmented generation, and AI agents.',
  backend: 'I integrate these systems into Python and Java backends using FastAPI and Spring AI.',
  contactInvitation: 'Get in touch to discuss AI engineering, projects, or collaboration.',
} as const;

export const resumeUrl = `/${profile.resumeFile}`;

export const experience = [
  {
    company: 'Search Precise Consultancy',
    role: 'AI Engineer',
    employment: 'Full-time',
    period: 'Jul 2026 – Present',
    location: 'Gurugram, India',
    highlights: [
      'Led prompt engineering for a patent transformation workflow and built the AI harness that fills in patent details automatically.',
      'Designed the patent document chunking strategy and built a web interface with a chatbot.',
    ],
  },
  {
    company: 'Ginclair',
    role: 'AI/ML Engineer',
    employment: 'Full-time',
    period: 'Jul 2026 – Present',
    location: 'Bengaluru, India (Remote)',
    highlights: [
      'Builds an AI learning platform end to end, from embeddings and text processing to backend integration.',
      'Created the platform website and its AI chatbot.',
    ],
  },
  {
    company: 'Capgemini',
    role: 'AI Java Backend Intern',
    employment: 'Internship',
    period: 'Jan 2026 – May 2026',
    location: 'Onsite',
    highlights: [
      'Built Java 17 and Spring Boot microservices with Spring Security, PostgreSQL and pgvector during the backend training program.',
      'Built document extraction pipelines with Spring AI and structured output validation. Used Docker, GitHub Actions and Postman for delivery and verification.',
    ],
  },
] as const;

export const experienceSummary = experience.map(({ company, role, employment, period, location, highlights }) =>
  `**${company}** — ${role} (${employment})\n${period} · ${location}\n${highlights.map(highlight => `- ${highlight}`).join('\n')}`
).join('\n\n');

export const jarvis = {
  title: 'Jarvis',
  description: 'An agentic AI workspace that routes requests to hybrid retrieval, web search, data analysis, memory, and utility tools.',
  demoLink: 'https://jarvis-vber.onrender.com/',
  repoLink: 'https://github.com/pramanikankush/Jarvis',
} as const;
