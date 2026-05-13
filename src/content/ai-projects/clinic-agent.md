---
title: "Agente IA de Ventas — Clínica Estética"
client: "Clínica Esmera"
description: "Agente conversacional integrado en web y email que cualifica consultas de tratamientos estéticos, resuelve dudas frecuentes y agenda citas directamente en el calendario del centro."
architecture:
  - "Paciente envía consulta desde formulario web o email"
  - "Agente Claude (Anthropic) analiza el tratamiento de interés"
  - "Responde con información clínica precisa y precios orientativos"
  - "Cualifica: urgencia, presupuesto, disponibilidad"
  - "Propone slots disponibles desde Cal.com"
  - "Agenda la cita y envía confirmación automática"
  - "Registra el lead en Notion CRM con etiquetas de tratamiento"
technologies: ["Claude API (Anthropic)", "Cal.com API", "Zapier", "Notion", "Resend", "TypeScript"]
metrics:
  - value: "73%"
    label: "Citas agendadas sin intervención humana"
    trend: "up"
  - value: "0 min"
    label: "Tiempo de respuesta fuera de horario"
    trend: "up"
  - value: "+55%"
    label: "Incremento de citas en horario no laboral"
    trend: "up"
tags: ["Claude API", "Salud", "Automatización", "CRM", "Agendamiento"]
order: 2
---

Sistema de ventas automatizado que atiende consultas de la clínica fuera del horario laboral, cualifica el interés del paciente y agenda citas directamente en el calendario — convirtiendo leads fríos en citas confirmadas sin necesidad de intervención del equipo.
