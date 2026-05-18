import { ReactNode, useEffect, useRef } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import BottomNav from "./BottomNav";
import { motion, AnimatePresence } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const historyStack = useRef<string[]>([]);

  // Native navigation feel: track history internally to handle back button better
  useEffect(() => {
    // Preserve tab history to ensure back button cycles through tabs
    const visitedTabs = JSON.parse(sessionStorage.getItem("visited_tabs") || "[]");
    if (!visitedTabs.includes(location.pathname)) {
      visitedTabs.push(location.pathname);
      sessionStorage.setItem("visited_tabs", JSON.stringify(visitedTabs));
    }

    const handlePopState = (event: PopStateEvent) => {
      // If we are about to exit (state is null) and we have visited other tabs,
      // go to the home tab first for a more native experience
      if (window.history.state === null && location.pathname !== "/") {
        event.preventDefault();
        navigate("/", { replace: true });
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [location.pathname, navigate]);

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-[#121212] transition-colors duration-300 flex overflow-x-hidden">
      <Sidebar />
      <div className="flex-grow flex flex-col min-w-0">
        <TopBar />
        <main className="pt-20 md:ml-20 flex-grow pb-32 md:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
