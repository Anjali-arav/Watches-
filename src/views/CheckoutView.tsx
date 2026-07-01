import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Landmark, MapPin, Phone, Mail, User as UserIcon, ShieldCheck, ShoppingBag, CreditCard, Key } from 'lucide-react';

interface CheckoutViewProps {
  onOpenAuth: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({ onOpenAuth }) => {
  const {
    currentUser,
    cart,
    products,
    createOrder,
    setActiveView,
    setPlacedOrder,
    checkoutPaymentMethod,
    setCheckoutPaymentMethod
  } = useApp();

  // Shipping form fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  // Payment choice
  const [paymentMethod, setPaymentMethod] = useState<'Credit Card' | 'Debit Card' | 'UPI' | 'Cash on Delivery'>(checkoutPaymentMethod);

  // Sync state from context when it changes (e.g. from quick COD button)
  useEffect(() => {
    setPaymentMethod(checkoutPaymentMethod);
  }, [checkoutPaymentMethod]);

  // Load user data if logged in
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setPhone(currentUser.phone || '');
      setEmail(currentUser.email || '');
      setAddress(currentUser.address || '');
      setCity(currentUser.city || '');
      setPincode(currentUser.pincode || '');
    }
  }, [currentUser]);

  // Map cart items
  const cartDetails = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return { ...item, product };
    })
    .filter((item) => item.product !== undefined);

  const subtotal = cartDetails.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const grandTotal = subtotal;

  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      onOpenAuth();
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty. Please add a watch before completing checkout.');
      return;
    }

    const customerDetails = {
      name,
      phone,
      email,
      address,
      city,
      pincode
    };

    const newOrder = createOrder(customerDetails, paymentMethod);
    if (newOrder) {
      setPlacedOrder(newOrder);
      setActiveView('order-confirmation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // 1. Non-logged-in view (Gate checkout)
  if (!currentUser) {
    return (
      <div id="checkout-gated-gate" className="mx-auto max-w-xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-neutral-900">Sign In or Register</h2>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed">
            Please sign in or register to complete your order.
          </p>
        </div>
        <button
          id="checkout-gate-auth-btn"
          onClick={onOpenAuth}
          className="inline-flex items-center gap-1.5 rounded-md bg-neutral-950 hover:bg-neutral-900 text-gold-400 font-bold text-xs uppercase tracking-widest px-8 py-3.5 shadow-md cursor-pointer"
        >
          Sign In or Register
        </button>
      </div>
    );
  }

  // 2. Empty cart view
  if (cart.length === 0) {
    return (
      <div id="checkout-empty-cart" className="mx-auto max-w-xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-neutral-900">Your Cart is Empty</h2>
        <p className="text-xs text-neutral-500">Add models to your shopping bag before continuing to checkout.</p>
        <button
          onClick={() => setActiveView('products')}
          className="inline-flex items-center gap-1.5 rounded-md bg-neutral-950 hover:bg-neutral-900 text-gold-400 font-bold text-xs uppercase tracking-widest px-8 py-3.5 shadow-md cursor-pointer"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  return (
    <div id="checkout-view" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-8 text-left space-y-8 animate-fade-in">
      <h1 className="font-serif text-3xl font-bold tracking-tight text-neutral-900">Secure Checkout</h1>

      <form id="checkout-form" onSubmit={handlePlaceOrderSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Checkout Forms (Left side - col 7) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Customer Details Block */}
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-5">
            <h3 className="font-serif text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold-500" />
              Luxury Hand-Delivery Coordinates
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Recipient Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-2.5 h-4 w-4 text-neutral-400" />
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    placeholder="E.g., Anjali Govindavajhula"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Primary Contact Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-2.5 h-4 w-4 text-neutral-400" />
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    placeholder="E.g., +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Secure Transaction Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-2.5 h-4 w-4 text-neutral-400" />
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Full Address */}
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Physical Delivery Address</label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  placeholder="House/Apartment No, Building Name, Street Landmark"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                />
              </div>

              {/* City */}
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">City</label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  placeholder="E.g., Bengaluru"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Pincode / Postal Code</label>
                <div className="relative">
                  <Key className="absolute left-3.5 top-2.5 h-4 w-4 text-neutral-400" />
                  <input
                    id="checkout-pincode"
                    type="text"
                    required
                    pattern="[0-9]{6}"
                    placeholder="E.g., 560001"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Options Block */}
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-3 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-gold-500" />
              Encrypted Settlement Channel
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'Credit Card', label: 'Credit Card', desc: 'Secure bank clearance' },
                { id: 'Debit Card', label: 'Debit Card', desc: 'Standard bank debit' },
                { id: 'UPI', label: 'UPI (GPay / PhonePe)', desc: 'Instant smartphone dispatch' },
                { id: 'Cash on Delivery', label: 'Cash on Delivery (CoD)', desc: 'Secure hand-to-hand verify' }
              ].map((pm) => (
                <label
                  key={pm.id}
                  className={`p-4 rounded-lg border text-left flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === pm.id
                      ? 'border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment_choice"
                    checked={paymentMethod === pm.id}
                    onChange={() => {
                      setPaymentMethod(pm.id as any);
                      setCheckoutPaymentMethod(pm.id as any);
                    }}
                    className="mt-1 accent-neutral-950 shrink-0"
                  />
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block">{pm.label}</span>
                    <span className="text-[10px] text-neutral-400 mt-0.5 block">{pm.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Order Summaries & Checkout Confirmation (Right side - col 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-5">
            <h3 className="font-serif text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-3">Purchase Summary</h3>

            {/* List of checkout items */}
            <div className="divide-y divide-neutral-100 max-h-56 overflow-y-auto pr-2">
              {cartDetails.map((item) => {
                const watch = item.product!;
                return (
                  <div key={item.productId} className="py-3 flex items-center gap-3 text-xs justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-10 w-10 border border-neutral-100 rounded overflow-hidden bg-neutral-50 shrink-0">
                        <img src={watch.image} alt={watch.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h5 className="font-bold text-neutral-900 truncate">{watch.name}</h5>
                        <p className="text-[10px] text-neutral-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold font-mono text-neutral-900 shrink-0">₹{(watch.price * item.quantity).toLocaleString()}</span>
                  </div>
                );
              })}
            </div>

            {/* Price lines */}
            <div className="space-y-2.5 border-t border-neutral-100 pt-4 text-xs font-medium text-neutral-500">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-bold text-neutral-900 font-mono">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Armored Air Express</span>
                <span className="font-bold text-emerald-600 uppercase">Complimentary</span>
              </div>
            </div>

            <div className="border-t border-neutral-100 pt-4">
              <div className="flex justify-between items-baseline text-sm font-bold text-neutral-950">
                <span className="uppercase tracking-wider text-xs">Total Ledger</span>
                <span id="checkout-grandtotal" className="text-xl font-mono">₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              id="checkout-submit-btn"
              type="submit"
              className="w-full py-4 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-black font-bold text-xs uppercase tracking-widest rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow shadow-gold-500/10 focus:outline-none"
            >
              <Landmark className="w-4 h-4" />
              Complete Transaction & Order
            </button>
          </div>

          <div className="p-4 rounded-xl border border-neutral-100 bg-neutral-50/50 space-y-1 text-[11px] text-neutral-400">
            <h5 className="text-[10px] font-bold text-neutral-800 uppercase tracking-wide">Signature Policy Notice</h5>
            <p>Our hand-delivery agent will require a digital signature verification matching recipient's registered photo ID card upon handover of physical cargo.</p>
          </div>
        </div>

      </form>
    </div>
  );
};
