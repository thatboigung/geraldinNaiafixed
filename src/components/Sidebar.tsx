import { Link, useLocation } from "react-router-dom";
import { Home, Grid, ShoppingBag, Sun, Moon } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import React from "react";

export default function Sidebar() {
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

  const NavItem = ({ to, icon: Icon, label, badge }: { to: string, icon: any, label: string, badge?: number }) => (
    <Link 
      to={to} 
      onClick={(e) => handleNavClick(e, to)}
      className={`p-4 rounded-2xl transition-all duration-300 group relative flex flex-col items-center gap-1 ${
        isActive(to) 
        ? "text-brand-sage" 
        : "text-brand-ink/40 hover:bg-brand-ink/5 dark:text-white/40 dark:hover:bg-white/5"
      }`}
    >
      <Icon size={24} strokeWidth={isActive(to) ? 2.5 : 2} />
      {badge !== undefined && badge > 0 && (
        <span className="absolute top-2 right-2 w-4 h-4 bg-brand-sage text-white text-[8px] rounded-full flex items-center justify-center font-bold">
          {badge}
        </span>
      )}
      <span className="text-[8px] font-bold uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {label}
      </span>
    </Link>
  );

  return (
    <aside className="fixed left-0 top-0 h-full w-20 flex flex-col items-center py-8 z-50 bg-brand-cream/80 dark:bg-[#121212]/80 backdrop-blur-xl border-r border-brand-border/50 dark:border-white/5 transition-all duration-300 hidden md:flex">
      <Link to="/" className="mb-12 transition-transform hover:scale-110">
        <div className="w-10 h-10 bg-brand-ink dark:bg-white/10 rounded-full flex items-center justify-center text-white font-bold text-xs">N</div>
      </Link>

      <nav className="flex flex-col space-y-4 items-center">
        <NavItem to="/" icon={Home} label="Home" />
        <NavItem to="/catalog" icon={Grid} label="Explore" />
        <NavItem to="/custom" icon={ShoppingBag} label="Cart" badge={cartItemCount} />
      </nav>

      <div className="mt-auto flex flex-col space-y-6 items-center">
        <button 
          onClick={toggleTheme}
          className="p-4 rounded-2xl text-brand-ink/40 dark:text-white/40 hover:bg-brand-ink/5 dark:hover:bg-white/5 transition-all flex flex-col items-center gap-1 group"
        >
          {isDark ? <Sun size={24} /> : <Moon size={24} />}
          <span className="text-[8px] font-bold uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Modes</span>
        </button>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-border dark:border-white/10 cursor-pointer hover:border-brand-sage transition-all hover:scale-105 flex items-center justify-center bg-brand-sage/10 text-brand-sage font-bold text-xs">
          NA
        </div>
      </div>
    </aside>
  );
}
