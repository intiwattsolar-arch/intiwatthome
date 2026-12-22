import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE_URL = "https://www.intiwatt.com";
const DEFAULT_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/25mItUMaxmNs9Dvc69h6YebfHE83/social-images/social-1772119247129-ChatGPT_Image_26_feb_2026,_12_20_30.webp";

type RouteSeo = {
  title: string;
  description: string;
  noindex?: boolean;
};

const SEO_MAP: Record<string, RouteSeo> = {
  "/": {
    title: "IntiWatt · Eficiencia Energética y Energía Solar",
    description:
      "Empresa argentina de eficiencia energética y soluciones fotovoltaicas. Analizamos su consumo antes de proponer una solución. Cobertura en Santiago del Estero, Tucumán y Córdoba.",
  },
  "/residencial": {
    title: "Energía Solar Residencial | IntiWatt",
    description:
      "Soluciones fotovoltaicas para viviendas en Santiago del Estero, Tucumán y Córdoba. Evaluamos el consumo real de su hogar antes de proponer cualquier equipo.",
  },
  "/comercios-e-industrias": {
    title: "Energía Solar para Comercios e Industrias | IntiWatt",
    description:
      "Sistemas fotovoltaicos, almacenamiento y eficiencia energética para comercios e industrias. Dimensionamiento según consumo real y viabilidad económica.",
  },
  "/metodologia": {
    title: "Metodología de Trabajo en Proyectos Solares | IntiWatt",
    description:
      "Proceso técnico ordenado: entender el consumo, analizar el sitio, dimensionar y evaluar la inversión antes de recomendar equipos.",
  },
  "/obras": {
    title: "Obras y Proyectos Fotovoltaicos | IntiWatt",
    description:
      "Proyectos e instalaciones solares realizados por IntiWatt en el NOA y Córdoba. Avances técnicos y trabajos en terreno.",
  },
  "/calculadora": {
    title: "Calculadora Solar Residencial | IntiWatt",
    description:
      "Herramienta de orientación inicial para estimar el potencial solar de su vivienda. El dimensionamiento definitivo requiere análisis de consumo y sitio.",
  },
  "/nosotros": {
    title: "Sobre IntiWatt | Ingeniería Fotovoltaica",
    description:
      "Empresa argentina especializada en eficiencia energética y soluciones fotovoltaicas, con formación en el IES-UPM y experiencia en España y Argentina.",
  },
  "/ecosistema": {
    title: "Ecosistema IntiWatt | Solar, AgroSolar y BiPV",
    description:
      "Explorá nuestros entornos especializados: calculadora residencial, AgroSolar para el campo y BiPV para arquitectura fotovoltaica.",
  },
  "/contacto": {
    title: "Contacto | IntiWatt Energía Solar",
    description:
      "Escribinos por WhatsApp o formulario para evaluar su proyecto solar residencial, comercial o industrial en Santiago del Estero, Tucumán o Córdoba.",
  },
  "/energyear-argentina-2026": {
    title: "Energyear Argentina 2026 | Participación de IntiWatt",
    description:
      "César Rodríguez Juárez, director técnico de IntiWatt, participó en el panel de autoconsumo y energía solar en Energyear Argentina 2026.",
  },
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalizePath(pathname);
    const seo = SEO_MAP[path];

    if (!seo) {
      document.title = "Página no encontrada | IntiWatt";
      upsertMeta("name", "description", "La página solicitada no existe en IntiWatt.");
      upsertMeta("name", "robots", "noindex, follow");
      return;
    }

    const canonical = `${BASE_URL}${path === "/" ? "/" : path}`;

    document.title = seo.title;

    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "robots", "index, follow");

    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:image", DEFAULT_IMAGE);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", DEFAULT_IMAGE);

    upsertCanonical(canonical);
  }, [pathname]);

  return null;
};

export default SeoManager;
