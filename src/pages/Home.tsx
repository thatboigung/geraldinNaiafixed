import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { Product } from "../types";
import Masonry from "react-masonry-css";
import { motion, AnimatePresence } from "motion/react";
import { getAssetUrl } from "../lib/assets";

import { products as staticProducts } from "../data/products";

const heroImages = [
  "photos/Fairy Puke Twinset/IMG_0193.JPG.jpeg",
  "photos/FEMME/Dehanna/IMG_0255.PNG",
  "photos/bag+top/Bow set(top+bag)/IMG_0250.PNG"
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        if (data && Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch(err => console.log("Static mode: Using bundled data"));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const categories = ["Fairy puke twinset", "brallets", "Femme", "bag+top(sets)", "shrugs/mesh sleeves", "Others"];

  const breakpointColumnsCategories = {
    default: 5,
    1100: 3,
    700: 2
  };

  const breakpointColumnsGallery = {
    default: 6,
    1400: 5,
    1100: 3,
    700: 2
  };

  return (
    <div className="min-h-screen">
      {/* Categories Section - Pinterest Style */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
           <h1 className="text-xl font-serif text-brand-ink dark:text-white transition-colors duration-300">Curated Collections</h1>
        </div>
        
        <Masonry
          breakpointCols={breakpointColumnsCategories}
          className="my-masonry-grid"
          columnClassName="my-masonry-grid_column"
        >
          {categories.map((cat, index) => {
            const aspectRatios = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[1/1]", "aspect-[2/3]", "aspect-[4/6]"];
            const aspect = aspectRatios[index % aspectRatios.length];
            const catImage = products.find(p => p.category === cat)?.images[0] || (products.length > 0 ? products[index % products.length].images[0] : null);
            return (
              <Link 
                key={cat} 
                to={`/catalog?category=${encodeURIComponent(cat)}`}
                className="group block mb-6 px-1"
              >
                <div className={`w-full ${aspect} bg-brand-secondary dark:bg-black/20 rounded-[32px] overflow-hidden transition-all duration-500 group-hover:scale-[0.98] group-hover:opacity-90 shadow-sm relative`}>
                  {catImage && (
                    <motion.img 
                      src={getAssetUrl(catImage)} 
                      alt={cat} 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      loading="lazy"
                      className="w-full h-full object-cover" 
                    />
                  )}
                  <div className="absolute inset-0 bg-black/5"></div>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-ink dark:text-white transition-colors">
                    {cat}
                  </span>
                </div>
              </Link>
            );
          })}
        </Masonry>
      </section>

      {/* Header with Background Slider */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="relative h-[500px] sm:h-[600px] w-full rounded-[48px] overflow-hidden group shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img 
                src={getAssetUrl(heroImages[currentImageIndex])} 
                alt="Studio Background" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-ink/40 mix-blend-multiply"></div>
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-20 space-y-6">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-brand-sage font-bold text-[10px] uppercase tracking-[0.5em]"
            >
              The Studio Ritual
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl sm:text-7xl font-serif text-white leading-[1.1] font-light max-w-4xl"
            >
              Slowing down to the rhythm of the stitch.
            </motion.h2>
          </div>

          <div className="absolute bottom-10 right-10 flex space-x-2">
            {heroImages.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  currentImageIndex === i ? "w-8 bg-brand-sage" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Text Below Header (Keep your custom request) */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <p className="text-xl sm:text-2xl font-serif text-brand-ink/70 dark:text-white/60 leading-relaxed transition-colors duration-300">
            A sustainable archive of hand-looped knitwear, designed for the ethereal and the everyday. 
            We create with a deep respect for the fiber and the finished form.
          </p>
        </div>
      </section>

      {/* Gallery Section - More Pinterest-like */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="mt-12 mb-8">
           <h1 className="text-2xl font-serif text-brand-ink dark:text-white transition-colors duration-300">Explore Feed</h1>
        </div>
        
        <Masonry
          breakpointCols={breakpointColumnsGallery}
          className="my-masonry-grid"
          columnClassName="my-masonry-grid_column"
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Masonry>

        {/* Web Content / Narrative Section */}
        <div className="mt-32 max-w-4xl">
            <h2 className="text-4xl sm:text-6xl font-serif text-brand-ink dark:text-white leading-tight mb-12">
              Each piece is hand-looped with patience and intention.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-brand-ink/60 dark:text-white/40 font-light leading-relaxed">
              <div className="space-y-6">
                <p>
                  Naia Artistry was founded by Geraldin Knife on the belief that garments should carry the frequency of their creation. As an artist and fashion designer, Geraldin ignores the rush of industrial manufacturing in favor of the rhythmic, meditative loop of the hook.
                </p>
                <p>
                  Working exclusively with sustainable fibers and natural dyes, each collection is a limited exploration of texture and silhouette. We don't just make clothes; we weave narratives that settle into your everyday lives.
                </p>
              </div>
              <div className="space-y-6 text-sm md:text-base">
                <p>
                  Based in our sun-drenched studio, we draw inspiration from the organic chaos of the shoreline and the structured elegance of modern architecture. Our "Fairy Puke" series, in particular, celebrates the beauty in discordant color and unexpected texture.
                </p>
                <p className="pt-6 font-bold uppercase tracking-[0.2em] text-[10px] text-brand-sage">
                  Explore the journey of the loop.
                </p>
              </div>
            </div>
          </div>

        {/* Journal Section (Blog) */}
        <div className="mt-40 border-t border-brand-border dark:border-white/5 pt-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-brand-sage font-bold text-[10px] uppercase tracking-[0.4em] block mb-2">The Archive</span>
              <h2 className="text-3xl font-serif text-brand-ink dark:text-white">From Geraldin Knife</h2>
            </div>
            <Link to="/blog" className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 dark:text-white/40 hover:text-brand-sage transition-colors">
              View All Entries
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "The Frequency of Slow Fashion", 
                excerpt: "Exploring why the time it takes to create a garment defines its value in a fast-paced world.",
                date: "May 12, 2024",
                image: "photos/Fairy Puke Twinset/IMG_0195.PNG"
              },
              { 
                title: "Dyeing with the Seasons", 
                excerpt: "A guide to the natural pigments we've harvested this spring, from lichen to onion skins.",
                date: "April 28, 2024",
                image: "photos/brallets/crochet bralette/IMG_0186.JPG.jpeg"
              },
              { 
                title: "The Architecture of a Loop", 
                excerpt: "How structural engineering principles inform the silhouette of our latest shrug collection.",
                date: "April 15, 2024",
                image: "photos/shrug-meshsleeves/mesh shrug top/IMG_0214.PNG"
              }
            ].map((post, i) => (
              <Link key={i} to="/blog" className="group space-y-4">
                <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-brand-secondary dark:bg-black/20 relative shadow-sm">
                  <motion.img 
                    src={getAssetUrl(post.image)} 
                    alt={post.title} 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[9px] uppercase tracking-widest font-bold text-brand-sage">{post.date}</p>
                  <h3 className="text-lg font-serif text-brand-ink dark:text-white group-hover:text-brand-sage transition-colors leading-tight">{post.title}</h3>
                  <p className="text-sm text-brand-ink/60 dark:text-white/40 font-light line-clamp-2">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Courses Section */}
        <div className="mt-40 bg-brand-ink dark:bg-black rounded-[64px] px-8 py-20 sm:p-24 relative overflow-hidden group shadow-2xl transition-colors duration-300">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-sage/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-sage/20 transition-colors animate-pulse"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <span className="text-brand-sage font-bold text-[10px] uppercase tracking-[0.4em]">Mastery & Mentorship</span>
              <h2 className="text-4xl sm:text-6xl font-serif text-white leading-[1.1]">
                Learn the Art of the Loop.
              </h2>
              <p className="text-white/60 font-light text-lg leading-relaxed max-w-lg">
                We are opening our studio secrets to a selective cohort. From foundational stitches to advanced sculptural garment construction, join our immersive tutorials.
              </p>
              
              <ul className="space-y-4 text-white/80">
                {["Structural Crochet Foundations", "Natural Dyeing Workshops", "Zero-Waste Pattern Development"].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-sage"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur-md px-5 py-8 sm:p-12 rounded-[40px] border border-white/10 shadow-xl">
              <h3 className="text-xl font-serif text-white mb-8">Request Early Access</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/40 mb-2 block">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="Ethereal Being"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-brand-sage/20 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/40 mb-2 block">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="you@frequency.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-brand-sage/20 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/40 mb-2 block">Interest Level</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:ring-2 focus:ring-brand-sage/20 transition-all text-sm appearance-none cursor-pointer">
                    <option className="bg-brand-ink">Beginner Loopist</option>
                    <option className="bg-brand-ink">Intermediate Weaver</option>
                    <option className="bg-brand-ink">Advanced Sculptor</option>
                  </select>
                </div>
                <button className="w-full bg-brand-sage hover:bg-brand-sage/90 text-white font-bold py-5 rounded-2xl transition-all shadow-lg shadow-brand-sage/20 uppercase tracking-[0.2em] text-[10px]">
                  Join the Waitlist
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
