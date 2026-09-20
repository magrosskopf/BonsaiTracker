# Umsetzung Supporter-Plan

## Vertikale Slices

1. Angebots- und Kaufzustandsmodell um `supporter` erweitern; Preis- und
   Planvalidierung mit Unit-Tests absichern.
2. Stripe-Konfiguration, Status und Checkout planbezogen erweitern. Laufende
   Abos beider App-Plaene blockieren einen zweiten Checkout.
3. Webhook-Berechtigung aus dem aktuellen Stripe-Gesamtzustand nur fuer die
   Plus-Price synchronisieren.
4. Drei Tarife auf der Startseite und Supporter-Verwaltung im Profil anzeigen.
5. Gezielte Billing-/UI-Tests, gesamten Testlauf und Typecheck ausfuehren;
   abschliessend den Diff auf Billing- und Berechtigungsrisiken pruefen.

## Konfiguration

`STRIPE_SUPPORTER_PRICE_ID` bezeichnet eine aktive jaehrliche Stripe Price in
EUR ueber exakt 5,99 EUR. Produktname und sichtbarer aktueller Preis stammen
aus Stripe. Die produktive Stripe-Ressource und Deployment-Konfiguration
werden nicht durch Repository-Code angelegt.

## Status

- [x] Billing-Domain und Tests
- [x] Stripe Checkout/Status/Webhook
- [x] Startseite und Profil
- [x] Verifikation und Sicherheitsreview

## Verifikation

- `npm test`: 132/132 Tests erfolgreich.
- `npm run typecheck`: erfolgreich.
- `npm run build`: erfolgreicher Next.js-Produktions-Build.
- `git diff --check`: keine Whitespace-Fehler.
- Automatisierte Browser-Sichtpruefung nicht verfuegbar; responsive Darstellung
  bleibt vor dem Deployment manuell zu pruefen.

## Deployment-Restschritte

1. Das Stripe-Produkt `prod_VGaxyejUnz8NOU` verwendet die verifizierte aktive
   Jahres-Price `price_1UG3ll3G6Ky3ELRotkauWWiM` ueber 5,99 EUR.
2. Die Price-ID ist lokal als `STRIPE_SUPPORTER_PRICE_ID` konfiguriert und muss
   auch in der Zielumgebung gesetzt werden.
3. Im Customer Portal den Wechsel zwischen Supporter und Plus erlauben.
4. Startseite, Profil, Supporter-Checkout, Rueckkehr und Tarifwechsel in der
   Zielumgebung als Smoke-Test pruefen.
