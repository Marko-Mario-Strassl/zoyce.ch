# WordPress ACF Setup

Diese Datei beschreibt die Collections (ACF Field Groups), Feldtypen und Endpunkte, damit die Next.js 15 / Shadcn App den Content 1:1 über die WordPress REST-API laden kann. Alle Felder sollten als **Feldgruppe** auf der Seite "Startseite" (Slug: `home`) angelegt werden. Aktiviere in ACF die REST-API für jede Gruppe.

## API Basis
- **Base URL (Env):** `WORDPRESS_BASE_URL=https://deine-domain.tld`
- **Endpunkt für Seite:** `/wp-json/acf/v3/pages/home`
- **ACF REST aktivieren:** ACF > Einstellungen > REST-API aktivieren, Feldgruppen auf der Seite „Startseite" zuweisen.

## Feldgruppen & Felder
### 1. SEO
Feldgruppe "SEO"
- `seo_title` (Text) – optional, Titel-Override
- `seo_description` (Textarea) – Meta Description

### 2. Hero
Feldgruppe "Hero"
- `hero_title` (Text) – Überschrift
- `hero_subtitle` (Textarea) – Unterzeile
- `hero_cta_label` (Text)
- `hero_cta_href` (URL oder Text)
- `hero_secondary_cta_label` (Text, optional)
- `hero_secondary_cta_href` (URL oder Text, optional)
- `hero_highlight` (Text, optional)

### 3. Services (Repeater)
Feldgruppe "Services"
- Repeater `services`
  - `title` (Text)
  - `description` (Textarea)
  - `icon` (Text, z. B. `monitor`, `workflow`, `database` — siehe `components/icon.tsx` für Mapping)
  - `link_label` (Text, optional)
  - `link_href` (URL/Text, optional)

### 4. Features (Repeater)
Feldgruppe "Features"
- Repeater `features`
  - `eyebrow` (Text, optional)
  - `title` (Text)
  - `description` (Textarea)
  - `bullet_points` (Repeater)
    - `point` (Text)

### 5. Testimonials (Repeater)
Feldgruppe "Testimonials"
- Repeater `testimonials`
  - `quote` (Textarea)
  - `author` (Text)
  - `role` (Text, optional)

### 6. Kontakt
Feldgruppe "Kontakt"
- `contact_title` (Text)
- `contact_description` (Textarea)
- `contact_email` (Email)
- `contact_phone` (Text, optional)
- `contact_action_label` (Text, optional)

## Beispiel-JSON Struktur (ACF Response)
```json
{
  "seo": {"title": "Zoyce Digitalagentur", "description": "..."},
  "hero": {
    "title": "Digitale Lösungen",
    "subtitle": "...",
    "ctaLabel": "Projekt anfragen",
    "ctaHref": "#kontakt",
    "secondaryCtaLabel": "Unsere Leistungen",
    "secondaryCtaHref": "#leistungen",
    "highlight": "Headless WordPress"
  },
  "services": [
    {"title": "Webseiten", "description": "...", "icon": "monitor", "linkLabel": "Mehr", "linkHref": "#"}
  ],
  "features": [
    {"eyebrow": "Headless", "title": "Trennung", "description": "...", "bulletPoints": ["ACF", "REST"]}
  ],
  "testimonials": [
    {"quote": "...", "author": "...", "role": "..."}
  ],
  "contact": {
    "title": "Bereit?",
    "description": "...",
    "email": "hello@zoyce.ch",
    "phone": "+41...",
    "actionLabel": "Kontakt aufnehmen"
  }
}
```

## Fetch-Logik in Next.js
- `WORDPRESS_BASE_URL` in `.env.local` setzen.
- `lib/wp-client.ts` nutzt `fetch` gegen `/wp-json/acf/v3/pages/home` und liefert das Objekt in der Struktur oben.
- Falls der Request fehlschlägt, wird ein Fallback in `fallbackPageData` gerendert (siehe `lib/wp-client.ts`).

## Hinweise zur 1:1 Übernahme
- Farben und Abstände stammen aus `app/globals.css` und `tailwind.config.ts` (Shadcn Theme).
- Erweitere `components/icon.tsx`, wenn weitere Icon-Namen aus ACF kommen sollen.
- Für weitere Seiten: neue Feldgruppen im selben Schema anlegen und `getPageData` duplizieren.
