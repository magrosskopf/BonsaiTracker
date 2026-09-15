# Spec: Homepage Top Navigation

## Status

IMPLEMENTED

**Last Modified**: 2026-09-15

## Purpose/Goal

Die Startseite soll am oberen Seitenrand eine leicht auffindbare Navigation erhalten. Besucher sollen direkt zu den Informationen ueber Funktionen, Preise und haeufige Fragen springen koennen, ohne die Seite manuell durchsuchen zu muessen.

## Current Situation

1. Die Startseite in `pages/index.tsx` beginnt direkt mit Hero-Text und Anmeldebereich.
2. Es gibt keine eigene Navigation fuer oeffentliche Startseiteninhalte.
3. Ein Plus-/Preisbereich ist bereits vorhanden, besitzt aber noch kein Sprungziel.
4. Eigenstaendige Bereiche fuer Funktionen und FAQ sind derzeit nicht vorhanden.
5. Die authentifizierte In-App-Navigation in `components/Navigation.tsx` ist auf der Startseite absichtlich ausgeblendet und bleibt von dieser Aenderung unberuehrt.

## Functional Requirements

1. Oberhalb des bisherigen Startseiteninhalts muss eine oeffentliche Navigation angezeigt werden.
2. Die Navigation muss die Eintraege „Funktionen“, „Preise“ und „FAQ“ enthalten.
3. Jeder Navigationseintrag muss als In-Page-Link zum zugehoerigen Bereich derselben Startseite funktionieren.
4. Die vorhandene Plus-Karte muss als Preisbereich weiterverwendet werden.
5. Fuer „Funktionen“ und „FAQ“ muessen kompakte, inhaltlich passende Zielbereiche auf der Startseite vorhanden sein, damit kein Navigationslink ins Leere fuehrt.
6. Die Navigation und ihre Zielbereiche muessen auf kleinen und grossen Viewports ohne horizontales Ueberlaufen nutzbar sein.
7. Vorhandene Anmeldung, Registrierung, Authentifizierung und die authentifizierte In-App-Navigation muessen unveraendert funktionieren.

## Technical Constraints

1. Die Aenderung verwendet Next.js/React, Tailwind und die vorhandenen globalen Designklassen; keine neue UI-Bibliothek wird eingefuehrt.
2. Die Startseiten-Navigation bleibt von `components/Navigation.tsx` getrennt, da diese Komponente die authentifizierte App-Navigation abbildet.
3. Sprungziele werden mit stabilen HTML-IDs umgesetzt.
4. Die Reihenfolge der sichtbaren Navigationseintraege entspricht der Nutzeranforderung: „Preise“, „Funktionen“, „FAQ“.
5. `workflows/` wird nicht geaendert.

## Acceptance Criteria

1. Am oberen Rand der Startseite sind die drei Navigationspunkte „Preise“, „Funktionen“ und „FAQ“ sichtbar.
2. Ein Klick auf „Preise“ springt zum vorhandenen Plus-/Preisbereich.
3. Ein Klick auf „Funktionen“ springt zu einem sichtbaren Funktionsbereich.
4. Ein Klick auf „FAQ“ springt zu einem sichtbaren FAQ-Bereich.
5. Alle drei Links sind per Tastatur erreichbar und besitzen erkennbare Fokuszustande ueber das bestehende UI-System.
6. Die Navigation bricht auf kleinen Viewports sinnvoll um oder bleibt ohne horizontales Scrollen bedienbar.
7. Typecheck und relevante Startseiten-Tests laufen erfolgreich.

## Out-of-Scope

1. Neue Unterseiten oder Routen fuer Preise, Funktionen oder FAQ.
2. Eine vollstaendige Marketing-Neugestaltung der Startseite.
3. Aenderungen an Preisen, Stripe-/Checkout-Logik oder Produktberechtigungen.
4. Aenderungen an Login-, Registrierungs- oder Passwort-Reset-Logik.
5. Aenderungen an der authentifizierten Bottom-Navigation.

## Dependencies

1. Vorhandene Startseite in `pages/index.tsx`.
2. Vorhandene Plus-Angebotsdaten aus `getCurrentPlusOffer()`.
3. Bestehendes Bonsai-Theme und globale Oberflaechenklassen in `styles/globals.css`.

## Open Questions

Keine. Als Standard wird eine In-Page-Navigation mit kompakten Zielbereichen umgesetzt.
