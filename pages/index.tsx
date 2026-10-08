import Link from "next/link";
import type { GetServerSideProps } from "next";
import { useAuth } from "@/components/AuthProvider";
import type { PlusOffer } from "@/lib/billing/plus";
import { seoLandingPages } from "@/lib/seo-landing-pages";

interface HomeProps {
  offer: PlusOffer | null;
  supporterOffer: PlusOffer | null;
}

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  try {
    const { getCurrentPlusOffer, getCurrentSupporterOffer } = await import("@/lib/stripe/server");
    const [plusResult, supporterResult] = await Promise.allSettled([getCurrentPlusOffer(), getCurrentSupporterOffer()]);
    return {
      props: {
        offer: plusResult.status === "fulfilled" ? plusResult.value : null,
        supporterOffer: supporterResult.status === "fulfilled" ? supporterResult.value : null,
      },
    };
  } catch {
    return { props: { offer: null, supporterOffer: null } };
  }
};

export default function Home({ offer, supporterOffer }: HomeProps) {
  const { session, status, signOut } = useAuth();

  return (
    <main className="page-shell mx-auto min-h-screen max-w-6xl space-y-8 px-6 py-10">
      <nav
        aria-label="Startseiten-Navigation"
        className="surface-card flex flex-wrap items-center justify-center gap-2 rounded-box p-2 sm:justify-end"
      >
        <a className="btn btn-ghost btn-sm" href="#preise">
          Preise
        </a>
        <a className="btn btn-ghost btn-sm" href="#funktionen">
          Funktionen
        </a>
        <a className="btn btn-ghost btn-sm" href="#einsatzbereiche">
          Einsatzbereiche
        </a>
        <a className="btn btn-ghost btn-sm" href="#faq">
          FAQ
        </a>
        {status === "authenticated" && session ? (
          <Link className="btn btn-primary btn-sm" href="/dashboard">
            Dashboard
          </Link>
        ) : (
          <Link className="btn btn-primary btn-sm" href="/login">
            Anmelden
          </Link>
        )}
      </nav>

      <section className="landing-copy max-w-3xl space-y-6 py-8 sm:py-14">
        <div className="badge badge-outline px-4 py-3 text-primary">Bonsai Tracker</div>
        <h1 className="text-5xl font-bold leading-tight">Behalte Pflege, Entwicklung und Fotos deiner Bonsai übersichtlich an einem Ort.</h1>
        <p className="text-lg text-base-content/70">
          Verwalte deine Sammlung und halte fest, wann du gegossen, gedüngt, umgetopft oder geschnitten hast. So bleibt die Entwicklung jedes Baums nachvollziehbar, mit Notizen und Bildern direkt dabei.
        </p>
        {status === "authenticated" && session ? (
          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn btn-primary">
              Zum Dashboard
            </Link>
            <button className="btn btn-outline" onClick={() => void signOut()}>
              Logout
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <Link href="/login?mode=signup" className="btn btn-primary">
              Kostenlos starten
            </Link>
            <Link href="/login" className="btn btn-outline">
              Anmelden
            </Link>
          </div>
        )}
      </section>

      <section id="funktionen" className="homepage-section surface-section rounded-box p-6 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="badge badge-outline">Funktionen</div>
          <h2 className="text-3xl font-bold">Alles Wichtige zu deinen Bonsai an einem Ort</h2>
          <p className="text-base-content/70">
            Halte deine Sammlung, ihre Pflege und ihre Entwicklung übersichtlich zusammen.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-box border border-base-300 bg-base-100/70 p-5">
            <h3 className="text-lg font-semibold">Sammlung verwalten</h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">
              Erfasse deine Bonsai mit ihren wichtigsten Eigenschaften und finde jeden Baum schnell wieder.
            </p>
          </article>
          <article className="rounded-box border border-base-300 bg-base-100/70 p-5">
            <h3 className="text-lg font-semibold">Pflege dokumentieren</h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">
              Notiere Gießen, Düngen, Umtopfen und Schnitt, damit erledigte Arbeiten nachvollziehbar bleiben.
            </p>
          </article>
          <article className="rounded-box border border-base-300 bg-base-100/70 p-5">
            <h3 className="text-lg font-semibold">Entwicklung festhalten</h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">
              Ergänze Notizen und Bilder und verfolge, wie sich deine Bonsai mit der Zeit verändern.
            </p>
          </article>
        </div>
      </section>

      <section id="einsatzbereiche" className="homepage-section surface-section rounded-box p-6 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="badge badge-outline">Einsatzbereiche</div>
          <h2 className="text-3xl font-bold">So unterstützt dich Bonsai Tracker im Alltag</h2>
          <p className="text-base-content/70">
            Erfahre genauer, wie du deine Sammlung, Pflegearbeiten und die Entwicklung jedes Bonsais digital organisierst.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {seoLandingPages.map((page) => (
            <Link
              key={page.slug}
              href={`/${page.slug}`}
              className="rounded-box border border-base-300 bg-base-100/70 p-5 transition-transform hover:-translate-y-0.5"
            >
              <h3 className="text-lg font-semibold">{page.eyebrow}</h3>
              <p className="mt-2 text-sm leading-relaxed text-base-content/70">{page.intro}</p>
              <p className="mt-4 text-sm font-semibold text-primary">Mehr erfahren →</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="preise" className="homepage-section surface-section rounded-box p-6 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="badge badge-outline">Preise</div>
          <h2 className="text-3xl font-bold">Wähle den Plan, der zu dir passt</h2>
          <p className="text-base-content/70">Die Basisfunktionen bleiben kostenlos. Mit Supporter oder Plus kannst du Bonsai Tracker zusätzlich unterstützen.</p>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <article className="surface-card card">
            <div className="card-body gap-4">
              <h3 className="card-title">Kostenlos</h3>
              <p className="text-2xl font-bold">0 €</p>
              <p className="text-sm text-base-content/70">Sammlung, Pflegedokumentation, Notizen, Bilder und Community-Funktionen.</p>
              <div className="card-actions mt-auto">
                <Link className="btn btn-outline btn-block" href={status === "authenticated" && session ? "/dashboard" : "/login?mode=signup"}>
                  {status === "authenticated" && session ? "Zum Dashboard" : "Kostenlos starten"}
                </Link>
              </div>
            </div>
          </article>

          <article className="surface-card card border-secondary/40">
            <div className="card-body gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="card-title">{supporterOffer?.productName ?? "Supporter"}</h3>
                <span className="badge badge-secondary">Freiwillig</span>
              </div>
              {supporterOffer ? <p className="text-2xl font-bold text-secondary">{supporterOffer.priceLabel} <span className="text-sm font-normal text-base-content/70">{supporterOffer.billingPeriodLabel}</span></p> : null}
              <p className="text-sm text-base-content/70">Alle kostenlosen Basisfunktionen. Dein Beitrag unterstützt Betrieb und Weiterentwicklung; es gibt keine zusätzlichen Funktionen.</p>
              {!supporterOffer ? <p className="text-sm text-warning">Der aktuelle Supporter-Preis ist derzeit nicht verfügbar.</p> : null}
              <div className="card-actions mt-auto">
                <Link className="btn btn-secondary btn-block" href={status === "authenticated" && session ? "/profile" : "/login?mode=signup"}>
                  Supporter werden
                </Link>
              </div>
            </div>
          </article>

          <article className="surface-card card border-primary/40">
            <div className="card-body gap-4">
              <h3 className="card-title">{offer?.productName ?? "Bonsai Tracker Plus"}</h3>
              {offer ? <p className="text-2xl font-bold text-primary">{offer.priceLabel} <span className="text-sm font-normal text-base-content/70">{offer.billingPeriodLabel}</span></p> : null}
              <p className="text-sm text-base-content/70">Kostenlose Vorschau der kommenden 12 Monate, ausführliche Entscheidungshilfen in veröffentlichten Pflegeprofilen und automatische, versionierte System-Reminder für typische saisonale Arbeiten.</p>
              <p className="text-sm text-base-content/70">Verfügbares Vollprofil: Ficus microcarpa. Kostenlose Grundwarnungen bleiben auch ohne Plus sichtbar.</p>
              <p className="text-sm text-base-content/70">Pflegepläne geben typische Orientierung statt Garantie oder Ferndiagnose und enthalten keine Gieß-Erinnerungen.</p>
              {!offer ? <p className="text-sm text-warning">Der aktuelle Plus-Preis ist derzeit nicht verfügbar.</p> : null}
              <div className="card-actions mt-auto">
                <Link className="btn btn-primary btn-block" href={status === "authenticated" && session ? "/profile" : "/login?mode=signup"}>
                  Plus wählen
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="faq" className="homepage-section surface-section rounded-box p-6 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="badge badge-outline">FAQ</div>
          <h2 className="text-3xl font-bold">Häufige Fragen</h2>
          <p className="text-base-content/70">Kurz erklärt, wie du Bonsai Tracker und das Plus-Angebot nutzen kannst.</p>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <article className="rounded-box border border-base-300 bg-base-100/70 p-5">
            <h3 className="font-semibold">Was kann ich in Bonsai Tracker festhalten?</h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">
              Du kannst deine Sammlung verwalten sowie Pflegearbeiten, Notizen und Bilder zu jedem Bonsai dokumentieren.
            </p>
          </article>
          <article className="rounded-box border border-base-300 bg-base-100/70 p-5">
            <h3 className="font-semibold">Was bietet Bonsai Tracker Plus?</h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">
              Plus ergänzt veröffentlichte Pflegeprofile um ausführliche Entscheidungshilfen und erzeugt versionierte saisonale System-Reminder. Das Vollprofil für Ficus microcarpa ist verfügbar.
            </p>
          </article>
          <article className="rounded-box border border-base-300 bg-base-100/70 p-5">
            <h3 className="font-semibold">Sind Pflegepläne genaue Pflegevorgaben?</h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">
              Nein. Sie zeigen typische Zeitfenster. Prüfe vor jeder Arbeit immer den Zustand deines eigenen Baums.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
