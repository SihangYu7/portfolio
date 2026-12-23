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
    date: '2026-01',
    text: 'Working through [CS146S, The Modern Software Developer](https://themodernsoftware.dev/).',
  },
  {
    date: '2025-12-31',
    text: 'Graduated from [Aalto University](https://www.aalto.fi/en) with an MSc in Information Networks, with honors.',
  },
  {
    date: '2025-10-17',
    text: 'Released v6.0 of the [LCD + AI prototype](https://interactive-prototype-v6.vercel.app).',
  },
];

export const research = [
  {
    venue: 'Aalto University · MSc thesis',
    title: 'Exploring Human-AI Interaction in Low-Code Development',
    href: '',
    description:
      'Design and evaluation of interactive prompt guidance for citizen developers: how an interface can help people without a programming background ask an AI assistant for what they need.',
    tags: ['Human-AI interaction', 'Low-code', 'Prompt guidance'],
    links: [],
  },
  {
    venue: 'Research prototype · 2025',
    title: 'LCD + AI Prototype',
    href: 'https://interactive-prototype-v6.vercel.app',
    description:
      'An interactive low-code builder with an AI assistant beside the canvas, made to study low-code development with AI, metacognition and human-AI interaction. Includes a quick prompting guide and a drag-and-drop canvas with live preview.',
    tags: ['React', 'TypeScript', 'Ollama', 'Metacognition'],
    links: [
      { label: 'Demo', href: 'https://interactive-prototype-v6.vercel.app' },
      { label: 'Code', href: 'https://github.com/SihangYu7/LCD-AI-Prototype' },
    ],
  },
];

export const building = [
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
    year: '2025',
    title: 'F1 Team Memory',
    kind: 'Course project',
    description: 'A memory game with Formula 1 teams, built in Flutter with the Flame engine.',
    links: [{ label: 'Play', href: 'https://project2memory.web.app/' }],
  },
  {
    year: '2025',
    title: 'Max Verstappen F1 Quiz',
    kind: 'Course project',
    description: 'A device-agnostic quiz app in Flutter and Dart that adapts to phone, tablet and desktop.',
    links: [{ label: 'Play', href: 'https://project1max-3c8ef.web.app/' }],
  },
];

export const about = {
  words: ['Engineer.', 'Builder.', 'Learner.'],
  text: 'I am interested in practical AI and in using it to deliver value to society. I stay open-minded and keep learning new tools.',
  skills: [
    { label: 'AI / LLM', items: ['LangChain', 'OpenAI SDK', 'Prompt chaining', 'Claude Code', 'Codex'] },
    { label: 'Backend', items: ['Python', 'Flask', 'SQLAlchemy', 'REST APIs', 'JWT'] },
    { label: 'Data', items: ['SQL', 'Databricks SQL', 'Supabase Postgres'] },
    { label: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Flutter', 'Dart'] },
    { label: 'DevOps', items: ['Docker', 'Railway', 'Vercel'] },
  ],
  interests: [],
};
