import { useState } from "react";
import { ShoppingCart, Menu, X, Zap } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = ["Catalogue", "Marques", "Occasions", "Financement", "Contact"];

  return (
    <header className="nav-glass fixed top-0 left-0 right-0 z-30">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div
            className="flex items-center justify-center w-8 h-8 rounded"
            style={{ background: "var(--gradient-orange)" }}
          >
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-widest uppercase">
            Auto<span className="text-primary">Drive</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#catalogue"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Cart button */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-4 py-2 rounded border border-border hover:border-primary/50 transition-all duration-200 group"
          >
            <ShoppingCart size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-sm font-medium hidden sm:block">Panier</span>
            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold text-white"
                style={{ background: "var(--gradient-orange)" }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-card border-t border-border px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#catalogue"
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2 border-b border-border/50"
              style={{ fontFamily: "Rajdhani, sans-serif", textTransform: "uppercase", letterSpacing: "0.1em" }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
