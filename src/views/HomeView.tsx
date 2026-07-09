import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Star, Award, Shield, Truck, Settings, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HomeView: React.FC = () => {
  const { products, setActiveView, setSelectedProductId, toggleWishlist, wishlist, addToCart } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1600&q=80',
      title: 'Time Meets Elegance',
      subtitle: 'CHRONO LUXE GOLD & CLASSIC SERIES',
      desc: 'Discover unparalleled artistry and engineering crafted to accompany your most significant triumphs.',
      btnText: 'Shop Now',
    },
    {
      image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1600&q=80',
      title: 'Discover Your Perfect Watch',
      subtitle: 'THE PRECISION AUTOMATIC CATALOGUE',
      desc: 'Explore meticulously configured calibers designed for corporate executive leaders and global explorers alike.',
      btnText: 'Explore Collection',
    }
  ];

  // Set SEO metadata on mount
  useEffect(() => {
    document.title = "Luxury Handbags | Premium Designer Bags Online";
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Discover luxury handbags crafted with premium materials and timeless style. Shop elegant designer bags for every occasion with fast delivery.');
  }, []);

  // Auto-advance slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Sections Data Filter
  const featuredWatches = products.slice(0, 3);
  const newArrivals = products.slice(3, 6);
  const bestSellers = products.slice(6, 8);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setActiveView('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDirectBuyNow = (id: string) => {
    setSelectedProductId(id);
    setActiveView('buynow');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-view" className="space-y-16 pb-12">
      
      {/* 2-Slide Hero Carousel */}
      <section id="hero-carousel" className="relative h-[450px] sm:h-[550px] lg:h-[620px] w-full overflow-hidden bg-neutral-950">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background image with luxury dark tint */}
            <div className="absolute inset-0 bg-neutral-950/60 z-10" />
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />

            {/* Slide Content */}
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full text-left">
                <div className="max-w-2xl space-y-4 sm:space-y-6">
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="font-sans text-xs sm:text-sm font-bold tracking-widest text-gold-400 uppercase"
                  >
                    {slides[currentSlide].subtitle}
                  </motion.p>
                  
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight"
                  >
                    {slides[currentSlide].title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl"
                  >
                    {slides[currentSlide].desc}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="pt-4"
                  >
                    <button
                      id={`hero-btn-${currentSlide}`}
                      onClick={() => setActiveView('products')}
                      className="group flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-black px-6 sm:px-8 py-3 font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all duration-200 cursor-pointer shadow-lg shadow-gold-500/10 focus:outline-none"
                    >
                      {slides[currentSlide].btnText}
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel controls */}
        <button
          id="carousel-prev"
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/10 hover:bg-black/40 text-white backdrop-blur-sm transition-all focus:outline-none cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          id="carousel-next"
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/10 hover:bg-black/40 text-white backdrop-blur-sm transition-all focus:outline-none cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Carousel indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              id={`carousel-ind-${index}`}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentSlide === index ? 'w-8 bg-gold-400' : 'w-2 bg-white/40'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Section 1: Featured Watches */}
        <section id="featured-section" className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">The Core Curation</span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">Featured Masterpieces</h2>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-3" />
            <p className="text-xs text-neutral-500 mt-2">Invest in timepieces of legendary status, selected by our chief horologists for outstanding build and aesthetic prestige.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredWatches.map((product) => (
              <ProductCard key={product.id} product={product} onClick={handleProductClick} onToggleWishlist={toggleWishlist} isWishlisted={wishlist.includes(product.id)} onAddToCart={addToCart} onBuyNow={handleDirectBuyNow} />
            ))}
          </div>
        </section>

        {/* Section 2: Why Choose Us */}
        <section id="why-choose-us-section" className="rounded-2xl bg-neutral-950 p-8 sm:p-12 text-white overflow-hidden relative">
          {/* Subtle gold decoration glowing in the corner */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="space-y-4 lg:col-span-1">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Our Promises</span>
              <h2 className="font-serif text-3xl font-bold tracking-tight">The Chrono Luxe Legacy</h2>
              <p className="text-xs leading-relaxed text-neutral-400">
                To own a Chrono Luxe is to join an elite group of worldwide collectors who celebrate precision mechanical artistry and premium status. We back every transaction with absolute corporate guarantees.
              </p>
              <button
                id="promise-explore-btn"
                onClick={() => setActiveView('products')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-400 hover:text-gold-300 transition-colors uppercase tracking-wider cursor-pointer"
              >
                Learn more about our standards
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:col-span-2">
              <div className="p-5 rounded-lg bg-neutral-900 border border-neutral-800 space-y-3">
                <div className="h-10 w-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">100% Authentic Guarantee</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Every watch comes with physical certificates of authenticity, direct hologram stamps, and a unique serial catalog registration.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-neutral-900 border border-neutral-800 space-y-3">
                <div className="h-10 w-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">5-Year Premium Warranty</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Complete horological protection covering timing calibration, physical crystal repairs, bezel polishing, and structural seal adjustments.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-neutral-900 border border-neutral-800 space-y-3">
                <div className="h-10 w-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400">
                  <Truck className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Insured Global Transit</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Free air shipment within premium padded cases, armored transport hand-overs, and digital real-time cargo GPS tracking.
                </p>
              </div>

              <div className="p-5 rounded-lg bg-neutral-900 border border-neutral-800 space-y-3">
                <div className="h-10 w-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-400">
                  <Settings className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Master Watchmaker Service</h4>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Complimentary lifetime cleaning and movement diagnostics performed directly by Swiss-accredited professional horologists.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: New Arrivals */}
        <section id="new-arrivals-section" className="space-y-8">
          <div className="flex flex-col sm:flex-row items-baseline justify-between border-b border-neutral-200 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Fresh Releases</span>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">New Arrivals</h2>
            </div>
            <button
              id="view-all-new-btn"
              onClick={() => setActiveView('products')}
              className="text-xs font-bold text-gold-600 hover:text-gold-700 transition-colors uppercase tracking-widest flex items-center gap-1 mt-2 sm:mt-0 cursor-pointer"
            >
              View Full Catalog
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} onClick={handleProductClick} onToggleWishlist={toggleWishlist} isWishlisted={wishlist.includes(product.id)} onAddToCart={addToCart} onBuyNow={handleDirectBuyNow} isNew />
            ))}
          </div>
        </section>

        {/* Section 4: Best Sellers */}
        <section id="best-sellers-section" className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Most Desired</span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">Best Sellers</h2>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} onClick={handleProductClick} onToggleWishlist={toggleWishlist} isWishlisted={wishlist.includes(product.id)} onAddToCart={addToCart} onBuyNow={handleDirectBuyNow} isBestSeller />
            ))}
          </div>
        </section>

        {/* Section 5: Customer Reviews */}
        <section id="reviews-section" className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Boutique Voices</span>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">Customer Testimonials</h2>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-neutral-50 border border-neutral-100 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex gap-1 text-gold-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xs italic text-neutral-600 leading-relaxed">
                  "The Executive Gold is a masterpiece. The heavy president bracelet, the fluted gold bezel finish, and the day-date complication are exceptional. A statement of ultimate success."
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-100 flex justify-between items-center text-[11px] font-bold text-neutral-800">
                <span>Aditya Birla</span>
                <span className="text-[10px] font-normal text-neutral-400">Verified Buyer</span>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-neutral-50 border border-neutral-100 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex gap-1 text-gold-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xs italic text-neutral-600 leading-relaxed">
                  "I was highly skeptical of buying high-end watches online, but Chrono Luxe exceeded expectations. Hand-delivered in an armored leather box, and with all official certificates."
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-100 flex justify-between items-center text-[11px] font-bold text-neutral-800">
                <span>Anjali Govindavajhula</span>
                <span className="text-[10px] font-normal text-neutral-400">Verified Buyer</span>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-neutral-50 border border-neutral-100 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex gap-1 text-gold-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xs italic text-neutral-600 leading-relaxed">
                  "Absolutely brilliant automatic self-winding movement on the Royal Classic. It sits on the wrist with perfect balance and stays precise down to the millisecond."
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-100 flex justify-between items-center text-[11px] font-bold text-neutral-800">
                <span>Amit Patel</span>
                <span className="text-[10px] font-normal text-neutral-400">Verified Buyer</span>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

