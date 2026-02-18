import { useState } from "react";
import { X, CheckCircle, User, Mail, Phone, MapPin, CreditCard, Car } from "lucide-react";
import { CartItem } from "@/hooks/useCart";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  total: number;
  onConfirm: () => void;
}

type Step = "details" | "payment" | "success";

export function CheckoutModal({ isOpen, onClose, items, total, onConfirm }: CheckoutModalProps) {
  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("success");
    setTimeout(() => {
      onConfirm();
      onClose();
      setStep("details");
      setForm({ firstName: "", lastName: "", email: "", phone: "", address: "", city: "", cardNumber: "", expiry: "", cvv: "" });
    }, 3000);
  };

  if (!isOpen) return null;

  const inputClass = "w-full px-4 py-3 bg-muted/40 border border-border rounded text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-border bg-card shadow-2xl">
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-5 border-b border-border bg-card">
          <div>
            <h2 className="text-2xl font-bold tracking-wide">
              {step === "success" ? "Commande confirmée" : step === "payment" ? "Paiement" : "Votre commande"}
            </h2>
            {step !== "success" && (
              <div className="flex items-center gap-2 mt-1">
                <div className={`h-1 w-12 rounded ${step === "details" || step === "payment" ? "bg-primary" : "bg-muted"}`} />
                <div className={`h-1 w-12 rounded ${step === "payment" ? "bg-primary" : "bg-muted"}`} />
              </div>
            )}
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-accent transition-colors">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="p-8">
          {/* SUCCESS */}
          {step === "success" && (
            <div className="flex flex-col items-center justify-center gap-5 py-8 text-center">
              <div className="rounded-full bg-primary/10 p-6">
                <CheckCircle size={56} className="text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Merci pour votre commande !</h3>
              <p className="text-muted-foreground max-w-sm">
                Un conseiller vous contactera dans les 24h pour finaliser la livraison de votre véhicule.
              </p>
              <div className="animate-pulse text-sm text-muted-foreground">Fermeture automatique...</div>
            </div>
          )}

          {/* ORDER SUMMARY */}
          {step !== "success" && (
            <>
              <div className="mb-6 p-4 rounded-lg bg-muted/20 border border-border space-y-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3 flex items-center gap-2">
                  <Car size={14} /> Récapitulatif
                </p>
                {items.map((item) => (
                  <div key={item.car.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3">
                      <img src={item.car.image} alt={item.car.name} className="w-10 h-8 object-cover rounded" />
                      <span>{item.car.model} × {item.quantity}</span>
                    </div>
                    <span className="price-text">{formatPrice(item.car.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-3 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="price-text text-lg">{formatPrice(total)}</span>
                </div>
              </div>

              {/* STEP 1: Details */}
              {step === "details" && (
                <form onSubmit={handleSubmitDetails} className="space-y-4">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3 flex items-center gap-2">
                    <User size={14} /> Informations personnelles
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">Prénom *</label>
                      <input name="firstName" value={form.firstName} onChange={handleChange} required placeholder="Jean" className={inputClass} />
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">Nom *</label>
                      <input name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Dupont" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block flex items-center gap-1"><Mail size={11} /> Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="jean.dupont@email.com" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block flex items-center gap-1"><Phone size={11} /> Téléphone *</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="+33 6 00 00 00 00" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block flex items-center gap-1"><MapPin size={11} /> Adresse *</label>
                    <input name="address" value={form.address} onChange={handleChange} required placeholder="123 Avenue des Champs-Élysées" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Ville *</label>
                    <input name="city" value={form.city} onChange={handleChange} required placeholder="Paris" className={inputClass} />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 mt-2 rounded font-bold uppercase tracking-wider text-sm text-white transition-all duration-200 hover:opacity-90"
                    style={{ background: "var(--gradient-orange)" }}
                  >
                    Continuer vers le paiement →
                  </button>
                </form>
              )}

              {/* STEP 2: Payment */}
              {step === "payment" && (
                <form onSubmit={handleSubmitPayment} className="space-y-4">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3 flex items-center gap-2">
                    <CreditCard size={14} /> Informations de paiement
                  </p>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Numéro de carte *</label>
                    <input
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={handleChange}
                      required
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">Expiration *</label>
                      <input name="expiry" value={form.expiry} onChange={handleChange} required placeholder="MM/AA" maxLength={5} className={inputClass} />
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">CVV *</label>
                      <input name="cvv" value={form.cvv} onChange={handleChange} required placeholder="123" maxLength={4} type="password" className={inputClass} />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded bg-primary/10 border border-primary/20">
                    <span className="text-xs text-muted-foreground">🔒 Paiement sécurisé SSL 256-bit</span>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep("details")}
                      className="flex-1 py-3.5 rounded border border-border text-sm font-semibold hover:bg-accent transition-colors"
                    >
                      ← Retour
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3.5 rounded font-bold uppercase tracking-wider text-sm text-white transition-all duration-200 hover:opacity-90"
                      style={{ background: "var(--gradient-orange)" }}
                    >
                      Confirmer la commande
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
