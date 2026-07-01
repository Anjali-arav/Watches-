import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, Shield, ArrowLeft, Plus, Minus, ShoppingBag, Landmark, MessageSquare } from 'lucide-react';

export const ProductDetailsView: React.FC = () => {
  const {
    products,
    selectedProductId,
    setActiveView,
    setSelectedProductId,
    addToCart,
    toggleWishlist,
    wishlist
  } = useApp();

  const product = products.find((p) => p.id === selectedProductId) || products[0];
  const [activeImg, setActiveImg] = useState<string>(product?.image);
  const [quantity, setQuantity] = useState<number>(1);

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-neutral-500">Loading master horology files...</p>
      </div>
    );
  }

  const handleIncrement = () => {
    if (quantity < product.inventory) {
      setQuantity((q) => q + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  const handleAddToCartClick = () => {
    addToCart(product.id, quantity);
  };

  const handleDirectBuyNowClick = () => {
    setSelectedProductId(product.id);
    setActiveView('buynow');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div id="product-details-view" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-6 space-y-12">
      
      {/* Back Button */}
      <div className="flex">
        <button
          id="details-back-btn"
          onClick={() => setActiveView('products')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-600 hover:text-neutral-950 uppercase tracking-widest transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Catalogue
        </button>
      </div>

      {/* Main Grid: Gallery + Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Column 1: Image Gallery (Left) */}
        <div className="lg:col-span-7 space-y-4">
          <div id="details-large-img-container" className="h-[380px] sm:h-[480px] rounded-xl border border-neutral-200 overflow-hidden bg-neutral-50 shadow-sm">
            <img
              src={activeImg || product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center animate-fade-in"
            />
          </div>

          {/* Gallery Thumbnails */}
          <div id="details-thumbnails-row" className="flex gap-3">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                id={`thumb-${product.id}-${idx}`}
                onClick={() => setActiveImg(imgUrl)}
                className={`h-20 w-20 rounded-md border overflow-hidden bg-neutral-100 transition-all cursor-pointer ${
                  (activeImg === imgUrl || (!activeImg && idx === 0))
                    ? 'border-gold-500 ring-2 ring-gold-500/20 shadow'
                    : 'border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${product.name} view ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Column 2: Spec Sheets & Buy triggers (Right) */}
        <div className="lg:col-span-5 space-y-6 text-left">
          
          {/* Header info */}
          <div className="space-y-2 border-b border-neutral-100 pb-5">
            <span className="text-xs text-neutral-400 font-bold uppercase tracking-widest">{product.brand}</span>
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 leading-tight">
                {product.name}
              </h1>
              <button
                id={`details-wishlist-toggle-${product.id}`}
                onClick={() => toggleWishlist(product.id)}
                className="p-2 border border-neutral-200 rounded-full hover:bg-neutral-50 text-neutral-600 hover:text-rose-600 transition shadow cursor-pointer focus:outline-none"
                aria-label="Wishlist"
              >
                <Star className={`w-4 h-4 ${isWishlisted ? 'text-gold-500 fill-gold-400' : 'text-neutral-400'}`} />
              </button>
            </div>

            {/* Ratings row */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5 text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-current' : 'text-neutral-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-neutral-800">{product.rating} / 5.0</span>
              <span className="text-neutral-300">|</span>
              <span className="text-xs text-neutral-400 font-medium">({product.reviews.length} Client Reviews)</span>
            </div>
          </div>

          {/* Price & Inventory */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-neutral-950">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-base text-neutral-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
              )}
              {product.discountBadge && (
                <span className="bg-gold-100 text-gold-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {product.discountBadge}
                </span>
              )}
            </div>
            
            {/* Inventory status indicator */}
            <p className="text-xs">
              {product.inventory <= 0 ? (
                <span className="text-rose-600 font-bold">● Out of Stock / Commision only</span>
              ) : product.inventory < 8 ? (
                <span className="text-amber-600 font-bold animate-pulse">● Limited Inventory: Only {product.inventory} left in salon</span>
              ) : (
                <span className="text-emerald-600 font-bold">● In Stock: Available for Hand-Delivery</span>
              )}
            </p>
          </div>

          {/* Description */}
          <p className="text-xs leading-relaxed text-neutral-500">
            {product.description}
          </p>

          {/* Quantity Selector & Action row */}
          {product.inventory > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-neutral-800 uppercase tracking-wider">Select Quantity:</span>
                <div className="flex items-center rounded-md border border-neutral-200 bg-neutral-50">
                  <button
                    id="qty-decrement"
                    onClick={handleDecrement}
                    className="p-2 text-neutral-500 hover:text-neutral-950 focus:outline-none transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span id="qty-display" className="w-10 text-center text-xs font-bold font-mono text-neutral-900">{quantity}</span>
                  <button
                    id="qty-increment"
                    onClick={handleIncrement}
                    className="p-2 text-neutral-500 hover:text-neutral-950 focus:outline-none transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  id="add-to-cart-details-btn"
                  onClick={handleAddToCartClick}
                  className="w-full py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-950 font-bold text-xs uppercase tracking-widest rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Shopping Cart
                </button>
                <button
                  id="buy-now-details-btn"
                  onClick={handleDirectBuyNowClick}
                  className="w-full py-3 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-black font-bold text-xs uppercase tracking-widest rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow shadow-gold-500/10"
                >
                  <Landmark className="w-4 h-4" />
                  Direct Buy Now
                </button>
              </div>
            </div>
          )}

          {/* Premium delivery promise banner */}
          <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-100 flex items-start gap-3 mt-4">
            <Shield className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-neutral-800 uppercase tracking-wide">Elite Hand-Delivery Included</h5>
              <p className="text-[10px] text-neutral-400 mt-1">This luxury watch is transported in a custom thermal-shielded case with fully insured air cargo, ensuring absolute perfection upon receipt.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Specifications Table Section */}
      <section id="specs-section" className="border-t border-neutral-200 pt-10 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-xl font-bold tracking-tight text-neutral-900">Technical Specifications</h3>
            <p className="text-xs text-neutral-400 mt-1">Every mechanical calibration, material weight, and crystal standard detailed.</p>
          </div>
          <div className="lg:col-span-8">
            <div className="rounded-lg border border-neutral-200 overflow-hidden bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <tbody>
                  <tr className="border-b border-neutral-100 bg-neutral-50/50">
                    <td className="p-4 font-semibold text-neutral-500 uppercase tracking-wider w-1/3">Brand</td>
                    <td id="spec-brand" className="p-4 font-medium text-neutral-900">{product.specifications.brand}</td>
                  </tr>
                  <tr className="border-b border-neutral-100">
                    <td className="p-4 font-semibold text-neutral-500 uppercase tracking-wider">Chassis Material</td>
                    <td id="spec-material" className="p-4 font-medium text-neutral-900">{product.specifications.material}</td>
                  </tr>
                  <tr className="border-b border-neutral-100 bg-neutral-50/50">
                    <td className="p-4 font-semibold text-neutral-500 uppercase tracking-wider">Dial Type & Caliber</td>
                    <td id="spec-dial" className="p-4 font-medium text-neutral-900">{product.specifications.dialType}</td>
                  </tr>
                  <tr className="border-b border-neutral-100">
                    <td className="p-4 font-semibold text-neutral-500 uppercase tracking-wider">Strap / Band Clasp</td>
                    <td id="spec-strap" className="p-4 font-medium text-neutral-900">{product.specifications.strapType}</td>
                  </tr>
                  <tr className="bg-neutral-50/50">
                    <td className="p-4 font-semibold text-neutral-500 uppercase tracking-wider">Water Resistance</td>
                    <td id="spec-water" className="p-4 font-medium text-neutral-900">{product.specifications.waterResistance}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews-section" className="border-t border-neutral-200 pt-10 text-left space-y-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-gold-500" />
          <h3 className="font-serif text-xl font-bold tracking-tight text-neutral-900">Client Commendations</h3>
        </div>

        {product.reviews.length === 0 ? (
          <p className="text-xs text-neutral-400">No client write-ups exist for this model yet. Be the first to configure your piece.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.map((rev) => (
              <div key={rev.id} className="p-5 rounded-lg border border-neutral-100 bg-neutral-50/50 space-y-3 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-800">{rev.username}</span>
                    <span className="text-[10px] text-neutral-400 font-mono">{rev.date}</span>
                  </div>
                  <div className="flex gap-0.5 text-gold-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-neutral-200'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-xs italic text-neutral-600 leading-relaxed pt-1">
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
