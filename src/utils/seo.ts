export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
}

const defaults = {
  title: 'Alejandro Morales · Ingeniero de Sistemas · SEO, IA y Desarrollo Web',
  description:
    'Ingeniero de Sistemas especializado en desarrollo web, SEO técnico, automatización e inteligencia artificial aplicada al negocio. Proyectos con impacto medible.',
  image: '/og-image.jpg',
  url: 'https://alejandro-morales.es',
};

export function buildSEO(props: SEOProps = {}) {
  return {
    title: props.title ?? defaults.title,
    description: props.description ?? defaults.description,
    image: props.image ?? defaults.image,
    url: props.url ?? defaults.url,
    type: props.type ?? 'website',
  };
}

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Alejandro Morales',
  jobTitle: 'Ingeniero de Sistemas',
  description:
    'Especializado en desarrollo web, SEO técnico, automatización e inteligencia artificial aplicada al negocio.',
  url: 'https://alejandro-morales.es',
  email: 'alejandroaml0528@gmail.com',
  knowsAbout: [
    'Desarrollo Web',
    'SEO Técnico',
    'SEO para IA',
    'Automatización de procesos',
    'Agentes de Inteligencia Artificial',
    'Captación Digital',
    'Optimización Web',
  ],
};
