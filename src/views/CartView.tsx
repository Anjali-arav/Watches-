import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingCart, Plus, Minus, Landmark, ShieldCheck, RefreshCw, Truck, Banknote } from 'lucide-react';

interface CartViewProps {
  onOpenAuth?: () => void;
}

export const CartView: React.FC<CartViewProps> = ({ onOpenAuth }) => {
  const {
    cart,
    products,
    updateCartQuantity,
    removeFromCart,
    setActiveView,
    setSelectedProductId,
    currentUser,
    setCheckoutPaymentMethod
  } = useApp();

  // Map cart items to product details
  const cartDetails = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        ...item,
        product
      };
    })
    .filter((item) => item.product !== undefined);

  const subtotal = cartDetails.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const totalSavings = cartDetails.reduce((sum, item) => {
    if (item.product?.originalPrice) {
      return sum + (item.product.originalPrice - item.product.price) * item.quantity;
    }
    return sum;
  }, 0);

  // Delivery is free for luxury items
  const deliveryCharge = 0;
  const grandTotal = subtotal + deliveryCharge;

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setActiveView('product-details');
  };

  // If the user is not authenticated, require signing in to see cart items
  if (!currentUser) {
    return (
      <div id="cart-signin-prompt" className="mx-auto max-w-2xl px-4 py-20 text-center space-y-8 animate-fade-in">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-neutral-50 border border-neutral-100 text-neutral-400 shadow-sm">
          <ShoppingCart className="h-9 w-9 text-gold-600 animate-pulse" />
        </div>
        
        <div className="space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 bg-gold-50 px-3 py-1 rounded-full">Secure Luxury Access</span>
          <h2 className="font-serif text-3xl font-bold text-neutral-900">Authenticate to View Bag</h2>
          <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
            To view, customize, and secure your luxurious timepieces curation, please sign in or register a private buyer account.
          </p>
        </div>

        {cart.length > 0 && (
          <div className="p-4 bg-neutral-50 border border-neutral-200/60 rounded-xl max-w-sm mx-auto text-left flex items-center gap-3 shadow-sm">
            <div className="h-10 w-10 bg-neutral-950 text-gold-400 rounded-lg flex items-center justify-center font-mono font-bold text-sm shrink-0">
              {cart.length}
            </div>
            <div>
              <p className="text-xs font-bold text-neutral-800">Curation Reserved</p>
              <p className="text-[10px] text-neutral-500">You have {cart.length} exquisite timepiece{cart.length > 1 ? 's' : ''} in your temporary bag.</p>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
          <button
            id="cart-signin-action-btn"
            onClick={onOpenAuth}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-neutral-950 hover:bg-neutral-900 text-gold-400 font-bold text-xs uppercase tracking-widest px-8 py-4 shadow-md cursor-pointer transition-all hover:scale-[1.01]"
          >
            Sign In / Register
          </button>
          <button
            id="cart-return-shop-btn"
            onClick={() => setActiveView('products')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-700 font-bold text-xs uppercase tracking-widest px-8 py-4 cursor-pointer transition-all"
          >
            Explore Catalog
          </button>
        </div>

        <div className="border-t border-neutral-100 pt-6 max-w-sm mx-auto">
          <div className="flex items-center justify-center gap-2 text-neutral-400 text-[10px] uppercase tracking-wider font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>End-to-End Encrypted Protocols</span>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div id="empty-cart-state" className="mx-auto max-w-xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
          <ShoppingCart className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-neutral-900">Your Salon Cart is Empty</h2>
          <p className="text-xs text-neutral-500 max-w-xs mx-auto leading-relaxed">
            Configure your dream timepiece from our collections. We offer direct hand-delivery and master-watchmaker warranties.
          </p>
        </div>
        <button
          id="cart-browse-btn"
          onClick={() => setActiveView('products')}
          className="inline-flex items-center gap-1.5 rounded-md bg-neutral-950 hover:bg-neutral-900 text-gold-400 font-bold text-xs uppercase tracking-widest px-8 py-3.5 shadow-md cursor-pointer"
        >
          Explore Watch Catalog
        </button>
      </div>
    );
  }

  return (
    <div id="cart-view" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-8 text-left space-y-8 animate-fade-in">
      <h1 className="font-serif text-3xl font-bold tracking-tight text-neutral-900">Your Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Cart items list (Left side - col 8) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-xl border border-neutral-200 overflow-hidden bg-white shadow-sm">
            <div className="p-4 bg-neutral-50 border-b border-neutral-100 grid grid-cols-12 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
              <span className="col-span-6">Model Particulars</span>
              <span className="col-span-2 text-center">Price</span>
              <span className="col-span-2 text-center">Qty</span>
              <span className="col-span-2 text-right">Subtotal</span>
            </div>

            <div className="divide-y divide-neutral-100">
              {cartDetails.map((item) => {
                const watch = item.product!;
                return (
                  <div
                    key={item.productId}
                    id={`cart-item-${item.productId}`}
                    className="p-5 grid grid-cols-1 sm:grid-cols-12 items-center gap-4 text-left"
                  >
                    {/* Info */}
                    <div className="col-span-6 flex items-center gap-4">
                      <button
                        onClick={() => handleProductClick(watch.id)}
                        className="h-20 w-20 rounded-md border border-neutral-100 overflow-hidden bg-neutral-50 shrink-0 cursor-pointer"
                      >
                        <img
                          src={watch.image}
                          alt={watch.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                        />
                      </button>
                      <div className="space-y-1">
                        <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest">{watch.brand}</span>
                        <h4
                          onClick={() => handleProductClick(watch.id)}
                          className="text-xs font-bold text-neutral-900 hover:text-gold-600 transition-colors cursor-pointer"
                        >
                          {watch.name}
                        </h4>
                        <button
                          id={`cart-remove-${watch.id}`}
                          onClick={() => removeFromCart(watch.id)}
                          className="inline-flex items-center gap-1 text-[10px] text-neutral-400 hover:text-rose-600 transition-colors font-bold uppercase tracking-wider cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-2 text-center text-xs font-bold text-neutral-900 font-mono">
                      ₹{watch.price.toLocaleString()}
                    </div>

                    {/* Quantity Selector */}
                    <div className="col-span-2 flex justify-center">
                      <div className="flex items-center rounded border border-neutral-200 bg-neutral-50">
                        <button
                          id={`cart-decrement-${watch.id}`}
                          onClick={() => updateCartQuantity(watch.id, item.quantity - 1)}
                          className="p-1.5 text-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span id={`cart-qty-${watch.id}`} className="w-6 text-center text-xs font-bold font-mono text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          id={`cart-increment-${watch.id}`}
                          onClick={() => updateCartQuantity(watch.id, item.quantity + 1)}
                          className="p-1.5 text-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Subtotal */}
                    <div className="col-span-2 text-right text-xs font-bold text-neutral-950 font-mono">
                      ₹{(watch.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center text-xs text-neutral-400">
            <span>Prices are inclusive of standard local custom tariffs</span>
            <button
              id="cart-continue-shopping"
              onClick={() => setActiveView('products')}
              className="text-gold-600 font-bold hover:underline"
            >
              ← Add more watches
            </button>
          </div>
        </div>

        {/* Order Summaries (Right side - col 4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-3">Bill Valuation</h3>
            
            <div className="space-y-3 border-b border-neutral-100 pb-4 text-xs font-medium text-neutral-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span id="cart-subtotal" className="font-bold text-neutral-900 font-mono">₹{subtotal.toLocaleString()}</span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Guaranteed Member Discount</span>
                  <span id="cart-savings" className="font-bold font-mono">- ₹{totalSavings.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Insured Air Delivery</span>
                <span className="font-bold text-emerald-600 uppercase">Complimentary</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline text-sm font-bold text-neutral-900 pt-1">
              <span className="uppercase tracking-wide text-xs">Total Amount</span>
              <span id="cart-grandtotal" className="text-xl font-mono text-neutral-950">₹{grandTotal.toLocaleString()}</span>
            </div>

            <button
              id="cart-checkout-btn"
              onClick={() => {
                setCheckoutPaymentMethod('Credit Card');
                setActiveView('checkout');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3.5 mt-2 bg-neutral-950 hover:bg-neutral-900 active:bg-neutral-950 text-gold-400 font-bold text-xs uppercase tracking-widest rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-neutral-950/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-950"
            >
              <Landmark className="w-4 h-4" />
              Proceed to Secure Checkout
            </button>

            <button
              id="cart-cod-checkout-btn"
              onClick={() => {
                setCheckoutPaymentMethod('Cash on Delivery');
                setActiveView('checkout');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3.5 mt-2 bg-emerald-50 hover:bg-emerald-100/80 active:bg-emerald-100 border border-emerald-200/60 text-emerald-800 font-bold text-xs uppercase tracking-widest rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
            >
              <Truck className="w-4 h-4 text-emerald-600" />
              Order via Cash on Delivery
            </button>
          </div>

          {/* Secure transaction badges */}
          <div className="p-4 rounded-xl border border-neutral-100 bg-neutral-50/50 space-y-2 text-neutral-400 text-[11px]">
            <div className="flex items-center gap-2 text-neutral-700 font-bold uppercase tracking-wider text-[10px]">
              <ShieldCheck className="w-4 h-4 text-gold-500 shrink-0" />
              <span>Security Protocols Verified</span>
            </div>
            <p>Every transaction is guarded by military-grade 256-bit bank SSL encryptions. Handover is protected by secure signature release protocols.</p>
          </div>
        </div>

      </div>
    </div>
  );
};
