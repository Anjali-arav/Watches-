import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './HomeView';
import { Search, SlidersHorizontal, ArrowUpDown, Filter, RotateCcw } from 'lucide-react';

export const ProductsView: React.FC = () => {
  const {
    products,
    setActiveView,
    setSelectedProductId,
    toggleWishlist,
    wishlist,
    addToCart,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [sortBy, setSortBy] = useState<string>('default');
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  // Available categories
  const categories = ['All', 'Gold', 'Silver', 'Black', 'Classic', 'Smart'];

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

  // Reset filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(100000);
    setSortBy('default');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

        const matchesPrice = product.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // default
      });
  }, [products, searchQuery, selectedCategory, maxPrice, sortBy]);

  return (
    <div id="products-view" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-8 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-neutral-200 pb-5 gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-neutral-900">The Salon Catalogue</h1>
          <p className="text-xs text-neutral-500 mt-1">
            Displaying {filteredProducts.length} premium models meticulously calibrated by hand.
          </p>
        </div>

        {/* Search bar inside view */}
        <div className="flex items-center gap-3 w-full md:max-w-xs">
          <div className="relative flex-1">
            <input
              id="view-search-input"
              type="text"
              placeholder="Search by name, brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-neutral-50 px-4 py-2 pl-10 text-xs text-neutral-800 focus:border-gold-500 focus:bg-white focus:outline-none"
            />
            <Search className="absolute left-3.5 top-2.5 h-3.5 w-3.5 text-neutral-400" />
          </div>
          
          <button
            id="mobile-filters-toggle"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden p-2 border border-neutral-200 rounded-md hover:bg-neutral-50 transition-colors focus:outline-none cursor-pointer"
            aria-label="Filter panel"
          >
            <SlidersHorizontal className="w-4 h-4 text-neutral-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        
        {/* Filters Sidebar - Desktop */}
        <aside id="desktop-filters-sidebar" className="hidden md:block space-y-6 p-6 rounded-xl border border-neutral-200 bg-white sticky top-28 text-left">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <div className="flex items-center gap-1.5 font-bold text-sm text-neutral-900 uppercase tracking-wider">
              <Filter className="w-4 h-4 text-gold-500" />
              Filters
            </div>
            {(searchQuery || selectedCategory !== 'All' || maxPrice < 100000 || sortBy !== 'default') && (
              <button
                id="reset-filters-btn"
                onClick={resetFilters}
                className="text-[10px] text-neutral-400 hover:text-gold-600 font-bold flex items-center gap-0.5 uppercase tracking-wider transition-colors cursor-pointer focus:outline-none"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>

          {/* Categories */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-neutral-950 uppercase tracking-widest">Metal & Category</h4>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  id={`filter-cat-${cat.toLowerCase()}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs py-1.5 px-3 rounded-md text-left transition-all font-medium flex justify-between items-center cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-neutral-950 text-gold-400 font-semibold shadow-md'
                      : 'text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  <span>{cat} Series</span>
                  {selectedCategory === cat && <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3 pt-4 border-t border-neutral-100">
            <div className="flex items-center justify-between text-xs font-bold text-neutral-950 uppercase tracking-widest">
              <span>Budget Limits</span>
              <span className="text-gold-600 font-mono">₹{maxPrice.toLocaleString()}</span>
            </div>
            <input
              id="price-range-slider"
              type="range"
              min="30000"
              max="100000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-gold-500 cursor-ew-resize bg-neutral-200 h-1.5 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
              <span>₹30,000</span>
              <span>₹1,00,000</span>
            </div>
          </div>

          {/* Sorting */}
          <div className="space-y-2.5 pt-4 border-t border-neutral-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-950 uppercase tracking-widest">
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
              <span>Sort Chronograph</span>
            </div>
            <select
              id="sort-select-desktop"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-neutral-50 p-2 text-xs text-neutral-700 focus:border-gold-500 focus:bg-white focus:outline-none"
            >
              <option value="default">Default Catalogue</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">High Customer Rating</option>
            </select>
          </div>
        </aside>

        {/* Mobile Filter Dropdown drawer */}
        {showMobileFilters && (
          <div id="mobile-filters-drawer" className="md:hidden bg-white p-5 rounded-lg border border-neutral-200 text-left space-y-4 shadow-md">
            <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">Advanced Filters</span>
              <button onClick={resetFilters} className="text-[10px] font-bold text-gold-600 uppercase">Clear All</button>
            </div>
            
            {/* Mobile category chips */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-neutral-400 font-bold">Category</span>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 text-xs rounded-full cursor-pointer ${
                      selectedCategory === cat ? 'bg-black text-gold-400 font-bold' : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Price */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span>Budget Limit</span>
                <span className="text-gold-600">₹{maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="30000"
                max="100000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-gold-500"
              />
            </div>

            {/* Mobile Sort */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-neutral-400 font-bold">Sorting</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-2 text-xs border border-neutral-200 bg-neutral-50 rounded focus:outline-none"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <section id="products-catalog-section" className="col-span-1 md:col-span-3">
          {filteredProducts.length === 0 ? (
            <div id="no-products-found" className="text-center py-20 bg-neutral-50 rounded-xl border border-dashed border-neutral-200 space-y-4">
              <SlidersHorizontal className="w-12 h-12 text-neutral-300 mx-auto" />
              <h3 className="font-serif text-lg font-bold text-neutral-800">No Premium Models Match</h3>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                No luxury watches match your current search queries or price boundaries. Try resetting filters.
              </p>
              <button
                id="no-products-reset-btn"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 py-2 px-5 bg-neutral-950 text-gold-400 font-bold text-xs uppercase tracking-wider rounded-md hover:bg-neutral-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Catalogue
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={handleProductClick}
                  onToggleWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                  onAddToCart={addToCart}
                  onBuyNow={handleDirectBuyNow}
                />
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
};
