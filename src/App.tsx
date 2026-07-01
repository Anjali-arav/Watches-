import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SignInModal } from './components/SignInModal';
import { ToastContainer } from './components/Toast';

// Views
import { HomeView } from './views/HomeView';
import { ProductsView } from './views/ProductsView';
import { ProductDetailsView } from './views/ProductDetailsView';
import { CartView } from './views/CartView';
import { CheckoutView } from './views/CheckoutView';
import { OrderConfirmationView } from './views/OrderConfirmationView';
import { BuyNowView } from './views/BuyNowView';
import { CustomerDashboardView } from './views/CustomerDashboardView';
import { AdminDashboardView } from './views/AdminDashboardView';

function MainLayout() {
  const { activeView, toasts, removeToast } = useApp();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'products':
        return <ProductsView />;
      case 'product-details':
        return <ProductDetailsView />;
      case 'cart':
        return <CartView onOpenAuth={() => setAuthModalOpen(true)} />;
      case 'checkout':
        return <CheckoutView onOpenAuth={() => setAuthModalOpen(true)} />;
      case 'order-confirmation':
        return <OrderConfirmationView />;
      case 'buynow':
        return <BuyNowView onOpenAuth={() => setAuthModalOpen(true)} />;
      case 'customer-dashboard':
        return <CustomerDashboardView />;
      case 'admin-dashboard':
        return <AdminDashboardView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-800 antialiased font-sans">
      
      {/* Sticky Premium Header */}
      <Header onOpenAuth={() => setAuthModalOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1 bg-white">
        {renderView()}
      </main>

      {/* Premium Footer */}
      <Footer onOpenAuth={() => setAuthModalOpen(true)} />

      {/* Sign In & Register Modal popup */}
      {authModalOpen && (
        <SignInModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      )}

      {/* Floating Animated Toast Notifications */}
      <ToastContainer />

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
