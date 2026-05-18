import { Link } from "react-router-dom";
import { Product } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { getAssetUrl } from "../lib/assets";

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentThumbIndex, setCurrentThumbIndex] = useState(0);

  // Generate a random aspect ratio for masonry effect
  const heights = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[1/1]", "aspect-[2/3]", "aspect-[4/3]"];
  const randomHeight = heights[Math.floor(Math.abs(product.id.toString().split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % heights.length)];

  useEffect(() => {
    let interval: string | number | NodeJS.Timeout | undefined;
    if (isHovered && product.images.length > 1) {
      interval = setInterval(() => {
        setCurrentThumbIndex((prev) => (prev + 1) % product.images.length);
      }, 1000);
    } else if (!isHovered) {
      setCurrentThumbIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, product.images.length]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once : true }}
      className="group break-inside-avoid mb-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`}>
        <div className={`w-full ${randomHeight} bg-brand-secondary dark:bg-black/20 rounded-[24px] overflow-hidden group-hover:opacity-90 transition-all duration-500 shadow-sm relative`}>
          <AnimatePresence mode="wait">
            {product.images.length > 0 && product.images[currentThumbIndex] && (
              <motion.img 
                key={currentThumbIndex}
                src={getAssetUrl(product.images[currentThumbIndex])} 
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none"></div>
          
          {product.images.length > 1 && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-1 px-4">
              {product.images.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1 rounded-full transition-all duration-300 ${
                    currentThumbIndex === i ? "w-4 bg-white" : "w-1 bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
        <div className="mt-3 px-1 flex justify-between items-start">
          <div>
            <p className="text-[9px] uppercase tracking-widest font-bold text-brand-sage mb-0.5">{product.category}</p>
            <h4 className="text-sm font-serif text-brand-ink dark:text-white leading-tight">{product.name}</h4>
          </div>
          <p className="text-sm font-medium text-brand-ink/70 dark:text-white/60">
            ${product.price}
          </p>
        </div>
        <div className="px-1 mt-1">
          <p className="text-[10px] text-brand-ink/40 dark:text-white/30 line-clamp-1 font-light">
            {product.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
