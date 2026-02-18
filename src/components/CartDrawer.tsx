import { ShoppingCart, Minus, Plus, X, Trash2 } from "lucide-react";
import { CartItem } from "@/hooks/useCart";

interface CartDrawerProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, qty: number) => void;
  onClearCart: () => void;
  total: number;
  onCheckout: () => void;
}

export function CartDrawer({
  items,
  isOpen,
  onClose,
  onRemove,
  onUpdateQuantity,
  onClearCart,
  total,
  onCheckout,
}: CartDrawerProps) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`cart-drawer fixed right-0 top-0 z-50 h-full w-full max-w-md flex flex-col transition-transform duration-400 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-3">
            <ShoppingCart className="text-primary" size={22} />
            <h2 className="text-xl font-bold tracking-wide">Mon Panier</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-accent transition-colors"
          >
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground">
              <ShoppingCart size={48} strokeWidth={1} />
              <p className="text-center font-medium">Votre panier est vide</p>
              <p className="text-sm text-center">Explorez notre catalogue et ajoutez des véhicules</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.car.id}
                className="flex gap-4 p-4 rounded-lg bg-muted/30 border border-border group"
              >
                <div className="w-20 h-16 rounded-md overflow-hidden flex-shrink-0">
                  <img
                    src={item.car.image}
                    alt={item.car.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">{item.car.brand}</p>
                      <p className="font-semibold text-sm leading-tight truncate">{item.car.model}</p>
                    </div>
                    <button
                      onClick={() => onRemove(item.car.id)}
                      className="p-1 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 bg-background rounded border border-border">
                      <button
                        onClick={() => onUpdateQuantity(item.car.id, item.quantity - 1)}
                        className="p-1.5 hover:text-primary transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.car.id, item.quantity + 1)}
                        className="p-1.5 hover:text-primary transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="price-text text-sm">{formatPrice(item.car.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-border space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">Sous-total</span>
              <span className="price-text text-xl">{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              * TVA incluse · Livraison sur devis
            </p>

            <button
              onClick={onCheckout}
              className="w-full py-3.5 rounded font-bold uppercase tracking-wider text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: "var(--gradient-orange)", color: "white" }}
            >
              Commander →
            </button>

            <button
              onClick={onClearCart}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-muted-foreground hover:text-destructive text-sm transition-colors"
            >
              <Trash2 size={14} />
              Vider le panier
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
