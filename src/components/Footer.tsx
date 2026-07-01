import React from 'react';
import { useApp } from '../context/AppContext';
import { Landmark, Instagram, Facebook, Youtube, Twitter, Mail, Phone, MapPin, ShieldAlert, UserCheck } from 'lucide-react';

interface FooterProps {
  onOpenAuth: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAuth }) => {
  const { setActiveView, currentUser } = useApp();

  const handleCustomerDashboardClick = () => {
    if (!currentUser) {
      onOpenAuth();
    } else {
      setActiveView('customer-dashboard');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminDashboardClick = () => {
    setActiveView('admin-dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-neutral-950 text-neutral-400 border-t border-neutral-900 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-neutral-900 pb-12 mb-12">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500 text-black">
                <Landmark className="h-4.5 w-4.5" />
              </div>
              <span className="font-serif text-lg font-bold tracking-widest text-white uppercase">
                Chrono <span className="text-gold-400">Luxe</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-neutral-500">
              Chrono Luxe is a premier global watch boutique, offering an elite curation of high-end horology. Our timepieces stand as testaments of mechanical art, executive triumph, and lasting heritage.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-gold-400 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-gold-400 transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-gold-400 transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-gold-400 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => { setActiveView('home'); window.scrollTo({ top: 0 }); }} className="hover:text-gold-400 transition-colors cursor-pointer">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('products'); window.scrollTo({ top: 0 }); }} className="hover:text-gold-400 transition-colors cursor-pointer">
                  Explore Watch Catalog
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('cart'); window.scrollTo({ top: 0 }); }} className="hover:text-gold-400 transition-colors cursor-pointer">
                  My Shopping Cart
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('checkout'); window.scrollTo({ top: 0 }); }} className="hover:text-gold-400 transition-colors cursor-pointer">
                  Place Order / Checkout
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Portals */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">Portals & Legal</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  id="footer-customer-dashboard"
                  onClick={handleCustomerDashboardClick}
                  className="flex items-center gap-1.5 hover:text-gold-400 transition-colors text-left cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5 text-gold-500" />
                  Customer Dashboard
                </button>
              </li>
              <li>
                <button
                  id="footer-admin-dashboard"
                  onClick={handleAdminDashboardClick}
                  className="flex items-center gap-1.5 hover:text-gold-400 transition-colors text-left cursor-pointer text-gold-500/90 font-medium"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-gold-400" />
                  Admin Dashboard
                </button>
              </li>
              <li className="pt-1.5 text-neutral-600 text-[11px]">
                <span className="hover:text-neutral-400 transition-colors cursor-pointer block">Privacy Policy</span>
              </li>
              <li className="text-neutral-600 text-[11px]">
                <span className="hover:text-neutral-400 transition-colors cursor-pointer block">Terms & Conditions</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">The Salon</h4>
            <div className="flex items-start gap-2.5 text-xs">
              <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
              <span>Chrono Luxe Grand Salon, 12 Luxury Arcade, MG Road, Mumbai, India - 400001</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" />
              <span>1800-419-LUXE (Toll-Free)</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" />
              <span>concierge@chronoluxe.com</span>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-600">
          <p>© 2026 Chrono Luxe Co. All Rights Reserved. Crafted with pure horological passion.</p>
          <div className="flex gap-4">
            <span>Secure SSL checkout</span>
            <span>Indian Rupee (INR - ₹)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
