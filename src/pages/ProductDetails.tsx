import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Product } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Star, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { getAssetUrl } from "../lib/assets";

import { useCart } from "../context/CartContext";
import { products as staticProducts } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.id) {
          setProduct(data);
        } else {
          // Fallback to static data
          const found = staticProducts.find(p => p.id === id);
          if (found) setProduct(found);
        }
        setLoading(false);
      })
      .catch(() => {
        // Fallback to static data
        const found = staticProducts.find(p => p.id === id);
        if (found) setProduct(found);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity });
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-sage border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-serif text-brand-ink mb-4">Piece not found.</h2>
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-brand-sage font-bold uppercase tracking-widest text-xs"
        >
          <ChevronLeft size={16} />
          <span>Return to Archive</span>
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-brand-ink/40 dark:text-white/40 hover:text-brand-sage transition-colors mb-12 py-2"
        >
          <ChevronLeft size={18} />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Back to Gallery</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
          {/* Images Section */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-[4/5] rounded-[48px] overflow-hidden bg-brand-secondary dark:bg-black/20 shadow-2xl relative"
            >
              {product.images.length > 0 && product.images[selectedImage] && (
                <motion.img 
                  key={selectedImage}
                  src={getAssetUrl(product.images[selectedImage])} 
                  alt={product.name} 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  loading="eager" // Main product image should be eager
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute top-8 right-8 bg-white/90 dark:bg-black/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
                <p className="text-brand-sage text-[10px] font-bold uppercase tracking-widest">
                  100% Sustainable
                </p>
              </div>
            </motion.div>
            
            {product.images.length > 1 && (
              <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 w-24 h-32 rounded-2xl overflow-hidden border-2 transition-all duration-300 bg-brand-secondary ${
                      selectedImage === i ? "border-brand-sage scale-105" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    {img && (
                      <img 
                        src={getAssetUrl(img)} 
                        alt="" 
                        loading="lazy"
                        className="w-full h-full object-cover" 
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="mb-8">
              <span className="text-brand-sage font-bold text-[10px] uppercase tracking-[0.4em] block mb-4">
                {product.category}
              </span>
              <h1 className="text-5xl sm:text-7xl font-serif text-brand-ink dark:text-white leading-[1.1] mb-6">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-6 mb-8">
                <p className="text-3xl font-light text-brand-ink/80 dark:text-white/80 transition-colors">
                  ${product.price}
                </p>
                <div className="flex items-center space-x-1 text-brand-sage">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                      className={i < Math.floor(product.rating) ? "" : "opacity-30"}
                    />
                  ))}
                  <span className="text-[10px] font-bold uppercase tracking-widest ml-2 text-brand-ink/40 dark:text-white/40">
                    ({product.rating})
                  </span>
                </div>
              </div>

              <p className="text-lg text-brand-ink/60 dark:text-white/50 font-light leading-relaxed mb-10">
                {product.description}
              </p>
            </div>

            <div className="space-y-10">
              {product.customizable && (
                <div className="space-y-4">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 dark:text-white/40">Custom Options Available</p>
                  <div className="flex flex-wrap gap-2">
                    {product.options?.map((opt) => (
                      <span key={opt} className="px-4 py-2 border border-brand-border dark:border-white/10 rounded-full text-[10px] uppercase tracking-widest font-bold text-brand-ink/60 dark:text-white/50">
                        {opt}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-6">
                <div className="flex items-center border border-brand-border dark:border-white/10 rounded-full h-16 px-6">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 text-xl font-light hover:text-brand-sage transition-colors"
                  >
                    –
                  </button>
                  <span className="w-12 text-center font-serif text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 text-xl font-light hover:text-brand-sage transition-colors"
                  >
                    +
                  </button>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  className={`flex-grow h-16 rounded-full flex items-center justify-center space-x-3 transition-all transform active:scale-95 shadow-xl ${
                    isAdded ? "bg-brand-sage text-white" : "bg-brand-ink dark:bg-brand-sage text-white hover:opacity-90"
                  }`}
                >
                  {isAdded ? (
                    <span className="text-[11px] uppercase tracking-[0.2em] font-bold">Added to Ritual</span>
                  ) : (
                    <span className="text-[11px] uppercase tracking-[0.2em] font-bold">Add to Collection</span>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-brand-border dark:border-white/5">
                {[
                  { icon: ShieldCheck, title: "Artisan Quality", desc: "Hand-looped excellence" },
                  { icon: Truck, title: "Global Courier", desc: "Eco-friendly shipping" },
                  { icon: RefreshCw, title: "Conscious Returns", desc: "30-day ritual window" }
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <item.icon size={20} className="text-brand-sage" />
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-ink dark:text-white">{item.title}</h4>
                    <p className="text-[10px] text-brand-ink/40 dark:text-white/30 font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
