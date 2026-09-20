import type { BillingStatus } from "@/lib/billing/plus";

interface SupporterOfferCardProps extends BillingStatus {
  busy?: boolean;
  onCheckout: () => void;
  onManage: () => void;
}

export default function SupporterOfferCard({ offer, purchaseState, canManage, canCheckout, busy = false, onCheckout, onManage }: SupporterOfferCardProps) {
  return (
    <div className="rounded-2xl border border-secondary/30 bg-secondary/5 p-4">
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold">{offer?.productName ?? "Bonsai Tracker Supporter"}</h3>
          {offer ? <p className="text-lg font-bold text-secondary">{offer.priceLabel} {offer.billingPeriodLabel}</p> : null}
        </div>
        <p className="text-sm">Nutze alle kostenlosen Basisfunktionen und unterstütze mit deinem Beitrag Betrieb und Weiterentwicklung von Bonsai Tracker.</p>
        <p className="text-sm font-medium">Der Supporter-Plan enthält keine zusätzlichen Funktionen.</p>
        <p className="text-sm text-base-content/70">Das Abo verlängert sich automatisch und kann jederzeit im Profil über die Aboverwaltung gekündigt werden.</p>
        {!offer || purchaseState === "unavailable" ? (
          <div className="alert alert-info text-sm">Der aktuelle Supporter-Preis ist derzeit nicht verfügbar. Bitte versuche es später erneut.</div>
        ) : purchaseState === "checkout_processing" ? (
          <div className="alert alert-info text-sm">Ein Supporter-Checkout wird bereits verarbeitet.</div>
        ) : purchaseState === "subscribed" ? (
          <div className="space-y-3">
            <div className="alert alert-success text-sm">Dein Supporter-Abo ist aktiv. Vielen Dank!</div>
            {canManage ? <button className="btn btn-outline btn-sm" disabled={busy} onClick={onManage}>Abo verwalten</button> : null}
          </div>
        ) : purchaseState === "subscription_processing" ? (
          <div className="space-y-3">
            <div className="alert alert-info text-sm">Dein Abo wird verarbeitet. Ein weiteres Abo kann nicht abgeschlossen werden.</div>
            {canManage ? <button className="btn btn-outline btn-sm" disabled={busy} onClick={onManage}>Abo verwalten</button> : null}
          </div>
        ) : canCheckout ? (
          <button className="btn btn-secondary btn-sm" disabled={busy} onClick={onCheckout}>
            {busy ? <span className="loading loading-spinner loading-sm" /> : null}
            {offer.priceLabel} {offer.billingPeriodLabel} Supporter werden
          </button>
        ) : canManage ? (
          <div className="space-y-3">
            <p className="text-sm text-base-content/70">Du hast bereits ein anderes Abo. Einen Tarifwechsel kannst du über die Aboverwaltung vornehmen.</p>
            <button className="btn btn-outline btn-sm" disabled={busy} onClick={onManage}>Abo verwalten</button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
