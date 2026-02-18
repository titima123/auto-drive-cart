import { ShoppingCart, Plus, Zap, Gauge, ArrowUpRight } from "lucide-react";
import { Car } from "@/data/cars";

interface CarCardProps {
  car: Car;
  onAddToCart: (car: Car) => void;
}

export function CarCard({ car, onAddToCart }: CarCardProps) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);

  return (
    <div className="car-card rounded-xl overflow-hidden flex flex-col group">
      {/* Image */}
      <div className="relative overflow-hidden aspect-video bg-muted/20">
        <img
          src={car.image}
          alt={car.name}
          className="car-image w-full h-full object-cover"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="brand-badge">{car.category}</span>
        </div>

        {/* Year */}
        <div className="absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded bg-black/50 backdrop-blur-sm text-muted-foreground">
          {car.year}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Brand & Name */}
        <div className="mb-3">
          <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground mb-1">{car.brand}</p>
          <h3 className="text-xl font-bold leading-tight tracking-wide">{car.model}</h3>
          <div className="accent-line mt-2" />
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{car.description}</p>

        {/* Specs grid */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-muted/20">
            <Zap size={14} className="text-primary flex-shrink-0" />
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Puissance</p>
              <p className="text-xs font-semibold">{car.specs.power}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-muted/20">
            <Gauge size={14} className="text-primary flex-shrink-0" />
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">0-100 km/h</p>
              <p className="text-xs font-semibold">{car.specs.acceleration}</p>
            </div>
          </div>
          <div className="col-span-2 flex items-center gap-2 p-2.5 rounded-lg bg-muted/20">
            <ArrowUpRight size={14} className="text-primary flex-shrink-0" />
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Vitesse max</p>
              <p className="text-xs font-semibold">{car.specs.topSpeed}</p>
            </div>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Prix</p>
            <p className="price-text text-2xl">{formatPrice(car.price)}</p>
          </div>

          <button
            onClick={() => onAddToCart(car)}
            className="flex items-center gap-2 px-5 py-3 rounded font-bold text-sm uppercase tracking-wider text-white transition-all duration-200 hover:opacity-90 active:scale-95 pulse-orange"
            style={{ background: "var(--gradient-orange)" }}
          >
            <ShoppingCart size={16} />
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}
