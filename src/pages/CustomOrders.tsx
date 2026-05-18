import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Trash2, ShoppingBag, ArrowRight, MessageSquare, Edit3 } from "lucide-react";
import { Link } from "react-router-dom";

export default function CustomOrders() {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [notes, setNotes] = useState("");

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    setSubmitted(true);
    setTimeout(() => clearCart(), 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6 max-w-md"
        >
          <div className="w-24 h-24 bg-brand-sage/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <ShoppingBag size={40} className="text-brand-sage" />
            </motion.div>
          </div>
          <h2 className="text-4xl font-serif text-brand-ink dark:text-white">Order Received</h2>
          <p className="text-brand-ink/60 dark:text-white/50 font-light">
            Your selection has been woven into our production sequence. We will reach out via frequency shortly to finalize delivery details.
          </p>
          <Link 
            to="/catalog" 
            className="inline-block mt-8 text-[10px] uppercase tracking-widest font-bold text-brand-sage hover:underline"
          >
            Return to the Archive
          </Link>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">
          <div className="flex-grow space-y-8">
            <div className="border-b border-brand-border dark:border-white/5 pb-8">
              <h1 className="text-4xl sm:text-6xl font-serif text-brand-ink dark:text-white">Custom Vision</h1>
              <p className="text-brand-sage font-bold text-[10px] uppercase tracking-[0.4em] mt-4">Describe the loop you desire</p>
            </div>
            
            <div className="max-w-2xl text-brand-ink/60 dark:text-white/40 font-light leading-relaxed">
              <p>Your collection is currently empty, but your imagination doesn't have to be. Use this space to request a custom creation tailored to your frequency.</p>
            </div>

            <div className="pt-12">
               <Link 
                to="/catalog" 
                className="bg-brand-secondary dark:bg-white/5 text-brand-ink dark:text-white px-8 py-4 rounded-full text-[10px] uppercase tracking-widest font-bold hover:opacity-80 transition-opacity"
              >
                Or Browse the Archive
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-[450px]">
            <div className="bg-white dark:bg-[#1a1a1a] rounded-[48px] px-5 py-8 sm:p-12 border border-brand-border dark:border-white/5 shadow-2xl transition-all duration-300">
              <form onSubmit={handleOrder} className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-serif text-brand-ink dark:text-white mb-8">Manifest Your Idea</h3>
                    
                    <div>
                      <label className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/40 dark:text-white/40 mb-3 block">The Vision</label>
                      <div className="relative">
                        <MessageSquare size={14} className="absolute top-4 left-5 text-brand-ink/20 dark:text-white/20" />
                        <textarea 
                          required
                          placeholder="Describe the silhouette, colors, and the mood of the piece you want us to loop for you..."
                          className="w-full bg-brand-secondary dark:bg-black/20 border-none rounded-3xl pl-12 pr-6 py-4 focus:ring-1 focus:ring-brand-sage outline-none resize-none text-xs font-light placeholder:text-brand-ink/20 min-h-[160px]"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                       <div className="relative">
                        <Edit3 size={14} className="absolute top-1/2 -translate-y-1/2 left-5 text-brand-ink/20 dark:text-white/20" />
                        <input required type="text" placeholder="Full Name" className="w-full bg-brand-secondary dark:bg-black/20 border-none rounded-2xl pl-12 pr-6 py-4 focus:ring-1 focus:ring-brand-sage outline-none text-xs font-light dark:text-white" />
                      </div>
                       <div className="relative">
                        <Edit3 size={14} className="absolute top-1/2 -translate-y-1/2 left-5 text-brand-ink/20 dark:text-white/20" />
                        <input required type="email" placeholder="Email Frequency" className="w-full bg-brand-secondary dark:bg-black/20 border-none rounded-2xl pl-12 pr-6 py-4 focus:ring-1 focus:ring-brand-sage outline-none text-xs font-light dark:text-white" />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-brand-sage text-white py-6 rounded-3xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 transition-all flex items-center justify-center space-x-3 group active:scale-95 shadow-lg shadow-brand-sage/20"
                  >
                    <span>Send Custom Request</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-2" />
                  </button>
                </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
      <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">
        {/* Cart List */}
        <div className="flex-grow space-y-12">
          <div className="border-b border-brand-border dark:border-white/5 pb-8">
            <h1 className="text-4xl sm:text-6xl font-serif text-brand-ink dark:text-white">Your Selection</h1>
            <p className="text-brand-sage font-bold text-[10px] uppercase tracking-[0.4em] mt-4">Review your chosen pieces</p>
          </div>

          <div className="space-y-8">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="flex flex-col sm:flex-row items-center gap-8 group"
                >
                  <div className="w-32 h-40 flex-shrink-0 rounded-2xl overflow-hidden bg-brand-secondary dark:bg-white/5">
                    <img 
                      src={item.images[0]} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="flex-grow text-center sm:text-left space-y-2">
                    <span className="text-brand-sage font-bold text-[9px] uppercase tracking-widest">{item.category}</span>
                    <h3 className="text-xl font-serif text-brand-ink dark:text-white">{item.name}</h3>
                    <p className="text-brand-ink/40 dark:text-white/30 text-xs font-light line-clamp-1">{item.description}</p>
                    
                    <div className="flex items-center justify-center sm:justify-start space-x-6 mt-4">
                      <p className="text-lg font-light text-brand-ink/80 dark:text-white/80">${item.price}</p>
                      <div className="flex items-center border border-brand-border dark:border-white/10 rounded-full px-4 py-1">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 text-brand-ink/40 hover:text-brand-sage transition-colors">–</button>
                        <span className="w-10 text-center text-sm font-serif">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 text-brand-ink/40 hover:text-brand-sage transition-colors">+</button>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-4 text-brand-ink/10 hover:text-red-400 dark:text-white/10 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Summary & Form */}
        <div className="w-full lg:w-[450px]">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[48px] px-5 py-8 sm:p-12 border border-brand-border dark:border-white/5 transition-colors duration-300 space-y-10 shadow-2xl sticky top-32">
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-brand-ink dark:text-white">Order Ritual</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-brand-ink/40 dark:text-white/40">Subtotal</span>
                  <span className="text-brand-ink dark:text-white font-medium">${totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-ink/40 dark:text-white/40">Curated Delivery</span>
                  <span className="text-brand-sage font-bold tracking-widest text-[10px] uppercase">Complimentary</span>
                </div>
                <div className="pt-4 border-t border-brand-border dark:border-white/5 flex justify-between items-end">
                  <span className="text-lg font-serif text-brand-ink dark:text-white">Total</span>
                  <span className="text-3xl font-light text-brand-ink dark:text-white">${totalPrice}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleOrder} className="space-y-8">
              <div className="space-y-6">
                <div>
                  <label className="text-[9px] uppercase tracking-widest font-bold text-brand-ink/40 dark:text-white/40 mb-3 block">Customization & Notes</label>
                  <div className="relative">
                    <MessageSquare size={14} className="absolute top-4 left-5 text-brand-ink/20 dark:text-white/20" />
                    <textarea 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add sizing adjustments, color shifts, or spiritual intentions..."
                      className="w-full bg-brand-secondary dark:bg-black/20 border-none rounded-3xl pl-12 pr-6 py-4 focus:ring-1 focus:ring-brand-sage outline-none resize-none text-xs font-light placeholder:text-brand-ink/20 min-h-[120px]"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="relative">
                    <Edit3 size={14} className="absolute top-1/2 -translate-y-1/2 left-5 text-brand-ink/20 dark:text-white/20" />
                    <input required type="text" placeholder="Full Name" className="w-full bg-brand-secondary dark:bg-black/20 border-none rounded-2xl pl-12 pr-6 py-4 focus:ring-1 focus:ring-brand-sage outline-none text-xs font-light dark:text-white" />
                  </div>
                   <div className="relative">
                    <Edit3 size={14} className="absolute top-1/2 -translate-y-1/2 left-5 text-brand-ink/20 dark:text-white/20" />
                    <input required type="email" placeholder="Email Frequency" className="w-full bg-brand-secondary dark:bg-black/20 border-none rounded-2xl pl-12 pr-6 py-4 focus:ring-1 focus:ring-brand-sage outline-none text-xs font-light dark:text-white" />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-brand-sage text-white py-6 rounded-3xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 transition-all flex items-center justify-center space-x-3 group active:scale-95 shadow-lg shadow-brand-sage/20"
              >
                <span>Finalize Selection</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-2" />
              </button>
            </form>

            <p className="text-[9px] text-center text-brand-ink/40 dark:text-white/30 font-light leading-relaxed px-4">
              By finalizing, you enter our handcrafted production cycle. Each piece is looped to order with cosmic intent.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
