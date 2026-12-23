// All page copy lives here. Edit this file to update the site.
// An empty list hides its block, so nothing half-finished shows up on the page.

export const profile = {
  first: 'Sihang',
  last: 'Yu',
  chineseName: '',
  greeting: "Hi, I'm",
  bio: [
    'Building **AI agents and full-stack apps** in Espoo, Finland.',
    'Turning practical AI into things people can use.',
  ],
  description:
    'Sihang Yu builds AI agents and full-stack web apps in Espoo, Finland. MSc in Information Networks, Aalto University.',
};

// Add { label: 'CV', href: 'cv.pdf' } once public/cv.pdf exists.
export const links = [
  { label: 'GitHub', href: 'https://github.com/SihangYu7' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sihang-yu/' },
  { label: 'Email', href: 'mailto:sihang.yu1@gmail.com' },
];

// `text` accepts [label](url) links.
export const recent = [
  {
    date: '2026-01-29',
    text: 'Put the [Sales Insights Agent](https://sales-insights-agent.vercel.app) online.',
  },
  {
    date: '2025-12-31',
    text: 'Graduated from [Aalto University](https://www.aalto.fi/en) with an MSc in Information Networks, with honours.',
  },
  {
    date: '2025-05',
    text: 'Started as a research assistant and thesis worker at Aalto University, studying how people build software with AI.',
  },
  {
    date: '2024',
    text: 'Won 2nd place in the Sitra challenge at [Junction](https://www.hackjunction.com/) 2024 with EyeDentity.',
  },
  {
    date: '2023',
    text: 'Won 3rd place in the Veikkaus challenge at Junction 2023 with a WebGPU particle simulation.',
  },
];

export const research = [
  {
    venue: "Aalto University · Master's thesis, 2025",
    title: 'Exploring Human-AI Interaction in Low-Code Development',
    href: 'https://www.finna.fi/Record/aaltodoc.123456789_142226',
    description:
      'I built an interactive prompt guide for a low-code development tool and refined it through scenario walkthroughs and pilot sessions. A think-aloud study then showed four interaction patterns, based on prompt quality and on whether people explored the interface or asked the AI for help first.',
    tags: ['React', 'TypeScript', 'Llama 3', 'Ollama', 'Think-aloud study'],
    stats: [
      { value: '12', label: 'study participants' },
      { value: '4', label: 'interaction patterns' },
    ],
    links: [
      { label: 'Thesis', href: 'https://www.finna.fi/Record/aaltodoc.123456789_142226' },
      { label: 'Demo', href: 'https://interactive-prototype-v6.vercel.app' },
      { label: 'Code', href: 'https://github.com/SihangYu7/LCD-AI-Prototype' },
    ],
  },
  {
    venue: 'Aalto University · Spring 2025',
    title: 'Research Project with Hetki',
    href: '',
    description:
      'In a team of three, I designed surveys, interviewed HR staff and executives, and coded the transcripts.',
    tags: ['Survey design', 'Interviews', 'Qualitative coding'],
    links: [],
  },
  {
    venue: 'Aalto Career Design Lab · Autumn 2024',
    title: 'Societal Design Project',
    href: '',
    description:
      'I designed an MVP to engage chemical engineering students, using interviews and Lean Startup methods.',
    tags: ['User interviews', 'Lean Startup', 'MVP design'],
    links: [],
  },
];

export const building = [
  {
    year: '2026',
    title: 'KamaClaude',
    kind: 'AI agent',
    description:
      'A local multi-agent coding assistant. A Python daemon keeps coding tasks running after the terminal client disconnects, and streams responses and tool calls back with their arguments, duration and errors.',
    links: [],
  },
  {
    year: '2026',
    title: 'FlowPay',
    kind: 'AI agent',
    description:
      'Agentic RAG for payment support. Given a payment ID, the agent checks notification rules and traces failed deliveries through event records and logs, asks for missing details, and picks up interrupted investigations where they stopped.',
    links: [],
  },
  {
    year: '2026',
    title: 'Sales Insights Agent',
    kind: 'AI agent',
    description:
      'Ask a sales question in plain English and get an answer from the database. A LangChain agent writes and validates the SQL, with a React dashboard and a Flask API around it.',
    links: [
      { label: 'Demo', href: 'https://sales-insights-agent.vercel.app' },
      { label: 'Code', href: 'https://github.com/SihangYu7/sales-insights-agent' },
    ],
  },
  {
    year: '2024',
    title: 'EyeDentity',
    kind: 'Hackathon',
    description:
      'A gaze-tracking plugin that verifies human participation and tracks progress in online voting. I was product manager in a team of three. 2nd place, Sitra challenge, Junction 2024.',
    links: [
      { label: 'Demo', href: 'https://eyedentity-hazel.vercel.app' },
      { label: 'Code', href: 'https://github.com/James-Leste/eyedentity' },
    ],
  },
  {
    year: '2023',
    title: 'WebGPU Particle Simulation',
    kind: 'Hackathon',
    description:
      'An interactive particle simulation. As product manager in a team of two, I defined its performance benchmarks. 3rd place, Veikkaus challenge, and top five overall at Junction 2023.',
    links: [
      { label: 'Demo', href: 'https://iqiz.dev/webgpu-particle-simulator/' },
      { label: 'Code', href: 'https://github.com/James-Leste/webgpu-particle-simulator' },
    ],
  },
];

export const about = {
  words: ['Engineer.', 'Builder.', 'Learner.'],
  text: 'I am interested in practical AI and in using it to deliver value to society. I started in mechanical engineering, learned C at Hive Helsinki, and now build AI agents.',
  education: [
    { label: '2024 – 2025', text: 'MSc in Information Networks, Aalto University. Major in Software Engineering and Architectures, minor in Computer Science.' },
    { label: '2024', text: 'Hive Helsinki, peer-to-peer software development programme.' },
    { label: '2023 – 2024', text: "Master's studies in Mechanical Engineering, Aalto University, before transferring to Information Networks." },
    { label: '2017 – 2021', text: 'BEng (Hons) in Mechanical Engineering, University of Nottingham, Ningbo and UK campuses.' },
  ],
  skills: [
    { label: 'Agents', text: 'Function calling, agentic RAG, MCP, LangChain, Claude API, OpenAI-compatible APIs, Ollama' },
    { label: 'Backend', text: 'Python, C, FastAPI, Flask, asyncio, Pydantic' },
    { label: 'Data', text: 'SQL, PostgreSQL, pgvector, SQLite, Databricks SQL' },
    { label: 'Frontend', text: 'TypeScript, JavaScript, React, server-sent events' },
    { label: 'Tools', text: 'Git, Docker Compose, Unix, Vercel, Railway' },
  ],
  interests: [],
};
