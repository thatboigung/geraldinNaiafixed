import { Search, Camera, Bell } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function TopBar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="fixed top-0 left-0 md:left-20 right-0 h-20 bg-brand-cream/80 dark:bg-[#121212]/80 backdrop-blur-xl z-40 px-4 sm:px-8 flex items-center justify-between transition-all duration-300 border-b border-brand-border/50 dark:border-white/5">
      <div className="flex-grow max-w-5xl group">
        {isHome ? (
          <div className="flex items-center h-full">
            <div className="bg-brand-ink dark:bg-white/10 px-6 py-2 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer">
              <span className="text-white text-[11px] font-bold tracking-[0.5em] uppercase">NAIA</span>
            </div>
          </div>
        ) : (
          <div className="relative flex items-center">
            <div className="absolute left-4 text-brand-ink/40 dark:text-white/30 group-focus-within:text-brand-sage transition-colors">
              <Search size={18} />
            </div>
            <input 
              type="text" 
              placeholder="Search for loops, shrugs, or inspiration..."
              className="w-full bg-[#efefef] dark:bg-[#2c2c2c] border-none rounded-full py-3 pl-12 pr-12 text-sm focus:ring-2 focus:ring-brand-sage/20 outline-none transition-all placeholder:text-brand-ink/30 dark:placeholder:text-white/20 dark:text-white"
            />
            <div className="absolute right-4 text-brand-ink/40 dark:text-white/30 cursor-pointer hover:text-brand-sage transition-colors">
              <Camera size={18} />
            </div>
          </div>
        )}
      </div>
      
      <div className="ml-6 hidden sm:flex items-center space-x-2">
        <div className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-brand-ink/5 dark:hover:bg-white/5 cursor-pointer text-brand-ink/60 dark:text-white/60">
           <Bell size={20} />
        </div>
      </div>
    </header>
  );
}
