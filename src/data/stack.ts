export interface StackItem {
  name: string;
  category: string;
}

export interface StackGroup {
  category: string;
  items: string[];
}

export const stackGroups: StackGroup[] = [
  {
    category: 'Frontend',
    items: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Python', 'REST APIs', 'GraphQL', 'Webhooks'],
  },
  {
    category: 'IA & LLMs',
    items: ['OpenAI GPT-4', 'Claude (Anthropic)', 'LangChain', 'Llama', 'Prompt Engineering'],
  },
  {
    category: 'Automatización',
    items: ['n8n', 'Make (Integromat)', 'Zapier', 'Airtable', 'Notion API'],
  },
  {
    category: 'SEO & Analytics',
    items: ['Google Search Console', 'Screaming Frog', 'Ahrefs', 'GA4', 'Plausible'],
  },
  {
    category: 'Deploy & DevOps',
    items: ['Vercel', 'Netlify', 'Cloudflare', 'GitHub Actions', 'Docker'],
  },
  {
    category: 'Performance',
    items: ['Core Web Vitals', 'Lighthouse', 'PageSpeed Insights', 'WebPageTest'],
  },
];