// Extracted Product Card for modular reuse
interface ProductCardProps {
  product: any;
  onClick: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (id: string) => void;
  onBuyNow: (id: string) => void;
  isWishlisted: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onClick,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  isNew,
  isBestSeller
}) => {
  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
    >
      {/* Badges / Hearts */}
      <div className="absolute top-3 left-3 z-30 flex flex-col gap-1.5 pointer-events-none">
        {product.discountBadge && (
          <span id={`discount-${product.id}`} className="bg-gold-500 text-black text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
            {product.discountBadge}
          </span>
        )}
        {isNew && (
          <span id={`new-${product.id}`} className="bg-neutral-950 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
            New
          </span>
        )}
        {isBestSeller && (
          <span id={`best-${product.id}`} className="bg-gold-100 border border-gold-300 text-gold-800 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
            Bestseller
          </span>
        )}
      </div>

      <button
        id={`wishlist-toggle-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product.id);
        }}
        className="absolute top-3 right-3 z-30 p-2 rounded-full bg-white/80 hover:bg-white text-neutral-600 hover:text-rose-600 transition-all shadow focus:outline-none cursor-pointer"
        aria-label="Toggle Wishlist"
      >
        <Star className={`w-4 h-4 ${isWishlisted ? 'text-gold-500 fill-gold-400' : 'text-neutral-400'}`} />
      </button>

      {/* Watch Image container */}
      <div
        id={`product-img-btn-${product.id}`}
        onClick={() => onClick(product.id)}
        className="h-72 w-full overflow-hidden bg-neutral-100 relative cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        {/* Hover overlay details button */}
        <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-white/95 backdrop-blur text-black text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-md shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300">
            View Details
          </span>
        </div>
      </div>

      {/* Info Block */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5 text-left">
          <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{product.brand}</span>
          <h3
            onClick={() => onClick(product.id)}
            className="font-serif text-base font-bold text-neutral-900 hover:text-gold-600 transition-colors cursor-pointer"
          >
            {product.name}
          </h3>
          
          {/* Star rating */}
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5 text-gold-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating) ? 'fill-current' : 'text-neutral-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-neutral-500 font-medium">({product.rating})</span>
          </div>
        </div>

        <div className="space-y-4 pt-1">
          {/* Pricing Row */}
          <div className="flex items-baseline gap-2 text-left">
            <span className="text-lg font-bold text-neutral-950">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xs text-neutral-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          {/* Action Row */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              id={`add-to-cart-${product.id}`}
              onClick={() => onAddToCart(product.id)}
              className="py-2 px-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-bold text-xs uppercase tracking-wider rounded-md transition-all cursor-pointer text-center"
            >
              Add To Cart
            </button>
            <button
              id={`buy-now-${product.id}`}
              onClick={() => onBuyNow(product.id)}
              className="py-2 px-3 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-black font-bold text-xs uppercase tracking-wider rounded-md transition-all cursor-pointer text-center"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
