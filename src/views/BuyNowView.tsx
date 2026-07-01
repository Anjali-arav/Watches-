import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Landmark, MapPin, Phone, Mail, User as UserIcon, Plus, Minus, CreditCard, ShieldAlert } from 'lucide-react';

interface BuyNowViewProps {
  onOpenAuth: () => void;
}

export const BuyNowView: React.FC<BuyNowViewProps> = ({ onOpenAuth }) => {
  const {
    selectedProductId,
    products,
    currentUser,
    createDirectOrder,
    setActiveView,
    setPlacedOrder,
    checkoutPaymentMethod,
    setCheckoutPaymentMethod
  } = useApp();

  const product = products.find((p) => p.id === selectedProductId) || products[0];

  const [quantity, setQuantity] = useState<number>(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<'Credit Card' | 'Debit Card' | 'UPI' | 'Cash on Delivery'>(checkoutPaymentMethod);

  // Sync state from context when it changes
  useEffect(() => {
    setPaymentMethod(checkoutPaymentMethod);
  }, [checkoutPaymentMethod]);

  // Pre-populate details from profile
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

  if (!product) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center space-y-4">
        <p className="text-sm text-neutral-500">Retrieving luxury chronometer file...</p>
        <button onClick={() => setActiveView('products')} className="py-2 px-5 bg-neutral-950 text-gold-400 font-bold text-xs uppercase cursor-pointer">
          Browse Watches
        </button>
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

  const handleConfirmOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      onOpenAuth();
      return;
    }

    if (product.inventory < quantity) {
      alert(`Sorry, ${product.name} does not have enough stock.`);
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

    const newOrder = createDirectOrder(product.id, quantity, customerDetails, paymentMethod);
    if (newOrder) {
      setPlacedOrder(newOrder);
      setActiveView('order-confirmation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // 1. Non-logged-in view (Gate direct purchase)
  if (!currentUser) {
    return (
      <div id="buynow-gated-gate" className="mx-auto max-w-xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-neutral-900">Sign In or Register</h2>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed">
            Please sign in or register to complete your order.
          </p>
        </div>
        <button
          id="buynow-gate-auth-btn"
          onClick={onOpenAuth}
          className="inline-flex items-center gap-1.5 rounded-md bg-neutral-950 hover:bg-neutral-900 text-gold-400 font-bold text-xs uppercase tracking-widest px-8 py-3.5 shadow-md cursor-pointer"
        >
          Sign In or Register
        </button>
      </div>
    );
  }

  return (
    <div id="buynow-view" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-8 text-left space-y-8 animate-fade-in">
      <h1 className="font-serif text-3xl font-bold tracking-tight text-neutral-900">Direct Purchase</h1>

      <form id="buynow-form" onSubmit={handleConfirmOrderSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Shipping details (Left Column - col 7) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Coordinates details */}
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-5">
            <h3 className="font-serif text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold-500" />
              Direct Delivery Coordinates
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Recipient Name */}
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Recipient Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-2.5 h-4 w-4 text-neutral-400" />
                  <input
                    id="buynow-name"
                    type="text"
                    required
                    placeholder="Recipient name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Recipient Phone */}
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Primary Contact Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-2.5 h-4 w-4 text-neutral-400" />
                  <input
                    id="buynow-phone"
                    type="tel"
                    required
                    placeholder="Contact phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Transaction Email */}
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Recipient Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-2.5 h-4 w-4 text-neutral-400" />
                  <input
                    id="buynow-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Physical Delivery Address</label>
                <input
                  id="buynow-address"
                  type="text"
                  required
                  placeholder="Street address, Landmark"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                />
              </div>

              {/* City */}
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">City</label>
                <input
                  id="buynow-city"
                  type="text"
                  required
                  placeholder="E.g., Mumbai"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Pincode</label>
                <input
                  id="buynow-pincode"
                  type="text"
                  required
                  pattern="[0-9]{6}"
                  placeholder="E.g., 400001"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-4 py-2 text-xs border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment selector */}
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-3 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-gold-500" />
              Direct Settlement Channel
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
                    name="buynow_payment_choice"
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

        {/* Product summary & Checkout confirmations (Right Column - col 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-5">
            <h3 className="font-serif text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-3">Direct Watch Curation</h3>

            {/* Product card detailed summary */}
            <div className="flex items-start gap-4">
              <div className="h-24 w-24 border border-neutral-100 rounded-lg overflow-hidden bg-neutral-50 shrink-0">
                <img src={product.image} alt={product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest">{product.brand}</span>
                <h4 className="text-sm font-bold text-neutral-900 leading-tight">{product.name}</h4>
                <p className="text-xs font-bold text-gold-600 font-mono">₹{product.price.toLocaleString()}</p>
                <p className="text-[10px] text-neutral-400">Inventory status: {product.inventory} left</p>
              </div>
            </div>

            {/* Direct count selector */}
            <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
              <span className="text-xs font-bold text-neutral-800 uppercase tracking-wider">Purchase Units</span>
              <div className="flex items-center rounded border border-neutral-200 bg-neutral-50">
                <button
                  type="button"
                  onClick={handleDecrement}
                  className="p-1.5 text-neutral-400 hover:text-neutral-950 cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-8 text-center text-xs font-bold font-mono text-neutral-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncrement}
                  className="p-1.5 text-neutral-400 hover:text-neutral-950 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Direct Ledger calculations */}
            <div className="space-y-2.5 border-t border-neutral-100 pt-4 text-xs font-medium text-neutral-500">
              <div className="flex justify-between">
                <span>Unit Price</span>
                <span className="font-bold text-neutral-900 font-mono">₹{product.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Units</span>
                <span className="font-bold text-neutral-900">x {quantity}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Armored Hand-Delivery</span>
                <span className="font-bold text-emerald-600 uppercase">Complimentary</span>
              </div>
            </div>

            <div className="border-t border-neutral-100 pt-4">
              <div className="flex justify-between items-baseline text-sm font-bold text-neutral-950">
                <span className="uppercase tracking-wider text-xs font-serif">Consolidated Sum</span>
                <span id="buynow-grandtotal" className="text-xl font-mono">₹{(product.price * quantity).toLocaleString()}</span>
              </div>
            </div>

            <button
              id="buynow-submit-btn"
              type="submit"
              className="w-full py-4 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-black font-bold text-xs uppercase tracking-widest rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow shadow-gold-500/10 focus:outline-none"
            >
              <Landmark className="w-4 h-4" />
              Complete Instant Purchase
            </button>
          </div>
        </div>

      </form>
    </div>
  );
};
