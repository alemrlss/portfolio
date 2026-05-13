export interface Service {
  number: string;
  title: string;
  description: string;
  result: string;
  icon: string;
}

export const services: Service[] = [
  {
    number: '01',
    title: 'Desarrollo Web',
    description:
      'Páginas web y aplicaciones de alto rendimiento construidas con tecnología moderna. Diseño cuidado, código limpio y experiencias que atraen clientes y generan resultados.',
    result: 'Tu página web lista para atraer y convertir',
    icon: 'code',
  },
  {
    number: '02',
    title: 'SEO Técnico',
    description:
      'Auditorías de arquitectura, optimización de Core Web Vitals, estructura semántica y estrategia de contenido orientada a posicionamiento orgánico sostenible.',
    result: 'Tráfico orgánico que crece sin pagar por clic',
    icon: 'search',
  },
  {
    number: '03',
    title: 'SEO para IA',
    description:
      'Optimización de contenido y estructura para aparecer en respuestas de ChatGPT, Perplexity y Gemini. El canal de visibilidad que la mayoría todavía ignora.',
    result: 'Visibilidad en motores de IA generativa',
    icon: 'sparkles',
  },
  {
    number: '04',
    title: 'Automatización',
    description:
      'Diseño e implementación de flujos automatizados con n8n, Make y Zapier. Eliminación de tareas manuales repetitivas y procesos que escalan sin agregar personal.',
    result: 'Horas recuperadas por semana, procesos que escalan',
    icon: 'workflow',
  },
  {
    number: '05',
    title: 'Agentes IA',
    description:
      'Sistemas conversacionales impulsados por modelos de lenguaje que atienden, califican y convierten clientes de forma autónoma. Integración con WhatsApp, correo y CRM.',
    result: 'Clientes atendidos sin intervención manual',
    icon: 'bot',
  },
  {
    number: '06',
    title: 'Captación Digital',
    description:
      'Estrategias de adquisición digital basadas en datos: optimización de embudos, páginas de aterrizaje de alta conversión y análisis de comportamiento de usuarios.',
    result: 'Oportunidades de negocio con intención real',
    icon: 'target',
  },
  {
    number: '07',
    title: 'Optimización Web',
    description:
      'Auditorías técnicas completas, mejora de velocidad de carga, accesibilidad y mantenimiento preventivo. Rendimiento que tanto Google como los usuarios valoran.',
    result: 'Score Lighthouse 90+ y experiencia fluida',
    icon: 'zap',
  },
];
