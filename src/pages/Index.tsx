import { useRef, useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { CarCard } from "@/components/CarCard";
import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { useCart } from "@/hooks/useCart";
import { cars, brands, categories } from "@/data/cars";
import { Search, SlidersHorizontal } from "lucide-react";

const Index = () => {
  const catalogueRef = useRef<HTMLElement>(null);
  const {
    items, isOpen, setIsOpen, addToCart, removeFromCart, updateQuantity, clearCart, total, count,
  } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeBrand, setActiveBrand] = useState("Toutes");
  const [activeCategory, setActiveCategory] = useState("Toutes");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc" | "default">("default");

  const scrollToCatalogue = () => {
    catalogueRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCheckout = () => {
    setIsOpen(false);
    setCheckoutOpen(true);
  };

  const handleConfirmOrder = () => {
    clearCart();
    setCheckoutOpen(false);
  };

  // Filtering & sorting
  const filtered = cars
    .filter((car) => {
      const matchBrand = activeBrand === "Toutes" || car.brand === activeBrand;
      const matchCat = activeCategory === "Toutes" || car.category === activeCategory;
      const matchSearch = car.name.toLowerCase().includes(search.toLowerCase()) ||
        car.brand.toLowerCase().includes(search.toLowerCase()) ||
        car.model.toLowerCase().includes(search.toLowerCase());
      return matchBrand && matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={count} onOpenCart={() => setIsOpen(true)} />

      {/* Hero */}
      <HeroSection onScrollToCatalogue={scrollToCatalogue} />

      {/* Catalogue */}
      <section ref={catalogueRef} id="catalogue" className="max-w-7xl mx-auto px-6 py-20">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="accent-line" />
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Notre Sélection</span>
          </div>
          <h2 className="text-5xl font-black tracking-tight mb-3">CATALOGUE</h2>
          <p className="text-muted-foreground max-w-lg">
            {filtered.length} véhicule{filtered.length > 1 ? "s" : ""} disponible{filtered.length > 1 ? "s" : ""}
          </p>
        </div>

        {/* Filters bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-10 p-5 rounded-xl bg-card border border-border">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher un modèle, une marque..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-muted/30 border border-border rounded text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-muted-foreground flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-3 py-2.5 bg-muted/30 border border-border rounded text-sm text-foreground focus:outline-none focus:border-primary/50 cursor-pointer"
            >
              <option value="default">Trier par défaut</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        {/* Brand chips */}
        <div className="mb-4">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Marques</p>
          <div className="flex flex-wrap gap-2">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setActiveBrand(brand)}
                className={`filter-chip ${activeBrand === brand ? "active" : ""}`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Category chips */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Catégorie</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`filter-chip ${activeCategory === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cars grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-4">
            <p className="text-xl font-semibold">Aucun résultat trouvé</p>
            <p className="text-sm">Essayez de modifier vos filtres</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-8 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-black tracking-widest uppercase">
              Auto<span className="text-primary">Drive</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 AutoDrive — Tous droits réservés
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-primary transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        items={items}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onClearCart={clearCart}
        total={total}
        onCheckout={handleCheckout}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={items}
        total={total}
        onConfirm={handleConfirmOrder}
      />
    </div>
  );
};

export default Index;
