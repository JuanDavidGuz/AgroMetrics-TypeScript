// ─── Types ───────────────────────────────────────────────────────────────────

export interface Source {
  id: number;
  name: string;
  entity: string;
  description: string;
  url: string;
  format: string;
  color: string;
}

export interface DashboardEntry {
  name: string;
  title: string;
  description: string;
  powerBiUrl: string;
  icon: string;
  stat: string;
}

// ─── Fuentes compartidas por todos los tableros ───────────────────────────────

export const sharedSources: Source[] = [
  {
    id: 1,
    name: "SIPSA — Precios y abastecimiento",
    entity: "DANE · Sistema de Información de Precios",
    description:
      "Precios semanales promedio pagados al productor en centrales mayoristas y minoristas de Colombia, disponibles desde la semana 15 de 2012.",
    url: "https://www.dane.gov.co/index.php/estadisticas-por-tema/agropecuario/sistema-de-informacion-de-precios-sipsa",
    format: "XLSX",
    color: "#1a3d2b",
  },
  {
    id: 2,
    name: "Comercio exterior — Legiscomex",
    entity: "DIAN · Legiscomex",
    description:
      "Base de datos con estadísticas de ocho subpartidas arancelarias desde el año 2009 hasta la fecha.",
    url: "https://www.legiscomex.com/",
    format: "XLSX",
    color: "#2d6a4f",
  },
  {
    id: 3,
    name: "EVA — Evaluaciones agropecuarias municipales",
    entity: "UPRA · Ministerio de Agricultura",
    description:
      "Área sembrada, producción y rendimiento por cultivo y municipio a nivel nacional.",
    url: "https://www.upra.gov.co/web/guest/evaluaciones-agropecuarias-municipales-eva",
    format: "XLSX",
    color: "#3a5a8a",
  },
  {
    id: 4,
    name: "Deserción escolar — DPTOS productores de papa",
    entity: "MEN · Ministerio de Educación Nacional",
    description:
      "Tasa de deserción escolar en departamentos productores de papa como indicador socioeconómico complementario.",
    url: "https://www.mineducacion.gov.co/",
    format: "XLSX",
    color: "#7a3a2a",
  },
];

// ─── Configuración de cada tablero ───────────────────────────────────────────

export const dashboardData: Record<string, DashboardEntry> = {
  "precios-diarios": {
    name: "Análisis por departamento",
    title: "Análisis productos agrícolas por departamento",
    description:
      "Visualización de productos agrícolas por departamento, con área de cultivo, producción y rendimiento.",
    powerBiUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiZWY0YTQ4N2EtOWI2Zi00YTQ2LWFkZTItZDlmODE0NTE1ZDQxIiwidCI6IjY5M2NiZWEwLTRlZjktNDI1NC04OTc3LTc2ZTA1Y2I1ZjU1NiIsImMiOjR9&pageName=2724a70cc66cfc03dba0",
    icon: "📈",
    stat: "Actualización diaria",
  },
  abastecimiento: {
    name: "Productos agrícolas",
    title: "Análisis integral de productos agrícolas",
    description:
      "Precios diarios, tendencias de abastecimiento, comercio exterior y costos de producción para la papa en Colombia.",
    powerBiUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiZWY0YTQ4N2EtOWI2Zi00YTQ2LWFkZTItZDlmODE0NTE1ZDQxIiwidCI6IjY5M2NiZWEwLTRlZjktNDI1NC04OTc3LTc2ZTA1Y2I1ZjU1NiIsImMiOjR9",
    icon: "🌾",
    stat: "Mercado nacional",
  },
  "comercio-exterior": {
    name: "Estudio por municipio",
    title: "Análisis de comercio por municipio",
    description:
      "Visualización de comercio por municipio con balanza comercial.",
    powerBiUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiZWY0YTQ4N2EtOWI2Zi00YTQ2LWFkZTItZDlmODE0NTE1ZDQxIiwidCI6IjY5M2NiZWEwLTRlZjktNDI1NC04OTc3LTc2ZTA1Y2I1ZjU1NiIsImMiOjR9&pageName=5c3da758849225e80482",
    icon: "🌍",
    stat: "Cobertura internacional",
  },
  "costos-produccion": {
    name: "Tendencias por región",
    title: "Análisis de tendencias de cultivo por región",
    description:
      "Tendencias de cultivo por región con costos de producción y rentabilidad.",
    powerBiUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiZWY0YTQ4N2EtOWI2Zi00YTQ2LWFkZTItZDlmODE0NTE1ZDQxIiwidCI6IjY5M2NiZWEwLTRlZjktNDI1NC04OTc3LTc2ZTA1Y2I1ZjU1NiIsImMiOjR9&pageName=05cd401fc5aea6915d43",
    icon: "🧮",
    stat: "Por región",
  },
};
