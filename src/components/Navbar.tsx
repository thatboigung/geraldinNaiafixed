import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  cartCount: number;
}

export default function Navbar({ cartCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center gap-4">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-serif tracking-tight font-light text-brand-ink hidden sm:block">
              Naia
            </Link>
            <div className="sm:hidden w-10 h-10 bg-brand-terracotta rounded-full flex items-center justify-center text-white shrink-0">
              <span className="font-serif text-xl">N</span>
            </div>
          </div>

          {/* Search-style Input (Purely Visual) */}
          <div className="flex-grow max-w-2xl px-4 py-2.5 bg-brand-secondary rounded-full border border-brand-border flex items-center space-x-3 text-brand-ink/30">
            <Search size={18} />
            <span className="text-sm font-light mt-0.5">Explore ethereal knits...</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/catalog" className="text-xs font-medium uppercase tracking-widest text-brand-ink/50 hover:text-brand-sage transition-colors">Catalogue</Link>
            <Link to="/blog" className="text-xs font-medium uppercase tracking-widest text-brand-ink/50 hover:text-brand-sage transition-colors">Journal</Link>
            <Link to="/custom" className="text-xs font-medium uppercase tracking-widest text-brand-ink/50 hover:text-brand-sage transition-colors">Custom</Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-brand-sage/10 px-4 py-2 rounded-full border border-brand-sage/10 text-brand-sage">
              <Link to="/cart" className="text-[10px] font-bold uppercase tracking-widest flex items-center">
                Basket
                <span className="ml-2 bg-brand-sage text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px]">
                  {cartCount}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

    </nav>
  );
}
