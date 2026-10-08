export interface SeoLandingPageBenefit {
  title: string;
  description: string;
}

export interface SeoLandingPageStep {
  title: string;
  description: string;
}

export interface SeoLandingPageFaq {
  question: string;
  answer: string;
}

export interface SeoLandingPageData {
  slug: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  problemTitle: string;
  problemDescription: string;
  benefits: SeoLandingPageBenefit[];
  stepsTitle: string;
  steps: SeoLandingPageStep[];
  faqs: SeoLandingPageFaq[];
  relatedSlugs: string[];
  preview: {
    label: string;
    title: string;
    entries: string[];
  };
}

export const seoLandingPages: SeoLandingPageData[] = [
  {
    slug: "bonsai-tagebuch",
    seoTitle: "Digitales Bonsai-Tagebuch führen | Bonsai Tracker",
    description:
      "Führe dein Bonsai-Tagebuch digital: Pflegearbeiten, Notizen und Fotos bleiben pro Baum chronologisch an einem Ort und jederzeit nachvollziehbar.",
    eyebrow: "Digitales Bonsai-Tagebuch",
    headline: "Die Geschichte jedes Bonsais an einem Ort festhalten",
    intro:
      "Wann wurde zuletzt umgetopft? Wie sah der Baum vor dem Rückschnitt aus? Mit Bonsai Tracker entsteht aus Pflegeeinträgen, Notizen und Bildern eine übersichtliche Chronik für jeden einzelnen Bonsai.",
    problemTitle: "Weniger suchen, besser nachvollziehen",
    problemDescription:
      "Lose Notizen und Fotos auf dem Smartphone zeigen selten das ganze Bild. Ein digitales Bonsai-Tagebuch verbindet Beobachtungen und Arbeiten direkt mit dem richtigen Baum – damit auch Monate später klar bleibt, was passiert ist.",
    benefits: [
      {
        title: "Pflege chronologisch erfassen",
        description: "Dokumentiere Gießen, Düngen, Schneiden, Drahten, Umtopfen, Kontrollen und weitere Arbeiten mit Datum.",
      },
      {
        title: "Notizen im Kontext behalten",
        description: "Halte Beobachtungen dort fest, wo sie hingehören: direkt in der Historie des jeweiligen Bonsais.",
      },
      {
        title: "Entwicklung mit Bildern zeigen",
        description: "Ergänze Foto-Updates und verfolge Veränderungen über die gemeinsame Zeitleiste des Baums.",
      },
    ],
    stepsTitle: "So entsteht dein Bonsai-Tagebuch",
    steps: [
      {
        title: "Bonsai anlegen",
        description: "Für den Start reicht ein Name. Art, Standort, Maße und weitere Details kannst du später ergänzen.",
      },
      {
        title: "Arbeiten dokumentieren",
        description: "Erfasse eine Pflegearbeit oder Beobachtung unmittelbar am passenden Bonsai.",
      },
      {
        title: "Entwicklung zurückverfolgen",
        description: "Nutze Historie, Notizen und Bilder, um frühere Entscheidungen und Veränderungen nachzuvollziehen.",
      },
    ],
    faqs: [
      {
        question: "Welche Einträge kann ich im Bonsai-Tagebuch speichern?",
        answer:
          "Du kannst unter anderem Gießen, Düngen, Schneiden, Drahten, Umtopfen, Kontrollen und Foto-Updates dokumentieren sowie freie Notizen ergänzen.",
      },
      {
        question: "Muss ich beim Start alle Daten meines Bonsais kennen?",
        answer: "Nein. Zum Anlegen reicht zunächst ein Name. Weitere Angaben lassen sich später ergänzen und aktualisieren.",
      },
      {
        question: "Kann ich das Tagebuch für mehrere Bonsai führen?",
        answer: "Ja. Jeder Bonsai erhält ein eigenes Profil und eine eigene Pflegehistorie innerhalb deiner Sammlung.",
      },
    ],
    relatedSlugs: ["bonsai-pflege-dokumentieren", "bonsai-sammlung-verwalten"],
    preview: {
      label: "Beispiel-Historie",
      title: "Ficus microcarpa",
      entries: ["Heute · Kontrolle", "12. September · Gedüngt", "28. August · Foto-Update"],
    },
  },
  {
    slug: "bonsai-sammlung-verwalten",
    seoTitle: "Bonsai-Sammlung digital verwalten | Bonsai Tracker",
    description:
      "Verwalte deine Bonsai-Sammlung digital: Profile, Standorte, Pflegedaten, Bilder und Historien bleiben übersichtlich pro Baum zusammengeführt.",
    eyebrow: "Bonsai-Sammlung verwalten",
    headline: "Jeden Baum kennen, ohne den Überblick zu verlieren",
    intro:
      "Je größer eine Bonsai-Sammlung wird, desto schwieriger wird es, Standorte, Arbeiten und Entwicklungsstände im Kopf zu behalten. Bonsai Tracker gibt jedem Baum ein eigenes digitales Profil.",
    problemTitle: "Eine Sammlung braucht mehr als eine Namensliste",
    problemDescription:
      "Zu jedem Bonsai gehören andere Eigenschaften, Termine und Beobachtungen. Statt Informationen über Tabellen, Notizen und Fotoordner zu verteilen, bündelt Bonsai Tracker sie in einer gemeinsamen Sammlung.",
    benefits: [
      {
        title: "Eigene Profile pro Bonsai",
        description: "Speichere Name, Art, botanischen Namen, Standort, Stil, Maße, Herkunft und Entwicklungsstand getrennt je Baum.",
      },
      {
        title: "Sammlung schnell durchsuchen",
        description: "Finde den passenden Bonsai wieder, ohne Listen, Notizbücher oder verschiedene Fotoordner durchzugehen.",
      },
      {
        title: "Pflegehistorien trennen",
        description: "Einträge, Bilder und Erinnerungen bleiben dem Bonsai zugeordnet, für den sie tatsächlich gelten.",
      },
    ],
    stepsTitle: "Vom ersten Baum zur digitalen Sammlung",
    steps: [
      {
        title: "Mit einem Namen starten",
        description: "Lege einen Bonsai schnell an und entscheide selbst, welche zusätzlichen Angaben du sofort erfassen möchtest.",
      },
      {
        title: "Profil nach und nach ergänzen",
        description: "Füge Standort, Art, Maße, Kulturdetails und Notizen hinzu, sobald sie relevant sind.",
      },
      {
        title: "Pflege pro Baum organisieren",
        description: "Dokumentiere Arbeiten und offene Erinnerungen getrennt, damit die Sammlung auch langfristig übersichtlich bleibt.",
      },
    ],
    faqs: [
      {
        question: "Welche Angaben kann ich zu einem Bonsai speichern?",
        answer:
          "Neben Name und Art kannst du beispielsweise Standort, Maße, Stil, Herkunft, Gesundheitsstatus, Entwicklungsstand, Kulturdetails und Notizen erfassen.",
      },
      {
        question: "Kann ich Profile später vervollständigen?",
        answer: "Ja. Der Schnellstart benötigt nur einen Namen; sämtliche optionalen Details können später ergänzt oder geändert werden.",
      },
      {
        question: "Bleiben Pflegeeinträge dem richtigen Baum zugeordnet?",
        answer: "Ja. Jeder Bonsai besitzt eine eigene Detailansicht mit seiner individuellen Historie, seinen Bildern und Erinnerungen.",
      },
    ],
    relatedSlugs: ["bonsai-tagebuch", "bonsai-pflege-dokumentieren"],
    preview: {
      label: "Sammlungsübersicht",
      title: "Deine Bonsai",
      entries: ["Ficus microcarpa · Indoor", "Japanischer Ahorn · Outdoor", "Chinesische Ulme · Outdoor"],
    },
  },
  {
    slug: "bonsai-pflege-dokumentieren",
    seoTitle: "Bonsai-Pflege digital dokumentieren | Bonsai Tracker",
    description:
      "Dokumentiere die Pflege deiner Bonsai digital: Arbeiten, Beobachtungen, Fotos und Erinnerungen werden übersichtlich dem richtigen Baum zugeordnet.",
    eyebrow: "Bonsai-Pflege dokumentieren",
    headline: "Pflegearbeiten festhalten, statt sich auf das Gedächtnis zu verlassen",
    intro:
      "Regelmäßige Pflege besteht aus vielen kleinen Entscheidungen. Bonsai Tracker hält fest, wann du gegossen, gedüngt, geschnitten, gedrahtet oder umgetopft hast – getrennt für jeden Baum.",
    problemTitle: "Aus einzelnen Arbeiten wird eine verständliche Historie",
    problemDescription:
      "Ein Datum allein erklärt selten, wie es einem Bonsai zu diesem Zeitpunkt ging. Verbinde Pflegearten mit Notizen, Gesundheitsstatus und Bildern, um spätere Entscheidungen auf eine bessere Grundlage zu stellen.",
    benefits: [
      {
        title: "Pflegeart eindeutig auswählen",
        description: "Ordne Einträge unter anderem Gießen, Düngen, Schneiden, Drahten, Umtopfen oder Kontrolle zu.",
      },
      {
        title: "Beobachtungen ergänzen",
        description: "Notiere Zustand, Ergebnis und nächste Überlegung direkt beim jeweiligen Pflegeeintrag.",
      },
      {
        title: "Nächste Schritte vormerken",
        description: "Lege persönliche Erinnerungen an und behalte saisonale Arbeiten getrennt von der abgeschlossenen Historie im Blick.",
      },
    ],
    stepsTitle: "Pflege in drei Schritten dokumentieren",
    steps: [
      {
        title: "Bonsai auswählen",
        description: "Öffne den Baum, an dem du gearbeitet hast, damit der Eintrag eindeutig zugeordnet wird.",
      },
      {
        title: "Arbeit und Datum erfassen",
        description: "Wähle die Pflegeart und ergänze auf Wunsch Notizen, Status, Bilder oder eine Erinnerung.",
      },
      {
        title: "Historie später nutzen",
        description: "Prüfe vor der nächsten Maßnahme, was zuletzt durchgeführt und dabei beobachtet wurde.",
      },
    ],
    faqs: [
      {
        question: "Welche Pflegearbeiten unterstützt Bonsai Tracker?",
        answer:
          "Vorgesehen sind Gießen, Düngen, Schneiden, Drahten, Umtopfen, Kontrollen, Foto-Updates und ein freier Typ für weitere Arbeiten.",
      },
      {
        question: "Kann ich zu einem Eintrag Bilder speichern?",
        answer: "Ja. Bilder können Pflegeeinträge ergänzen und erscheinen in der Entwicklung des jeweiligen Bonsais.",
      },
      {
        question: "Gibt die App pauschale Gießtermine vor?",
        answer:
          "Nein. Der Wasserbedarf hängt vom konkreten Baum und seinen Bedingungen ab. Gießen lässt sich dokumentieren, wird aber nicht als pauschaler Systemtermin vorgegeben.",
      },
    ],
    relatedSlugs: ["bonsai-tagebuch", "bonsai-sammlung-verwalten"],
    preview: {
      label: "Neuer Pflegeeintrag",
      title: "Arbeit dokumentieren",
      entries: ["Pflegeart · Umtopfen", "Datum · 8. Oktober", "Notiz und Bilder · optional"],
    },
  },
  {
    slug: "bonsai-erinnerungen",
    seoTitle: "Bonsai-Erinnerungen digital planen | Bonsai Tracker",
    description:
      "Plane Bonsai-Erinnerungen digital: Ordne Termine einem Baum und einer Pflegeart zu, verschiebe sie bei Bedarf und markiere Erledigtes.",
    eyebrow: "Bonsai-Erinnerungen",
    headline: "Anstehende Pflege im Blick behalten",
    intro:
      "Pflegeaufgaben entstehen oft direkt bei einer Beobachtung: später nachdüngen, Draht kontrollieren oder den nächsten Rückschnitt prüfen. Mit Bonsai Tracker hältst du solche Termine beim passenden Baum fest.",
    problemTitle: "Aus einem Gedanken wird ein klarer nächster Schritt",
    problemDescription:
      "Allgemeine Kalender erinnern zwar an einen Termin, aber selten an den betroffenen Baum und den fachlichen Zusammenhang. Bonsai Tracker verbindet persönliche Erinnerungen mit Bonsai, Pflegeart und Notiz.",
    benefits: [
      {
        title: "Termine einem Bonsai zuordnen",
        description: "Sieh direkt, für welchen Baum eine geplante Kontrolle oder Pflegearbeit gedacht ist.",
      },
      {
        title: "Offene Aufgaben organisieren",
        description: "Markiere Erinnerungen als erledigt, verschiebe sie oder sage sie ab, wenn sich die Situation geändert hat.",
      },
      {
        title: "Kontext festhalten",
        description: "Ergänze Titel, Pflegeart und Notiz, damit du später noch weißt, worauf du achten wolltest.",
      },
    ],
    stepsTitle: "So planst du deine nächste Pflegeaufgabe",
    steps: [
      {
        title: "Bonsai und Aufgabe wählen",
        description: "Lege fest, zu welchem Baum die Erinnerung gehört und was du prüfen oder erledigen möchtest.",
      },
      {
        title: "Datum eintragen",
        description: "Bestimme einen passenden Termin und ergänze bei Bedarf eine Pflegeart oder erklärende Notiz.",
      },
      {
        title: "Status aktuell halten",
        description: "Erledige, verschiebe oder storniere die Erinnerung passend zum tatsächlichen Verlauf.",
      },
    ],
    faqs: [
      {
        question: "Kann ich eine Erinnerung ohne vorherigen Pflegeeintrag anlegen?",
        answer: "Ja. Persönliche Erinnerungen lassen sich auch eigenständig für einen Bonsai erstellen.",
      },
      {
        question: "Kann ich einen Termin später verschieben?",
        answer: "Ja. Persönliche Erinnerungen können bearbeitet oder auf einen späteren Zeitpunkt verschoben werden.",
      },
      {
        question: "Ersetzt eine Erinnerung die Prüfung des Baums?",
        answer: "Nein. Sie erinnert an eine Kontrolle; ob eine Maßnahme sinnvoll ist, entscheidest du nach dem aktuellen Zustand.",
      },
    ],
    relatedSlugs: ["bonsai-pflege-dokumentieren", "bonsai-pflegeplan", "bonsai-tagebuch"],
    preview: {
      label: "Offene Erinnerungen",
      title: "Diese Woche",
      entries: ["Ficus · Draht kontrollieren", "Ahorn · Düngen prüfen", "Ulme · Foto-Update"],
    },
  },
  {
    slug: "bonsai-fotos-dokumentieren",
    seoTitle: "Bonsai-Fotos digital dokumentieren | Bonsai Tracker",
    description:
      "Dokumentiere Bonsai-Fotos direkt am Baum: Verbinde Bilder mit Pflegeeinträgen und verfolge die sichtbare Entwicklung in einer Zeitleiste.",
    eyebrow: "Bonsai-Fotos dokumentieren",
    headline: "Veränderungen sichtbar statt nur erinnerbar machen",
    intro:
      "Ein Bonsai verändert sich langsam und oft unbemerkt. Wenn Fotos direkt beim Baum und bei konkreten Pflegeeinträgen liegen, werden Austrieb, Gestaltung und langfristige Entwicklung leichter vergleichbar.",
    problemTitle: "Fotos brauchen den passenden Zusammenhang",
    problemDescription:
      "Ein voller Smartphone-Ordner verrät später selten, welcher Baum zu sehen ist oder was kurz vorher gemacht wurde. Bonsai Tracker führt Bilder, Datum und Pflegehistorie pro Baum zusammen.",
    benefits: [
      {
        title: "Bilder dem Baum zuordnen",
        description: "Bewahre Aufnahmen im Profil des richtigen Bonsais auf, statt sie zwischen anderen Fotos suchen zu müssen.",
      },
      {
        title: "Pflege mit Fotos ergänzen",
        description: "Dokumentiere den sichtbaren Zustand beim Schneiden, Umtopfen, Drahten oder bei einer Kontrolle.",
      },
      {
        title: "Entwicklung chronologisch sehen",
        description: "Nutze die gemeinsame Zeitleiste aus Ausgangsbildern und späteren Foto-Updates für den Rückblick.",
      },
    ],
    stepsTitle: "Vom Foto zur nachvollziehbaren Entwicklung",
    steps: [
      {
        title: "Bonsai öffnen",
        description: "Wähle das Profil des Baums, dessen aktuellen Zustand du fotografisch festhalten möchtest.",
      },
      {
        title: "Bild beim Eintrag ergänzen",
        description: "Lade Fotos zu einem Pflegeeintrag oder Foto-Update hoch und ergänze eine kurze Beobachtung.",
      },
      {
        title: "Frühere Stadien vergleichen",
        description: "Gehe durch die Zeitleiste und ordne sichtbare Veränderungen den dokumentierten Arbeiten zu.",
      },
    ],
    faqs: [
      {
        question: "Kann ich mehrere Bilder zu einem Pflegeeintrag hinzufügen?",
        answer: "Ja. Ein Pflegeeintrag kann mehrere Bilder enthalten, damit du verschiedene Ansichten dokumentieren kannst.",
      },
      {
        question: "Wo finde ich frühere Bonsai-Fotos?",
        answer: "Die Bilder erscheinen beim jeweiligen Bonsai und werden zusammen mit den zugehörigen Einträgen chronologisch dargestellt.",
      },
      {
        question: "Muss jedes Foto mit einer besonderen Arbeit verbunden sein?",
        answer: "Nein. Für reine Entwicklungsbilder kannst du den Eintragstyp Foto-Update verwenden.",
      },
    ],
    relatedSlugs: ["bonsai-entwicklung-verfolgen", "bonsai-tagebuch", "bonsai-pflege-dokumentieren"],
    preview: {
      label: "Foto-Zeitleiste",
      title: "Japanischer Ahorn",
      entries: ["Oktober · Herbstfärbung", "Juni · Nach dem Schnitt", "März · Austrieb"],
    },
  },
  {
    slug: "bonsai-entwicklung-verfolgen",
    seoTitle: "Bonsai-Entwicklung digital verfolgen | Bonsai Tracker",
    description:
      "Verfolge die Entwicklung deiner Bonsai digital: Halte Pflege, Beobachtungen, Gesundheitsstatus und Fotos chronologisch pro Baum fest.",
    eyebrow: "Bonsai-Entwicklung verfolgen",
    headline: "Fortschritte über Monate und Jahre nachvollziehen",
    intro:
      "Gestaltung und Pflege zeigen ihre Wirkung häufig erst mit Abstand. Eine fortlaufende Historie hilft dir, heutige Beobachtungen mit früheren Arbeiten, Bildern und Entscheidungen am selben Bonsai zu verbinden.",
    problemTitle: "Langsame Veränderungen brauchen eine verlässliche Chronik",
    problemDescription:
      "Ohne Aufzeichnungen verschwimmen Zeitpunkte und Ausgangszustände. Bonsai Tracker ordnet die Entwicklung jedes Baums über datierte Einträge, Bilder und Zustandsbeobachtungen.",
    benefits: [
      {
        title: "Ausgangslage bewahren",
        description: "Halte Profilangaben und erste Bilder fest, damit spätere Veränderungen einen klaren Bezugspunkt haben.",
      },
      {
        title: "Maßnahmen zeitlich einordnen",
        description: "Sieh, wann geschnitten, gedrahtet, gedüngt oder umgetopft wurde und welche Beobachtungen folgten.",
      },
      {
        title: "Bilder und Notizen verbinden",
        description: "Ergänze visuelle Eindrücke um Kontext, statt die Entwicklung nur aus einzelnen Fotos abzuleiten.",
      },
    ],
    stepsTitle: "So entsteht eine langfristige Entwicklungsdokumentation",
    steps: [
      {
        title: "Profil als Ausgangspunkt anlegen",
        description: "Erfasse den Bonsai mit den Details, die für seinen aktuellen Entwicklungsstand wichtig sind.",
      },
      {
        title: "Wichtige Momente dokumentieren",
        description: "Halte Arbeiten, Beobachtungen und Foto-Updates jeweils mit dem tatsächlichen Datum fest.",
      },
      {
        title: "Historie vor Entscheidungen prüfen",
        description: "Nutze frühere Einträge, um den Verlauf einzuordnen und nächste Schritte bewusster zu planen.",
      },
    ],
    faqs: [
      {
        question: "Welche Informationen zeigen die Entwicklung eines Bonsais?",
        answer: "Hilfreich sind datierte Pflegearbeiten, freie Notizen, Gesundheitsbeobachtungen und regelmäßige Fotos aus ähnlichen Perspektiven.",
      },
      {
        question: "Kann ich ältere Arbeiten nachtragen?",
        answer: "Ja. Beim Pflegeeintrag wählst du das passende Datum und kannst bekannte frühere Arbeiten so ergänzen.",
      },
      {
        question: "Werden die Einträge pro Bonsai getrennt?",
        answer: "Ja. Jeder Baum hat seine eigene Historie, sodass Entwicklungen nicht zwischen mehreren Bonsai vermischt werden.",
      },
    ],
    relatedSlugs: ["bonsai-fotos-dokumentieren", "bonsai-tagebuch", "bonsai-gesundheit-beobachten"],
    preview: {
      label: "Entwicklungsverlauf",
      title: "Chinesische Ulme",
      entries: ["2026 · Feinverzweigung", "2025 · Grundschnitt", "2024 · Ausgangsform"],
    },
  },
  {
    slug: "bonsai-giessen-dokumentieren",
    seoTitle: "Bonsai-Gießen digital dokumentieren | Bonsai Tracker",
    description:
      "Dokumentiere das Gießen deiner Bonsai digital: Halte tatsächliche Wassergaben und Beobachtungen getrennt für jeden einzelnen Baum fest.",
    eyebrow: "Bonsai-Gießen dokumentieren",
    headline: "Wassergaben festhalten, ohne starre Gießpläne vorzugeben",
    intro:
      "Der Wasserbedarf hängt von Baum, Substrat, Standort und Wetter ab. Bonsai Tracker ersetzt diese Prüfung nicht, hilft dir aber dabei, tatsächliche Wassergaben und begleitende Beobachtungen nachvollziehbar festzuhalten.",
    problemTitle: "Dokumentation statt pauschaler Gießrhythmus",
    problemDescription:
      "Ein fixer Kalender kann den aktuellen Zustand des Substrats nicht beurteilen. Mit datierten Einträgen dokumentierst du, was wirklich passiert ist, ohne daraus eine automatische Gießempfehlung abzuleiten.",
    benefits: [
      {
        title: "Wassergaben datieren",
        description: "Speichere das Gießen als Pflegeeintrag beim betroffenen Bonsai und behalte die tatsächliche Historie.",
      },
      {
        title: "Bedingungen notieren",
        description: "Ergänze eigene Beobachtungen zu Substrat, Wetter oder Standort, wenn sie für den Eintrag wichtig sind.",
      },
      {
        title: "Bäume getrennt betrachten",
        description: "Vermeide, dass die Gießhistorie eines Bonsais mit den Bedürfnissen anderer Bäume vermischt wird.",
      },
    ],
    stepsTitle: "So hältst du eine Wassergabe fest",
    steps: [
      {
        title: "Aktuellen Zustand prüfen",
        description: "Entscheide anhand des konkreten Baums und seiner Bedingungen, ob tatsächlich gegossen werden muss.",
      },
      {
        title: "Gießen dokumentieren",
        description: "Wähle den Eintragstyp Gießen, trage das Datum ein und ergänze bei Bedarf eine kurze Notiz.",
      },
      {
        title: "Verlauf im Kontext lesen",
        description: "Betrachte frühere Wassergaben zusammen mit Standort-, Gesundheits- und Pflegebeobachtungen.",
      },
    ],
    faqs: [
      {
        question: "Sagt mir Bonsai Tracker automatisch, wann ich gießen muss?",
        answer: "Nein. Gießen wird bewusst nicht pauschal terminiert, weil der Bedarf vom aktuellen Zustand und den konkreten Bedingungen abhängt.",
      },
      {
        question: "Kann ich beim Gießeintrag eine Notiz ergänzen?",
        answer: "Ja. Du kannst eigene Beobachtungen direkt beim datierten Pflegeeintrag festhalten.",
      },
      {
        question: "Eignet sich die Historie als verbindlicher Gießplan?",
        answer: "Nein. Sie dokumentiert vergangene Wassergaben, ersetzt aber nicht die aktuelle Prüfung von Baum und Substrat.",
      },
    ],
    relatedSlugs: ["bonsai-pflege-dokumentieren", "bonsai-gesundheit-beobachten", "bonsai-tagebuch"],
    preview: {
      label: "Pflegehistorie",
      title: "Gießen",
      entries: ["Heute · Substrat geprüft", "5. Oktober · Gegossen", "2. Oktober · Gegossen"],
    },
  },
  {
    slug: "bonsai-duengen-dokumentieren",
    seoTitle: "Bonsai-Düngen digital dokumentieren | Bonsai Tracker",
    description:
      "Dokumentiere das Düngen deiner Bonsai digital: Speichere Datum, eigene Notizen und Beobachtungen übersichtlich beim jeweiligen Baum.",
    eyebrow: "Bonsai-Düngen dokumentieren",
    headline: "Düngergaben pro Baum nachvollziehbar festhalten",
    intro:
      "Wann und unter welchen Bedingungen gedüngt wurde, lässt sich nach einigen Wochen leicht verwechseln. Ein datierter Pflegeeintrag hält die Düngergabe beim richtigen Bonsai und schafft Platz für eigene Notizen.",
    problemTitle: "Düngen nicht mit Erinnerungen verwechseln",
    problemDescription:
      "Gerade in einer größeren Sammlung sind pauschale Aussagen wenig hilfreich. Bonsai Tracker trennt die Historien der Bäume und dokumentiert deine tatsächlichen Maßnahmen, ohne eine individuelle Fachentscheidung vorwegzunehmen.",
    benefits: [
      {
        title: "Düngergaben zeitlich erfassen",
        description: "Ordne jede dokumentierte Maßnahme mit Datum dem Bonsai zu, an dem sie durchgeführt wurde.",
      },
      {
        title: "Eigene Details ergänzen",
        description: "Notiere Produkt, Dosierung oder Beobachtungen in dem Umfang, der für deinen Rückblick hilfreich ist.",
      },
      {
        title: "Nächste Prüfung vormerken",
        description: "Lege bei Bedarf eine persönliche Erinnerung an, um den Baum zu einem späteren Zeitpunkt erneut zu beurteilen.",
      },
    ],
    stepsTitle: "Düngung in der Historie erfassen",
    steps: [
      {
        title: "Bonsai auswählen",
        description: "Öffne den konkreten Baum, damit die Maßnahme nicht versehentlich einer allgemeinen Liste zugeordnet wird.",
      },
      {
        title: "Düngen als Pflegeart wählen",
        description: "Speichere Datum und Notiz und ergänze auf Wunsch Bilder oder eine spätere Erinnerung.",
      },
      {
        title: "Reaktion beobachten",
        description: "Halte spätere Beobachtungen als weitere Einträge fest, damit der zeitliche Zusammenhang sichtbar bleibt.",
      },
    ],
    faqs: [
      {
        question: "Kann ich den verwendeten Dünger notieren?",
        answer: "Ja. Freie Notizen bieten Platz für Produkt, Dosierung und weitere Angaben, die du festhalten möchtest.",
      },
      {
        question: "Erstellt Bonsai Tracker einen individuellen Düngeplan?",
        answer: "Die App dokumentiert deine Pflege. Verfügbare Pflegeprofile geben typische Orientierung, ersetzen aber keine Prüfung des einzelnen Baums.",
      },
      {
        question: "Kann ich mich an eine spätere Kontrolle erinnern lassen?",
        answer: "Ja. Du kannst eine persönliche Erinnerung mit Datum und Bezug zum Bonsai anlegen.",
      },
    ],
    relatedSlugs: ["bonsai-pflege-dokumentieren", "bonsai-erinnerungen", "bonsai-pflegeplan"],
    preview: {
      label: "Pflegeeintrag",
      title: "Düngen dokumentieren",
      entries: ["Datum · 8. Oktober", "Notiz · Produkt und Menge", "Erinnerung · optional"],
    },
  },
  {
    slug: "bonsai-umtopfen-dokumentieren",
    seoTitle: "Bonsai-Umtopfen digital dokumentieren | Bonsai Tracker",
    description:
      "Dokumentiere das Umtopfen deiner Bonsai digital: Halte Zeitpunkt, Beobachtungen, Bilder und den nächsten Prüftermin beim Baum fest.",
    eyebrow: "Bonsai-Umtopfen dokumentieren",
    headline: "Umtopfen mit Ausgangslage und Ergebnis festhalten",
    intro:
      "Beim Umtopfen kommen viele Informationen zusammen: Zustand des Wurzelballens, verwendetes Substrat, Bilder und spätere Beobachtungen. Bonsai Tracker bündelt sie chronologisch im Profil des Baums.",
    problemTitle: "Ein wichtiger Eingriff verdient mehr als ein Datum",
    problemDescription:
      "Ohne Kontext ist später schwer zu beurteilen, was beim letzten Umtopfen auffiel. Ein ausführlicher Eintrag verbindet Zeitpunkt, eigene Notizen, Gesundheitsbeobachtung und Fotos.",
    benefits: [
      {
        title: "Zeitpunkt sicher dokumentieren",
        description: "Speichere das tatsächliche Datum des Umtopfens in der individuellen Pflegehistorie.",
      },
      {
        title: "Beobachtungen bewahren",
        description: "Notiere Substrat, Wurzelzustand und weitere Details, die beim nächsten Umtopfen hilfreich sein können.",
      },
      {
        title: "Ergebnis fotografisch festhalten",
        description: "Ergänze Bilder am Eintrag und dokumentiere die weitere Entwicklung mit späteren Foto-Updates.",
      },
    ],
    stepsTitle: "So dokumentierst du das Umtopfen",
    steps: [
      {
        title: "Eintrag beim Bonsai beginnen",
        description: "Wähle Umtopfen als Pflegeart und trage das Datum der tatsächlich durchgeführten Arbeit ein.",
      },
      {
        title: "Details und Bilder ergänzen",
        description: "Halte deine Beobachtungen und relevante Aufnahmen direkt am Pflegeeintrag fest.",
      },
      {
        title: "Nachkontrolle vormerken",
        description: "Plane bei Bedarf eine persönliche Erinnerung, um den Zustand später erneut zu prüfen.",
      },
    ],
    faqs: [
      {
        question: "Kann ich das letzte Umtopfen im Bonsai-Profil speichern?",
        answer: "Ja. Neben dem Pflegeeintrag bietet das Profil eigene Angaben für das letzte und das nächste geplante Umtopfen.",
      },
      {
        question: "Kann ich Fotos vom Umtopfen hinzufügen?",
        answer: "Ja. Bilder lassen sich direkt mit dem Pflegeeintrag verbinden.",
      },
      {
        question: "Legt die App automatisch den nächsten Termin fest?",
        answer: "Nein. Du kannst den nächsten Termin selbst eintragen oder eine persönliche Erinnerung anlegen.",
      },
    ],
    relatedSlugs: ["bonsai-pflege-dokumentieren", "bonsai-fotos-dokumentieren", "bonsai-erinnerungen"],
    preview: {
      label: "Umtopf-Eintrag",
      title: "Japanischer Ahorn",
      entries: ["Datum · 14. März", "Wurzelzustand · notiert", "Nachkontrolle · geplant"],
    },
  },
  {
    slug: "bonsai-schneiden-dokumentieren",
    seoTitle: "Bonsai-Schneiden digital dokumentieren | Bonsai Tracker",
    description:
      "Dokumentiere den Schnitt deiner Bonsai digital: Verbinde Datum, Ziele, Beobachtungen und Vorher-Nachher-Bilder in der Baumhistorie.",
    eyebrow: "Bonsai-Schneiden dokumentieren",
    headline: "Schnittmaßnahmen und ihre Wirkung nachvollziehen",
    intro:
      "Ob Aufbau-, Erhaltungs- oder Korrekturschnitt: Später zählt nicht nur, dass geschnitten wurde, sondern auch mit welchem Ziel. Datierte Notizen und Bilder bewahren diesen Zusammenhang pro Bonsai.",
    problemTitle: "Gestaltungsentscheidungen brauchen Kontext",
    problemDescription:
      "Eine bloße Datumsangabe erklärt weder Ausgangsform noch beabsichtigte Entwicklung. Bonsai Tracker verbindet den Schnitteintrag mit freien Notizen, Bildern und späteren Beobachtungen.",
    benefits: [
      {
        title: "Schnittart frei beschreiben",
        description: "Notiere Ziel, Umfang und wichtige Überlegungen in deinen eigenen Worten.",
      },
      {
        title: "Vorher und nachher festhalten",
        description: "Ergänze mehrere Ansichten am Eintrag, um die sichtbare Veränderung nachvollziehbar zu machen.",
      },
      {
        title: "Reaktion später ergänzen",
        description: "Dokumentiere Austrieb und weitere Entwicklung mit neuen Einträgen in derselben Baumhistorie.",
      },
    ],
    stepsTitle: "Einen Bonsai-Schnitt dokumentieren",
    steps: [
      {
        title: "Ausgangslage aufnehmen",
        description: "Halte bei Bedarf Bilder und deine Beobachtung vor dem Schnitt fest.",
      },
      {
        title: "Schnitt als Pflegeeintrag speichern",
        description: "Trage Datum und Ziel ein und ergänze Fotos vom Ergebnis direkt am Bonsai.",
      },
      {
        title: "Weitere Entwicklung festhalten",
        description: "Ergänze spätere Kontrollen oder Foto-Updates, um die Reaktion des Baums einzuordnen.",
      },
    ],
    faqs: [
      {
        question: "Kann ich das Ziel eines Schnitts notieren?",
        answer: "Ja. Der Pflegeeintrag enthält ein freies Notizfeld für Ziel, Vorgehen und eigene Beobachtungen.",
      },
      {
        question: "Kann ich Vorher-Nachher-Bilder speichern?",
        answer: "Ja. Zu einem Pflegeeintrag lassen sich mehrere Fotos aus verschiedenen Ansichten hinzufügen.",
      },
      {
        question: "Bewertet Bonsai Tracker meine Schnittentscheidung?",
        answer: "Nein. Die App unterstützt die Dokumentation; fachliche Entscheidungen bleiben von Baum, Ziel und aktuellem Zustand abhängig.",
      },
    ],
    relatedSlugs: ["bonsai-fotos-dokumentieren", "bonsai-entwicklung-verfolgen", "bonsai-pflege-dokumentieren"],
    preview: {
      label: "Schnitt-Historie",
      title: "Wacholder",
      entries: ["Oktober · Korrekturschnitt", "Juni · Austrieb geprüft", "März · Grundschnitt"],
    },
  },
  {
    slug: "bonsai-drahten-dokumentieren",
    seoTitle: "Bonsai-Drahten digital dokumentieren | Bonsai Tracker",
    description:
      "Dokumentiere das Drahten deiner Bonsai digital: Halte Datum, gestaltete Bereiche, Bilder und geplante Kontrollen beim richtigen Baum fest.",
    eyebrow: "Bonsai-Drahten dokumentieren",
    headline: "Drahtverlauf und Kontrollen zuverlässig festhalten",
    intro:
      "Nach dem Drahten ist regelmäßige Beobachtung entscheidend. Eine datierte Dokumentation zeigt, welche Bereiche gestaltet wurden, wie der Baum danach aussah und wann du den Sitz erneut prüfen wolltest.",
    problemTitle: "Drahtkontrollen nicht dem Gedächtnis überlassen",
    problemDescription:
      "Bei mehreren Bäumen lässt sich leicht verwechseln, wann welcher Ast gedrahtet wurde. Bonsai Tracker hält den Eingriff beim passenden Bonsai fest und verbindet ihn mit einer persönlichen Erinnerung.",
    benefits: [
      {
        title: "Drahtdatum dokumentieren",
        description: "Speichere den Eingriff als Pflegeeintrag in der individuellen Historie des Bonsais.",
      },
      {
        title: "Gestaltete Bereiche notieren",
        description: "Halte in eigenen Worten fest, welche Äste oder Partien bearbeitet wurden.",
      },
      {
        title: "Kontrolle einplanen",
        description: "Erstelle eine persönliche Erinnerung, um den Draht und die Entwicklung später erneut zu prüfen.",
      },
    ],
    stepsTitle: "Drahten und Nachkontrolle dokumentieren",
    steps: [
      {
        title: "Ausgangsform festhalten",
        description: "Fotografiere den Baum auf Wunsch vor der Gestaltung und notiere dein Ziel.",
      },
      {
        title: "Drahteintrag anlegen",
        description: "Speichere Datum, bearbeitete Bereiche, Beobachtungen und Bilder direkt beim Bonsai.",
      },
      {
        title: "Kontrolltermin setzen",
        description: "Lege eine persönliche Erinnerung an und passe sie an die tatsächliche Entwicklung an.",
      },
    ],
    faqs: [
      {
        question: "Kann ich an eine Drahtkontrolle erinnert werden?",
        answer: "Ja. Eine persönliche Erinnerung kann dem Bonsai und der passenden Pflegeart zugeordnet werden.",
      },
      {
        question: "Kann ich dokumentieren, welche Äste gedrahtet wurden?",
        answer: "Ja. Das freie Notizfeld ist für solche individuellen Angaben vorgesehen.",
      },
      {
        question: "Gibt die App einen festen Termin zum Entfernen vor?",
        answer: "Nein. Der richtige Zeitpunkt hängt von Baum und Entwicklung ab; du legst deine Kontrolle selbst fest.",
      },
    ],
    relatedSlugs: ["bonsai-erinnerungen", "bonsai-fotos-dokumentieren", "bonsai-entwicklung-verfolgen"],
    preview: {
      label: "Drahtkontrolle",
      title: "Wacholder",
      entries: ["Drahten · 8. Oktober", "Bereiche · Hauptäste", "Kontrolle · vorgemerkt"],
    },
  },
  {
    slug: "bonsai-gesundheit-beobachten",
    seoTitle: "Bonsai-Gesundheit digital beobachten | Bonsai Tracker",
    description:
      "Dokumentiere den Zustand deiner Bonsai digital: Verbinde Gesundheitsbeobachtungen, Notizen, Fotos und Pflegearbeiten in einer Historie.",
    eyebrow: "Bonsai-Gesundheit beobachten",
    headline: "Zustandsveränderungen früh festhalten und einordnen",
    intro:
      "Blattfarbe, Austrieb oder sichtbare Auffälligkeiten verändern sich über die Zeit. Wiederkehrende Beobachtungen mit Datum und Bildern helfen dir, den Verlauf genauer zu beschreiben und Maßnahmen zuzuordnen.",
    problemTitle: "Eine Momentaufnahme zeigt noch keinen Verlauf",
    problemDescription:
      "Erinnerungen an frühere Zustände sind ungenau. Bonsai Tracker verbindet Gesundheitsstatus und freie Beobachtungen mit der chronologischen Pflege- und Fotohistorie des jeweiligen Baums.",
    benefits: [
      {
        title: "Gesundheitsstatus erfassen",
        description: "Ordne dem Profil und einzelnen Beobachtungen einen passenden Status zu.",
      },
      {
        title: "Symptome konkret notieren",
        description: "Beschreibe sichtbare Veränderungen in eigenen Worten und ergänze aussagekräftige Bilder.",
      },
      {
        title: "Verlauf mit Pflege verbinden",
        description: "Sieh Beobachtungen neben zeitlich passenden Pflegearbeiten, ohne daraus automatisch eine Diagnose abzuleiten.",
      },
    ],
    stepsTitle: "Gesundheitsbeobachtungen strukturiert festhalten",
    steps: [
      {
        title: "Zustand beschreiben",
        description: "Notiere konkret, was du am Baum siehst, statt nur eine Vermutung zur Ursache festzuhalten.",
      },
      {
        title: "Status und Bilder ergänzen",
        description: "Wähle eine Gesundheitsbeobachtung und füge bei Bedarf Fotos aus hilfreichen Perspektiven hinzu.",
      },
      {
        title: "Entwicklung erneut prüfen",
        description: "Lege einen weiteren Eintrag oder eine Erinnerung an, um Veränderungen im Verlauf zu dokumentieren.",
      },
    ],
    faqs: [
      {
        question: "Stellt Bonsai Tracker Diagnosen?",
        answer: "Nein. Die App dokumentiert deine Beobachtungen und ersetzt weder fachkundige Beratung noch eine Diagnose.",
      },
      {
        question: "Kann ich den Zustand bei jedem Pflegeeintrag festhalten?",
        answer: "Ja. Pflegeeinträge können eine Gesundheitsbeobachtung, freie Notizen und Bilder enthalten.",
      },
      {
        question: "Bleiben frühere Zustände sichtbar?",
        answer: "Ja. Die datierten Einträge bleiben in der individuellen Historie des Bonsais nachvollziehbar.",
      },
    ],
    relatedSlugs: ["bonsai-entwicklung-verfolgen", "bonsai-fotos-dokumentieren", "bonsai-pflege-dokumentieren"],
    preview: {
      label: "Zustandsverlauf",
      title: "Ficus microcarpa",
      entries: ["Heute · unauffällig", "1. Oktober · Neuaustrieb", "18. September · Kontrolle"],
    },
  },
  {
    slug: "bonsai-pflegeplan",
    seoTitle: "Digitaler Bonsai-Pflegeplan | Bonsai Tracker Plus",
    description:
      "Nutze einen digitalen Bonsai-Pflegeplan mit saisonaler Vorschau, Entscheidungshilfen und aktivierbaren System-Erinnerungen für verfügbare Arten.",
    eyebrow: "Digitaler Bonsai-Pflegeplan",
    headline: "Saisonale Orientierung mit dem eigenen Baum verbinden",
    intro:
      "Ein Pflegeplan ist dann hilfreich, wenn er Orientierung gibt, ohne den tatsächlichen Zustand zu übergehen. Bonsai Tracker Plus zeigt typische Zeitfenster und erzeugt erst nach deiner Aktivierung passende System-Erinnerungen.",
    problemTitle: "Orientierung nutzen, Entscheidungen am Baum treffen",
    problemDescription:
      "Kalenderdaten allein können Standort, Wetter und individuellen Zustand nicht abbilden. Die Pflegeprofile erklären deshalb typische Zeitfenster, Prüfpunkte und Gründe statt starre Handlungsanweisungen zu geben.",
    benefits: [
      {
        title: "Zwölf Monate vorausblicken",
        description: "Sieh die kostenlose Vorschau typischer saisonaler Themen für unterstützte Pflanzenarten.",
      },
      {
        title: "Entscheidungshilfen lesen",
        description: "Plus ergänzt veröffentlichte Profile um Gründe, Prüfpunkte, Schritte und Warnhinweise.",
      },
      {
        title: "System-Erinnerungen bewusst aktivieren",
        description: "Nach dem Kauf entscheidest du pro Bonsai, ob versionierte Erinnerungen erzeugt werden sollen.",
      },
    ],
    stepsTitle: "So nutzt du einen verfügbaren Pflegeplan",
    steps: [
      {
        title: "Pflanzenart auswählen",
        description: "Ordne deinem Bonsai eines der veröffentlichten Pflegeprofile zu und prüfe die Vorschau.",
      },
      {
        title: "Plus bei Bedarf freischalten",
        description: "Erhalte Zugriff auf ausführliche Entscheidungshilfen und die Aktivierung von System-Erinnerungen.",
      },
      {
        title: "Pflegeplan ausdrücklich aktivieren",
        description: "Erst nach deiner Bestätigung werden passende Erinnerungen für den ausgewählten Bonsai angelegt.",
      },
    ],
    faqs: [
      {
        question: "Für welche Art gibt es aktuell ein vollständiges Pflegeprofil?",
        answer: "Aktuell ist das vollständige Profil für Ficus microcarpa veröffentlicht. Weitere Arten können später ergänzt werden.",
      },
      {
        question: "Entstehen direkt nach dem Kauf Erinnerungen?",
        answer: "Nein. Du musst den Pflegeplan anschließend für den ausgewählten Bonsai ausdrücklich aktivieren.",
      },
      {
        question: "Enthält der Pflegeplan Gieß-Erinnerungen?",
        answer: "Nein. Der Wasserbedarf muss am konkreten Baum geprüft werden und wird deshalb nicht pauschal terminiert.",
      },
    ],
    relatedSlugs: ["bonsai-erinnerungen", "bonsai-pflege-dokumentieren", "bonsai-gesundheit-beobachten"],
    preview: {
      label: "12-Monats-Vorschau",
      title: "Ficus microcarpa",
      entries: ["Frühjahr · Umtopfen prüfen", "Sommer · Gesundheit prüfen", "Herbst · Draht prüfen"],
    },
  },
];

export function getSeoLandingPage(slug: string): SeoLandingPageData | undefined {
  return seoLandingPages.find((page) => page.slug === slug);
}
