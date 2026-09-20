# Supporter-Plan

## Ziel

Bonsai Tracker bietet neben `Kostenlos` und `Plus` einen freiwilligen
`Supporter`-Plan fuer 5,99 EUR pro Jahr an. Supporter erhalten exakt die
kostenlosen Basisfunktionen und finanzieren mit dem Beitrag Betrieb und
Weiterentwicklung der App.

## Risikoklasse

Hoch: Die Aenderung betrifft wiederkehrende Stripe-Zahlungen und die
Abgrenzung der kostenpflichtigen Plus-Berechtigung.

## Akzeptanzkriterien

1. Die Startseite zeigt die Tarifreihenfolge `Kostenlos`, `Supporter`, `Plus`.
2. Der Supporter-Preis wird serverseitig aus der aktiven Stripe Price gelesen;
   ein Preis wird nicht hart codiert als aktuelles Angebot ausgegeben.
3. Nur eine aktive, jaehrliche EUR-Price mit 599 Cent ist als
   Supporter-Angebot gueltig.
4. Eingeloggte Nutzer koennen den Supporter-Checkout im Profil starten und
   das Abo ueber das bestehende Stripe Customer Portal verwalten.
5. Der Supporter-Plan erklaert eindeutig, dass er keine zusaetzlichen
   Funktionen enthaelt und sich automatisch verlaengert.
6. Ein Nutzer kann nicht versehentlich gleichzeitig Supporter und Plus ueber
   die App abonnieren; bei einem bestehenden oder laufenden Abo wird in die
   Aboverwaltung verwiesen.
7. Ausschliesslich eine aktive oder testende Subscription mit der
   konfigurierten Plus-Price erteilt die Pflegeplan-Berechtigung. Eine
   Supporter-Subscription darf Plus weder erteilen noch widerrufen.
8. Fehlende oder ungueltige Stripe-Konfiguration schaltet Checkout und
   sichtbare aktuelle Preisdaten fuer das betroffene Angebot fail-closed ab.

## Nichtziele

- Keine Spendenbescheinigung und keine Bezeichnung als Spende.
- Keine neuen Funktionen, Badges oder Berechtigungen fuer Supporter.
- Keine automatische Erstellung oder Aenderung produktiver Stripe-Produkte.
- Keine Datenbankschema-Aenderung.

## Rollback

Die neuen UI-Einstiege, die Supporter-Price-Konfiguration und die generische
Checkout-Auswahl koennen gemeinsam zurueckgenommen werden. Die Absicherung,
dass nur die Plus-Price eine Pflegeplan-Berechtigung erteilt, bleibt auch bei
einem Produkt-Rollback eine sinnvolle Sicherheitsverbesserung.
