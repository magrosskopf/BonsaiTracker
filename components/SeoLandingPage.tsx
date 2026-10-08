import Head from "next/head";
import Link from "next/link";
import type { SeoLandingPageData } from "@/lib/seo-landing-pages";
import { getSeoLandingPage } from "@/lib/seo-landing-pages";

interface SeoLandingPageProps {
  page: SeoLandingPageData;
  appUrl: string;
}

function absoluteUrl(appUrl: string, path: string): string {
  return `${appUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function SeoLandingPage({ page, appUrl }: SeoLandingPageProps) {
  const canonicalUrl = absoluteUrl(appUrl, `/${page.slug}`);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: page.seoTitle,
        description: page.description,
        inLanguage: "de-DE",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${appUrl}#website`,
          url: appUrl,
          name: "Bonsai Tracker",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Bonsai Tracker",
            item: appUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.eyebrow,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{page.seoTitle}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Bonsai Tracker" />
        <meta property="og:locale" content="de_DE" />
        <meta property="og:title" content={page.seoTitle} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={page.seoTitle} />
        <meta name="twitter:description" content={page.description} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      </Head>

      <main className="page-shell mx-auto min-h-screen max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <nav
          aria-label="Landingpage-Navigation"
          className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-box p-3"
        >
          <Link href="/" className="btn btn-ghost btn-sm text-base font-bold text-primary">
            Bonsai Tracker
          </Link>
          <div className="flex flex-wrap gap-2">
            <Link href="/#funktionen" className="btn btn-ghost btn-sm">
              Funktionen
            </Link>
            <Link href="/#preise" className="btn btn-ghost btn-sm">
              Preise
            </Link>
            <Link href="/login?mode=signup" className="btn btn-primary btn-sm">
              Kostenlos starten
            </Link>
          </div>
        </nav>

        <div className="px-1 py-5 text-sm text-base-content/60" aria-label="Brotkrümelnavigation">
          <Link href="/" className="hover:text-primary">
            Startseite
          </Link>
          <span aria-hidden="true" className="px-2">
            /
          </span>
          <span aria-current="page">{page.eyebrow}</span>
        </div>

        <section className="grid items-center gap-8 py-8 md:grid-cols-[1.15fr_0.85fr] md:py-14">
          <div className="landing-copy space-y-6">
            <div className="badge badge-outline px-4 py-3 text-primary">{page.eyebrow}</div>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{page.headline}</h1>
            <p className="max-w-3xl text-lg leading-relaxed text-base-content/75">{page.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/login?mode=signup" className="btn btn-primary">
                Kostenlos starten
              </Link>
              <a href="#so-funktioniert-es" className="btn btn-outline">
                So funktioniert es
              </a>
            </div>
            <p className="text-sm text-base-content/60">Schnellstart mit einem Namen. Details kannst du später ergänzen.</p>
          </div>

          <div className="hero-panel rounded-[2rem] p-5 sm:p-7" aria-label={page.preview.label}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{page.preview.label}</p>
            <h2 className="mt-2 text-2xl font-bold">{page.preview.title}</h2>
            <div className="mt-5 space-y-3">
              {page.preview.entries.map((entry, index) => (
                <div key={entry} className="flex items-center gap-3 rounded-2xl border border-base-300 bg-base-100/75 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium">{entry}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="surface-section rounded-[2rem] p-6 sm:p-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Übersichtlich im Alltag</p>
            <h2 className="text-3xl font-bold">{page.problemTitle}</h2>
            <p className="leading-relaxed text-base-content/75">{page.problemDescription}</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {page.benefits.map((benefit) => (
              <article key={benefit.title} className="rounded-box border border-base-300 bg-base-100/70 p-5">
                <h3 className="text-lg font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-base-content/70">{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="so-funktioniert-es" className="scroll-mt-6 py-14">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Einfach anfangen</p>
              <h2 className="mt-2 text-3xl font-bold">{page.stepsTitle}</h2>
            </div>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {page.steps.map((step, index) => (
                <li key={step.title} className="surface-card rounded-box p-5">
                  <span className="text-sm font-bold text-primary">Schritt {index + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-base-content/70">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="surface-section rounded-[2rem] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Häufige Fragen</p>
              <h2 className="mt-2 text-3xl font-bold">Kurz und konkret beantwortet</h2>
            </div>
            <div className="space-y-3">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="rounded-box border border-base-300 bg-base-100/70 p-5">
                  <summary className="cursor-pointer font-semibold">{faq.question}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-base-content/70">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14">
          <h2 className="text-2xl font-bold">Weitere Einsatzbereiche</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {page.relatedSlugs.map((slug) => {
              const relatedPage = getSeoLandingPage(slug);
              if (!relatedPage) {
                return null;
              }
              return (
                <Link key={slug} href={`/${slug}`} className="surface-card rounded-box p-5 transition-transform hover:-translate-y-0.5">
                  <p className="text-sm font-semibold text-primary">{relatedPage.eyebrow}</p>
                  <h3 className="mt-2 text-lg font-bold">{relatedPage.headline}</h3>
                  <p className="mt-2 text-sm text-base-content/70">Mehr erfahren →</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="hero-panel rounded-[2rem] p-7 text-center sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Bonsai Tracker</p>
          <h2 className="mt-3 text-3xl font-bold">Deinen ersten Bonsai kostenlos anlegen</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base-content/70">
            Starte mit einem Namen und ergänze Pflege, Bilder und Details dann, wenn sie für dich relevant werden.
          </p>
          <Link href="/login?mode=signup" className="btn btn-primary mt-6">
            Kostenlos registrieren
          </Link>
        </section>
      </main>
    </>
  );
}
