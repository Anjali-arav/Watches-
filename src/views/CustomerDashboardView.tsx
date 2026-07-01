import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User as UserIcon, ShoppingBag, Heart, MapPin, LogOut, Save, ShieldCheck, CheckCircle2, ChevronRight, Compass } from 'lucide-react';

export const CustomerDashboardView: React.FC = () => {
  const {
    currentUser,
    orders,
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    updateProfile,
    logout,
    setActiveView,
    setSelectedProductId
  } = useApp();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist'>('orders');

  // Profile Form States
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [city, setCity] = useState(currentUser?.city || '');
  const [pincode, setPincode] = useState(currentUser?.pincode || '');

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center space-y-4">
        <p className="text-sm text-neutral-500">Please authenticate to load your luxury profile.</p>
      </div>
    );
  }

  // Filter orders of current user
  const userOrders = orders.filter((o) => o.userId === currentUser.id);

  // Filter wishlist items
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      phone,
      address,
      city,
      pincode
    });
  };

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setActiveView('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoutClick = () => {
    logout();
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="customer-dashboard-view" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-8 text-left space-y-8 animate-fade-in">
      
      {/* Header Profile Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200 pb-6 gap-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-neutral-950 text-gold-400 flex items-center justify-center text-xl font-bold border border-gold-500/20 shadow-md">
            {currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2)}
          </div>
          <div>
            <h1 id="dashboard-title" className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">{currentUser.name}</h1>
            <p className="text-xs text-neutral-400 mt-0.5">Private Account Portal • Role: {currentUser.role === 'admin' ? 'Co-Administrator' : 'Exclusive Client'}</p>
          </div>
        </div>
        <button
          id="dashboard-logout-btn"
          onClick={handleLogoutClick}
          className="inline-flex items-center gap-1.5 py-2 px-4 rounded border border-rose-200 hover:bg-rose-50 text-rose-600 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer focus:outline-none"
        >
          <LogOut className="w-3.5 h-3.5" />
          Logout Safely
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Tabs (Left - col 3) */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 border-b lg:border-b-0 border-neutral-100">
          <button
            id="tab-btn-orders"
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-all text-left shrink-0 cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-neutral-950 text-gold-400 shadow'
                : 'text-neutral-600 hover:bg-neutral-50'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            My Orders ({userOrders.length})
          </button>
          
          <button
            id="tab-btn-wishlist"
            onClick={() => setActiveTab('wishlist')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-all text-left shrink-0 cursor-pointer ${
              activeTab === 'wishlist'
                ? 'bg-neutral-950 text-gold-400 shadow'
                : 'text-neutral-600 hover:bg-neutral-50'
            }`}
          >
            <Heart className="w-4 h-4" />
            My Wishlist ({wishlistProducts.length})
          </button>

          <button
            id="tab-btn-profile"
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-all text-left shrink-0 cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-neutral-950 text-gold-400 shadow'
                : 'text-neutral-600 hover:bg-neutral-50'
            }`}
          >
            <UserIcon className="w-4 h-4" />
            Profile & Address
          </button>
        </div>

        {/* Tab Contents (Right - col 9) */}
        <div className="lg:col-span-9">
          
          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div id="tab-content-orders" className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-neutral-900">Historical Orders & Tracking</h3>
              
              {userOrders.length === 0 ? (
                <div id="no-orders-state" className="text-center py-16 rounded-xl border border-dashed border-neutral-200 space-y-4">
                  <ShoppingBag className="w-12 h-12 text-neutral-300 mx-auto" />
                  <h4 className="font-serif text-sm font-bold text-neutral-800">No Orders Registered</h4>
                  <p className="text-xs text-neutral-500 max-w-xs mx-auto">You have not completed any watch acquisitions under this account yet.</p>
                  <button onClick={() => setActiveView('products')} className="py-2.5 px-6 bg-neutral-950 text-gold-400 text-xs font-bold uppercase rounded cursor-pointer">Explore Catalog</button>
                </div>
              ) : (
                <div className="space-y-6">
                  {userOrders.map((order) => {
                    const statusVal = order.deliveryStatus;
                    const steps = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
                    const currentIdx = steps.indexOf(statusVal);

                    return (
                      <div
                        key={order.id}
                        id={`order-block-${order.orderId}`}
                        className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden text-xs"
                      >
                        {/* Block Header */}
                        <div className="p-4 bg-neutral-50 border-b border-neutral-100 flex flex-wrap items-center justify-between gap-3 font-medium">
                          <div>
                            <span className="text-[10px] text-neutral-400 font-bold uppercase">Order Reference</span>
                            <p id={`order-id-${order.orderId}`} className="font-bold text-neutral-900 font-mono mt-0.5">{order.orderId}</p>
                          </div>
                          <div>
                            <span className="text-[10px] text-neutral-400 font-bold uppercase">Placement Date</span>
                            <p className="text-neutral-900 font-bold mt-0.5">{new Date(order.orderDate).toLocaleDateString(undefined, { dateStyle: 'medium' })}</p>
                          </div>
                          <div>
                            <span className="text-[10px] text-neutral-400 font-bold uppercase">Financial Subtotal</span>
                            <p id={`order-total-${order.orderId}`} className="font-bold text-neutral-900 font-mono mt-0.5 text-sm">₹{order.totalAmount.toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="text-[10px] text-neutral-400 font-bold uppercase">Payment Channel</span>
                            <p className="text-neutral-900 font-bold mt-0.5">{order.paymentMethod}</p>
                          </div>
                        </div>

                        {/* Visual Progress Steps Bar */}
                        <div className="px-6 py-5 border-b border-neutral-100 bg-neutral-50/20">
                          <div className="relative flex justify-between">
                            {/* Horizontal Line background */}
                            <div className="absolute top-2.5 left-0 right-0 h-1 bg-neutral-100 z-10 rounded-full" />
                            {/* Horizontal active fill line */}
                            <div
                              className="absolute top-2.5 left-0 h-1 bg-gold-500 z-10 rounded-full transition-all duration-500"
                              style={{ width: `${(currentIdx / (steps.length - 1)) * 100}%` }}
                            />

                            {steps.map((st, idx) => {
                              const isActive = idx <= currentIdx;
                              const isCurrent = idx === currentIdx;
                              return (
                                <div key={st} className="relative z-20 flex flex-col items-center gap-1.5 shrink-0">
                                  <div
                                    className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${
                                      isActive
                                        ? 'bg-gold-500 border-gold-600 text-black shadow-sm ring-4 ring-gold-500/10'
                                        : 'bg-white border-neutral-200 text-neutral-400'
                                    }`}
                                  >
                                    {isActive ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                                  </div>
                                  <span
                                    className={`text-[9px] uppercase font-bold tracking-wider ${
                                      isCurrent
                                        ? 'text-gold-600'
                                        : isActive
                                        ? 'text-neutral-800'
                                        : 'text-neutral-400'
                                    }`}
                                  >
                                    {st}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Items in order */}
                        <div className="p-4 divide-y divide-neutral-50">
                          {order.items.map((item, i) => (
                            <div key={i} className="py-2.5 flex items-center justify-between gap-4">
                              <div className="flex items-center gap-3">
                                <button
                                  onClick={() => handleProductClick(item.productId)}
                                  className="h-10 w-10 border border-neutral-100 rounded overflow-hidden bg-neutral-50 shrink-0 cursor-pointer"
                                >
                                  <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                                </button>
                                <div>
                                  <span className="font-bold text-neutral-900">{item.name}</span>
                                  <p className="text-[10px] text-neutral-400">Qty: {item.quantity} | Brand: {item.brand}</p>
                                </div>
                              </div>
                              <span className="font-bold font-mono text-neutral-900">₹{(item.priceAtPurchase * item.quantity).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>

                        {/* Delivery address details footer */}
                        <div className="p-4 bg-neutral-50/50 border-t border-neutral-100 flex items-start gap-2 text-neutral-500">
                          <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                          <span>Delivery Coordinates: <strong>{order.customerDetails.name}</strong>, {order.customerDetails.address}, {order.customerDetails.city} - {order.customerDetails.pincode} (Tel: {order.customerDetails.phone})</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div id="tab-content-wishlist" className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-neutral-900">My Cured Wishlist</h3>

              {wishlistProducts.length === 0 ? (
                <div id="no-wishlist-state" className="text-center py-16 rounded-xl border border-dashed border-neutral-200 space-y-4">
                  <Heart className="w-12 h-12 text-neutral-300 mx-auto" />
                  <h4 className="font-serif text-sm font-bold text-neutral-800">Your Wishlist is Empty</h4>
                  <p className="text-xs text-neutral-500 max-w-xs mx-auto">Explore our collections and click the gold star to save premium models to your personal wishlist.</p>
                  <button onClick={() => setActiveView('products')} className="py-2.5 px-6 bg-neutral-950 text-gold-400 text-xs font-bold uppercase rounded cursor-pointer">Explore Catalog</button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {wishlistProducts.map((watch) => (
                    <div
                      key={watch.id}
                      id={`wishlist-item-${watch.id}`}
                      className="rounded-lg border border-neutral-200 bg-white p-4 flex gap-4 text-left items-start"
                    >
                      <button
                        onClick={() => handleProductClick(watch.id)}
                        className="h-20 w-20 border border-neutral-100 rounded overflow-hidden bg-neutral-50 shrink-0 cursor-pointer"
                      >
                        <img src={watch.image} alt={watch.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </button>
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div>
                          <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-widest">{watch.brand}</span>
                          <h4 onClick={() => handleProductClick(watch.id)} className="text-xs font-bold text-neutral-900 truncate hover:text-gold-600 transition-colors cursor-pointer">{watch.name}</h4>
                          <span className="text-xs font-bold text-neutral-950 font-mono">₹{watch.price.toLocaleString()}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            id={`wishlist-add-to-cart-${watch.id}`}
                            onClick={() => addToCart(watch.id)}
                            className="py-1.5 px-3 bg-neutral-950 hover:bg-neutral-900 text-gold-400 font-bold text-[10px] uppercase rounded cursor-pointer shadow"
                          >
                            Add To Cart
                          </button>
                          <button
                            id={`wishlist-remove-${watch.id}`}
                            onClick={() => toggleWishlist(watch.id)}
                            className="py-1.5 px-2.5 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 font-bold text-[10px] uppercase rounded transition-all cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PROFILE */}
          {activeTab === 'profile' && (
            <div id="tab-content-profile" className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-neutral-900">Personal & Delivery Coordinates</h3>

              <form id="profile-form" onSubmit={handleProfileSubmit} className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm space-y-5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Full Name</label>
                    <input
                      id="profile-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  {/* Email (Readonly) */}
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Email (Private Ledger Address)</label>
                    <input
                      type="email"
                      disabled
                      value={currentUser.email}
                      className="w-full px-4 py-2 border border-neutral-200 rounded bg-neutral-50 text-neutral-400 cursor-not-allowed font-mono"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Primary Phone Number</label>
                    <input
                      id="profile-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  {/* Address */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Physical Delivery Address</label>
                    <input
                      id="profile-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">City</label>
                    <input
                      id="profile-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                    />
                  </div>

                  {/* Pincode */}
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Pincode</label>
                    <input
                      id="profile-pincode"
                      type="text"
                      required
                      pattern="[0-9]{6}"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="border-t border-neutral-100 pt-4 text-right">
                  <button
                    id="profile-save-btn"
                    type="submit"
                    className="inline-flex items-center gap-1.5 py-2.5 px-6 bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-black font-bold text-xs uppercase tracking-wider rounded transition-all cursor-pointer shadow-sm shadow-gold-500/10"
                  >
                    <Save className="w-4 h-4" />
                    Save Coordinates
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
