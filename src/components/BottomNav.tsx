import { Link, useLocation } from "react-router-dom";
import { Home, Grid, ShoppingBag, Sun, Moon } from "lucide-react";
import React from "react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function BottomNav() {
  const location = useLocation();
  const { cart } = useCart();
  const { isDark, toggleTheme } = useTheme();

  const isActive = (path: string) => location.pathname === path;
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    if (isActive(path)) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="md:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
      <nav className="bg-white/70 dark:bg-black/70 backdrop-blur-2xl border border-white/20 dark:border-white/5 rounded-[32px] px-6 py-4 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-300">
        <Link 
          to="/" 
          onClick={(e) => handleNavClick(e, "/")}
          className={`p-2 relative flex flex-col items-center gap-1 ${isActive("/") ? "text-brand-sage" : "text-brand-ink/40 dark:text-white/40"}`}
        >
          <Home size={22} strokeWidth={isActive("/") ? 2.5 : 2} />
          <span className="text-[8px] font-bold uppercase tracking-widest leading-none">Home</span>
        </Link>
        <Link 
          to="/catalog" 
          onClick={(e) => handleNavClick(e, "/catalog")}
          className={`p-2 relative flex flex-col items-center gap-1 ${isActive("/catalog") ? "text-brand-sage" : "text-brand-ink/40 dark:text-white/40"}`}
        >
          <Grid size={22} strokeWidth={isActive("/catalog") ? 2.5 : 2} />
          <span className="text-[8px] font-bold uppercase tracking-widest leading-none">Explore</span>
        </Link>
        <Link 
          to="/custom" 
          onClick={(e) => handleNavClick(e, "/custom")}
          className={`p-2 relative flex flex-col items-center gap-1 ${isActive("/custom") ? "text-brand-sage" : "text-brand-ink/40 dark:text-white/40"}`}
        >
          <ShoppingBag size={22} strokeWidth={isActive("/custom") ? 2.5 : 2} />
          {cartItemCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-brand-sage text-white text-[8px] rounded-full flex items-center justify-center font-bold animate-in zoom-in">
              {cartItemCount}
            </span>
          )}
          <span className="text-[8px] font-bold uppercase tracking-widest leading-none">Cart</span>
        </Link>
        <button 
          onClick={toggleTheme}
          className="p-2 flex flex-col items-center gap-1 text-brand-ink/40 dark:text-white/40 hover:text-brand-sage transition-colors"
        >
          {isDark ? <Sun size={22} /> : <Moon size={22} />}
          <span className="text-[8px] font-bold uppercase tracking-widest leading-none">Modes</span>
        </button>
      </nav>
    </div>
  );
}
