import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getIcon } from "@/components/icon";
import { fallbackPageData, getPageData } from "@/lib/wp-client";
import type { FeatureBlock, ServiceItem, Testimonial } from "@/lib/utils";

async function Hero() {
  const data = (await getPageData()) ?? fallbackPageData;
  const hero = data.hero;
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 md:px-10">
        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-primary">
          <Badge>{hero.highlight ?? "Headless WordPress"}</Badge>
          <span className="text-muted-foreground">Next.js 15 + Shadcn</span>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.2fr,1fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
              {hero.title}
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">{hero.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <a href={hero.ctaHref}>{hero.ctaLabel}</a>
              </Button>
              {hero.secondaryCtaHref && hero.secondaryCtaLabel ? (
                <Button size="lg" variant="secondary" asChild>
                  <a href={hero.secondaryCtaHref}>{hero.secondaryCtaLabel}</a>
                </Button>
              ) : null}
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-gradient-to-br from-white to-secondary/40 p-8 shadow-brand">
            <div className="space-y-4 text-slate-800">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Projekt-Stack</p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>• Inhalte kommen aus der WordPress REST API (ACF Felder)</li>
                <li>• Next.js 15 App Router & React Server Components</li>
                <li>• Shadcn UI mit Tailwind Theme entsprechend zoyce.ch</li>
                <li>• Austauschbare Content-Modelle für Services, Features, Testimonials</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ item }: { item: ServiceItem }) {
  const Icon = getIcon(item.icon);
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          {Icon ? (
            <span className="rounded-full bg-secondary p-2 text-primary">
              <Icon className="h-5 w-5" />
            </span>
          ) : null}
          <CardTitle>{item.title}</CardTitle>
        </div>
        <CardDescription>{item.description}</CardDescription>
      </CardHeader>
      {(item.linkHref || item.linkLabel) && (
        <CardContent className="pt-0">
          <Button variant="link" asChild className="px-0 text-primary">
            <a href={item.linkHref ?? "#"}>{item.linkLabel ?? "Mehr erfahren"}</a>
          </Button>
        </CardContent>
      )}
    </Card>
  );
}

function FeatureCard({ feature }: { feature: FeatureBlock }) {
  return (
    <Card className="h-full">
      <CardHeader>
        {feature.eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{feature.eyebrow}</p>
        )}
        <CardTitle className="text-xl">{feature.title}</CardTitle>
        <CardDescription>{feature.description}</CardDescription>
      </CardHeader>
      {feature.bulletPoints?.length ? (
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          {feature.bulletPoints.map((point) => (
            <div key={point} className="flex gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
              <span>{point}</span>
            </div>
          ))}
        </CardContent>
      ) : null}
    </Card>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="h-full">
      <CardContent className="space-y-4 pt-6 text-slate-800">
        <p className="text-lg font-semibold leading-relaxed">“{testimonial.quote}”</p>
        <div>
          <p className="text-sm font-semibold">{testimonial.author}</p>
          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default async function Page() {
  const data = (await getPageData()) ?? fallbackPageData;
  const { services, testimonials, features, contact } = data;

  return (
    <main className="flex min-h-screen flex-col bg-gradient-to-b from-white via-white to-secondary/40">
      {await Hero()}

      <section id="leistungen" className="py-16">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-10 flex flex-col gap-2">
            <Badge variant="outline">Leistungen</Badge>
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Was wir bauen</h2>
            <p className="text-muted-foreground md:text-lg">
              Inhalte, die hier erscheinen, kommen aus der ACF Collection „services".
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} item={service} />
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-16">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-10 flex flex-col gap-2">
            <Badge variant="outline">Highlights</Badge>
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Warum Headless</h2>
            <p className="text-muted-foreground md:text-lg">
              Detailblöcke aus der ACF Collection „features" mit Bullet Points.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      <section id="stimmen" className="py-16">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-10 flex flex-col gap-2">
            <Badge variant="outline">Testimonials</Badge>
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Erfolge mit Kunden</h2>
            <p className="text-muted-foreground md:text-lg">
              Quotes aus der ACF Collection „testimonials".
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial, idx) => (
              <TestimonialCard key={`${testimonial.author}-${idx}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" className="py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 px-8 py-14 text-white shadow-brand md:px-12">
          <div className="grid gap-8 md:grid-cols-[1.4fr,1fr] md:items-center">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Lass uns sprechen
              </p>
              <h3 className="text-3xl font-bold md:text-4xl">{contact.title}</h3>
              <p className="text-lg text-slate-200">{contact.description}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-300">E-Mail</p>
                  <a className="text-white hover:text-primary" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </div>
                {contact.phone ? (
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-300">Telefon</p>
                    <a className="text-white hover:text-primary" href={`tel:${contact.phone}`}>
                      {contact.phone}
                    </a>
                  </div>
                ) : null}
                <Button variant="secondary" className="w-full" asChild>
                  <a href={`mailto:${contact.email}`}>{contact.actionLabel ?? "Kontakt aufnehmen"}</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
