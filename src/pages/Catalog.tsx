import { useState, useEffect } from "react";
import { Product } from "../types";
import ProductCard from "../components/ProductCard";
import { motion, AnimatePresence } from "motion/react";
import Masonry from "react-masonry-css";
import { useSearchParams } from "react-router-dom";
import { getAssetUrl } from "../lib/assets";

import { products as staticProducts } from "../data/products";

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(staticProducts);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ["All", "Fairy puke twinset", "brallets", "Femme", "bag+top(sets)", "shrugs/mesh sleeves", "Others"];

  const currentHeroImages = filteredProducts.length > 0 
    ? filteredProducts.map(p => p.images[0]).slice(0, 5)
    : ["photos/Fairy Puke Twinset/IMG_0194.PNG"];

  const breakpointColumnsObj = {
    default: 4,
    1400: 3,
    1100: 2,
    700: 2
  };

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        if (data && Array.isArray(data)) {
          setProducts(data);
          setFilteredProducts(data);
        }
      })
      .catch(err => console.log("Note: Running in static mode or API unavailable. Using bundled data."));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % currentHeroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [currentHeroImages.length]);

  useEffect(() => {
    const cat = searchParams.get("category") || "All";
    setSelectedCategory(cat);
    setCurrentImageIndex(0);
  }, [searchParams]);

  useEffect(() => {
    let result = products;
    if (selectedCategory !== "All") {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    setFilteredProducts(result);
  }, [selectedCategory, products]);

  const handleCategoryChange = (cat: string) => {
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Category Hero Slideshow */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative h-[300px] sm:h-[400px] w-full rounded-[40px] overflow-hidden shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${currentImageIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <img 
                src={getAssetUrl(currentHeroImages[currentImageIndex])} 
                alt="Category Hero" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-ink/30"></div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
            <motion.h1 
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-6xl font-serif text-white"
            >
              {selectedCategory === "All" ? "The Full Archive" : selectedCategory}
            </motion.h1>
            <p className="text-white/80 mt-4 font-light tracking-widest text-xs uppercase">
              Hand-looped with intention.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-center mb-12">
           <div className="flex items-center space-x-6 overflow-x-auto pb-4 scrollbar-hide no-scrollbar border-b border-brand-border dark:border-white/5">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-colors ${
                      selectedCategory === cat ? "text-brand-sage" : "text-brand-ink/40 dark:text-white/40"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
          </div>

          <AnimatePresence mode="popLayout">
            <Masonry
              breakpointCols={breakpointColumnsObj}
              className="my-masonry-grid pb-24"
              columnClassName="my-masonry-grid_column"
            >
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </Masonry>
          </AnimatePresence>
      </section>
    </div>
  );
}
