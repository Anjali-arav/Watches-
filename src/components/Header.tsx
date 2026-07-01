import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Heart, ShoppingBag, User as UserIcon, LogOut, LayoutDashboard, ShieldAlert, Menu, X, Landmark } from 'lucide-react';

interface HeaderProps {
  onOpenAuth: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAuth }) => {
  const {
    activeView,
    setActiveView,
    cart,
    wishlist,
    currentUser,
    logout,
    searchQuery,
    setSearchQuery,
    products,
    setSelectedProductId
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchQuery);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setActiveView('products');
    setMobileMenuOpen(false);
  };

  const navigateToView = (view: string) => {
    if (view === 'buynow') {
      // Set to first product or most recent product as a fallback
      const defaultProd = products[0]?.id || 'chrono-elite-gold';
      setSelectedProductId(defaultProd);
    }
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    setActiveView('home');
  };

  return (
    <header id="main-header" className="sticky top-0 z-[100] w-full border-b border-neutral-900/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center">
            <button
              id="header-logo"
              onClick={() => navigateToView('home')}
              className="flex items-center gap-2 group focus:outline-none cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-950 text-gold-400 group-hover:text-gold-300 transition-colors">
                <Landmark className="h-5 w-5" />
              </div>
              <span className="font-serif text-xl font-bold tracking-widest text-neutral-950 uppercase">
                Chrono <span className="text-gold-500">Luxe</span>
              </span>
            </button>
          </div>

          {/* Navigation - Desktop */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-6">
            <button
              id="nav-home"
              onClick={() => navigateToView('home')}
              className={`text-sm font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                activeView === 'home' ? 'text-gold-600 font-semibold' : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              Home
            </button>
            <button
              id="nav-products"
              onClick={() => navigateToView('products')}
              className={`text-sm font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                activeView === 'products' ? 'text-gold-600 font-semibold' : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              Our Products
            </button>
            <button
              id="nav-cart"
              onClick={() => navigateToView('cart')}
              className={`text-sm font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                activeView === 'cart' ? 'text-gold-600 font-semibold' : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              Cart
            </button>
            <button
              id="nav-checkout"
              onClick={() => navigateToView('checkout')}
              className={`text-sm font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                activeView === 'checkout' ? 'text-gold-600 font-semibold' : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              Checkout
            </button>
            <button
              id="nav-buynow"
              onClick={() => navigateToView('buynow')}
              className={`text-sm font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                activeView === 'buynow' ? 'text-gold-600 font-semibold' : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              Buy Now
            </button>
          </nav>

          {/* Search bar & Icons */}
          <div className="hidden lg:flex items-center flex-1 max-w-xs">
            <form id="desktop-search-form" onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                id="desktop-search-input"
                type="text"
                placeholder="Search premium timepieces..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 pl-10 text-xs text-neutral-800 placeholder-neutral-400 focus:border-gold-500 focus:bg-white focus:outline-none transition-all"
              />
              <Search className="absolute left-3.5 top-2.5 h-3.5 w-3.5 text-neutral-400" />
            </form>
          </div>

          <div className="flex items-center gap-4">
            
            {/* Wishlist Button */}
            <button
              id="header-wishlist-btn"
              onClick={() => {
                if (!currentUser) {
                  onOpenAuth();
                } else {
                  navigateToView('customer-dashboard');
                }
              }}
              className="relative p-2 text-neutral-600 hover:text-neutral-950 transition-colors focus:outline-none cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span id="wishlist-badge" className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[9px] font-bold text-black ring-2 ring-white animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              id="header-cart-btn"
              onClick={() => navigateToView('cart')}
              className="relative p-2 text-neutral-600 hover:text-neutral-950 transition-colors focus:outline-none cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span id="cart-badge" className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-950 text-[9px] font-bold text-gold-400 ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Authentication / Profile */}
            {currentUser ? (
              <div className="relative">
                <button
                  id="header-user-menu-btn"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 transition-all cursor-pointer focus:outline-none"
                >
                  <div className="h-6 w-6 rounded-full bg-neutral-950 flex items-center justify-center text-white text-[10px] font-bold">
                    {currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                  </div>
                  <span className="hidden sm:inline text-xs font-semibold text-neutral-700">
                    {currentUser.name.split(' ')[0]}
                  </span>
                </button>

                {profileDropdownOpen && (
                  <div id="profile-dropdown" className="absolute right-0 mt-2 w-52 rounded-lg border border-neutral-100 bg-white p-1.5 shadow-xl ring-1 ring-black/5 animate-fade-in z-[200]">
                    <div className="px-3 py-2 border-b border-neutral-50 mb-1">
                      <p className="text-xs font-bold text-neutral-900 truncate">{currentUser.name}</p>
                      <p className="text-[10px] text-neutral-400 truncate">{currentUser.email}</p>
                    </div>

                    <button
                      id="dropdown-dashboard"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        navigateToView('customer-dashboard');
                      }}
                      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
                    >
                      <LayoutDashboard className="h-4 w-4 text-neutral-400" />
                      My Dashboard
                    </button>

                    {currentUser.role === 'admin' && (
                      <button
                        id="dropdown-admin"
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          navigateToView('admin-dashboard');
                        }}
                        className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs text-gold-600 font-semibold hover:bg-gold-50/50 transition-colors cursor-pointer"
                      >
                        <ShieldAlert className="h-4 w-4 text-gold-500" />
                        Admin Panel
                      </button>
                    )}

                    <button
                      id="dropdown-logout"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 transition-colors border-t border-neutral-50 mt-1 cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                id="header-signin-btn"
                onClick={onOpenAuth}
                className="hidden sm:flex items-center gap-1.5 rounded-full bg-neutral-950 px-4 py-2 text-xs font-medium uppercase tracking-wider text-gold-400 hover:bg-neutral-900 hover:text-gold-300 transition-all cursor-pointer shadow-md focus:outline-none"
              >
                <UserIcon className="h-3.5 w-3.5" />
                Sign In
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-neutral-600 hover:text-neutral-950 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-neutral-900/10 bg-white px-4 py-4 space-y-4 shadow-inner animate-slide-down">
          {/* Mobile Search */}
          <form id="mobile-search-form" onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              id="mobile-search-input"
              type="text"
              placeholder="Search premium timepieces..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-neutral-50 px-4 py-2.5 pl-10 text-xs text-neutral-800 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
            />
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
          </form>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <button
              id="mobile-nav-home"
              onClick={() => navigateToView('home')}
              className={`w-full py-2 text-left text-xs font-semibold uppercase tracking-wider border-b border-neutral-50 cursor-pointer ${
                activeView === 'home' ? 'text-gold-600' : 'text-neutral-600'
              }`}
            >
              Home
            </button>
            <button
              id="mobile-nav-products"
              onClick={() => navigateToView('products')}
              className={`w-full py-2 text-left text-xs font-semibold uppercase tracking-wider border-b border-neutral-50 cursor-pointer ${
                activeView === 'products' ? 'text-gold-600' : 'text-neutral-600'
              }`}
            >
              Our Products
            </button>
            <button
              id="mobile-nav-cart"
              onClick={() => navigateToView('cart')}
              className={`w-full py-2 text-left text-xs font-semibold uppercase tracking-wider border-b border-neutral-50 cursor-pointer ${
                activeView === 'cart' ? 'text-gold-600' : 'text-neutral-600'
              }`}
            >
              Cart ({cartCount})
            </button>
            <button
              id="mobile-nav-checkout"
              onClick={() => navigateToView('checkout')}
              className={`w-full py-2 text-left text-xs font-semibold uppercase tracking-wider border-b border-neutral-50 cursor-pointer ${
                activeView === 'checkout' ? 'text-gold-600' : 'text-neutral-600'
              }`}
            >
              Checkout
            </button>
            <button
              id="mobile-nav-buynow"
              onClick={() => navigateToView('buynow')}
              className={`w-full py-2 text-left text-xs font-semibold uppercase tracking-wider border-b border-neutral-50 cursor-pointer ${
                activeView === 'buynow' ? 'text-gold-600' : 'text-neutral-600'
              }`}
            >
              Buy Now
            </button>

            {currentUser ? (
              <>
                <button
                  id="mobile-nav-dashboard"
                  onClick={() => navigateToView('customer-dashboard')}
                  className="w-full py-2 text-left text-xs font-semibold uppercase tracking-wider border-b border-neutral-50 text-neutral-600 flex items-center gap-2 cursor-pointer"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  My Dashboard
                </button>
                {currentUser.role === 'admin' && (
                  <button
                    id="mobile-nav-admin"
                    onClick={() => navigateToView('admin-dashboard')}
                    className="w-full py-2 text-left text-xs font-semibold uppercase tracking-wider border-b border-neutral-50 text-gold-600 flex items-center gap-2 cursor-pointer"
                  >
                    <ShieldAlert className="h-4 w-4" />
                    Admin Panel
                  </button>
                )}
                <button
                  id="mobile-nav-logout"
                  onClick={handleLogout}
                  className="w-full py-2 text-left text-xs font-semibold uppercase tracking-wider text-rose-600 flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <button
                id="mobile-nav-signin"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full mt-2 py-2.5 bg-neutral-950 text-gold-400 font-semibold text-xs tracking-wider uppercase rounded text-center flex items-center justify-center gap-1 cursor-pointer"
              >
                <UserIcon className="h-4 w-4" />
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
