---
title: "Agente IA WhatsApp — Agencia de Viajes"
client: "Alevia Travels"
description: "Sistema conversacional impulsado por GPT-4 integrado en WhatsApp Business. Atiende, cualifica y agenda consultas de viaje de forma completamente automática, 24 horas al día."
architecture:
  - "Cliente envía mensaje a WhatsApp Business"
  - "Webhook dispara flujo en n8n"
  - "GPT-4 procesa intención y contexto del viaje"
  - "Agente solicita datos clave (destino, fechas, presupuesto, viajeros)"
  - "Cualifica el lead y clasifica urgencia"
  - "Agenda llamada con comercial en Calendly o deriva a humano"
  - "Notificación al equipo con resumen del lead"
technologies: ["OpenAI GPT-4", "WhatsApp Business API", "n8n", "Calendly API", "Notion", "Make"]
metrics:
  - value: "68%"
    label: "Consultas resueltas sin agente humano"
    trend: "up"
  - value: "<90s"
    label: "Tiempo medio de respuesta"
    trend: "up"
  - value: "+40%"
    label: "Tasa de conversión de leads"
    trend: "up"
tags: ["WhatsApp", "GPT-4", "Automatización", "Ventas", "n8n"]
order: 1
---

Sistema de atención automatizada que permite a la agencia atender consultas de viaje en cualquier horario, cualificar el interés del cliente y preparar la información antes de que el comercial intervenga — multiplicando la capacidad de ventas sin añadir personal.
