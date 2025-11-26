import type { PageData } from "./utils";

const DEFAULT_BASE_URL = process.env.WORDPRESS_BASE_URL;
const WP_TIMEOUT = 8000;

type WpResponse<T> = {
  data?: T;
};

async function fetchJson<T>(path: string): Promise<T | null> {
  if (!DEFAULT_BASE_URL) return null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WP_TIMEOUT);
  try {
    const res = await fetch(`${DEFAULT_BASE_URL}${path}`, {
      cache: "no-store",
      headers: {
        Accept: "application/json"
      },
      signal: controller.signal
    });
    if (!res.ok) return null;
    const json = (await res.json()) as WpResponse<T> | T;
    return (json as WpResponse<T>).data ?? (json as T);
  } catch (error) {
    console.error("WP fetch failed", error);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function getPageData(): Promise<PageData | null> {
  const data = await fetchJson<PageData>("/wp-json/acf/v3/pages/home");
  return data;
}

export const fallbackPageData: PageData = {
  seo: {
    title: "Zoyce Digitalagentur",
    description:
      "Digitale Produkte, Webseiten und Automationen mit modernen Frameworks und WordPress CMS."
  },
  hero: {
    title: "Digitale Lösungen, die Ergebnisse liefern",
    subtitle:
      "Diese Vorlage nutzt WordPress ACF + REST API. Ersetze alle Inhalte mit deinen Daten, um die originale zoyce.ch Seite 1:1 zu spiegeln.",
    ctaLabel: "Projekt anfragen",
    ctaHref: "#kontakt",
    secondaryCtaLabel: "Unsere Leistungen",
    secondaryCtaHref: "#leistungen",
    highlight: "100% Headless Next.js 15 + WP"
  },
  services: [
    {
      title: "Webseiten & Landingpages",
      description: "Schnelle, barrierearme Seiten mit Next.js 15, Tailwind und Shadcn UI.",
      icon: "monitor",
      linkLabel: "Mehr erfahren",
      linkHref: "#leistungen"
    },
    {
      title: "Automationen",
      description: "No-Code & Custom Stacks, die Prozesse verbinden und Leads konvertieren.",
      icon: "workflow",
      linkLabel: "Use Cases",
      linkHref: "#features"
    },
    {
      title: "WordPress Headless",
      description: "ACF Felder + REST API für redaktionelle Kontrolle bei maximaler Performance.",
      icon: "database",
      linkLabel: "CMS Setup",
      linkHref: "#wordpress"
    }
  ],
  testimonials: [
    {
      quote: "Die Zusammenarbeit war pragmatisch, schnell und immer lösungsorientiert.",
      author: "Zufriedener Kunde",
      role: "CEO, Beispiel AG"
    },
    {
      quote: "Das Team hat unser bestehendes WordPress sauber an die neue Frontend-Architektur angebunden.",
      author: "Marketing Lead",
      role: "Head of Marketing"
    }
  ],
  features: [
    {
      eyebrow: "Headless Architektur",
      title: "Trennung von Content & Frontend",
      description:
        "Alle Inhalte werden per WordPress REST API geliefert und in statischen React Server Components gerendert.",
      bulletPoints: [
        "ACF Collections definieren das Content-Model",
        "ISR oder SSR je nach Bedarf",
        "SEO-Metadaten direkt aus WP"
      ]
    },
    {
      eyebrow: "Design System",
      title: "Shadcn UI + Tailwind",
      description: "Konsistente Komponentenbibliothek mit Tokens, Varianten und Motion.",
      bulletPoints: [
        "Buttons, Cards, Badges, CTA Blöcke",
        "Farben entsprechen dem zoyce.ch Look",
        "Einfache Erweiterung für weitere Seiten"
      ]
    }
  ],
  contact: {
    title: "Bereit für das nächste Projekt?",
    description: "Sende uns eine Nachricht oder buche direkt einen Call.",
    email: "hello@zoyce.ch",
    phone: "+41 00 000 00 00",
    actionLabel: "Kontakt aufnehmen"
  }
};
