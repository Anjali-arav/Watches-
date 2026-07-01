import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, ShoppingBag, Landmark, Calendar, Truck, ArrowRight } from 'lucide-react';

export const OrderConfirmationView: React.FC = () => {
  const { placedOrder, setActiveView } = useApp();

  const order = placedOrder;

  if (!order) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center space-y-4">
        <p className="text-sm text-neutral-500">Retrieving secure transaction ledger...</p>
        <button
          onClick={() => setActiveView('home')}
          className="py-2 px-5 bg-neutral-950 text-gold-400 font-bold text-xs uppercase"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div id="order-confirmation-view" className="mx-auto max-w-xl px-4 py-16 text-center space-y-8 animate-fade-in text-left">
      
      {/* Visual Success Accent */}
      <div className="text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-sm animate-bounce">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <div className="space-y-1">
          <h1 className="font-serif text-3xl font-bold tracking-tight text-neutral-900">Transaction Confirmed</h1>
          <p className="text-xs text-neutral-500">Your order is registered with the Chrono Luxe Grand Salon.</p>
        </div>
      </div>

      {/* Ledger details card */}
      <div id="receipt-card" className="rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden text-xs">
        
        {/* Receipt Header */}
        <div className="p-5 bg-neutral-50 border-b border-neutral-100 flex justify-between items-center">
          <div>
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Order Ledger ID</p>
            <p id="receipt-order-id" className="text-sm font-bold text-neutral-900 font-mono mt-0.5">{order.orderId}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Transaction Date</p>
            <p className="text-sm font-bold text-neutral-900 mt-0.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-neutral-400" />
              {new Date(order.orderDate).toLocaleDateString(undefined, { dateStyle: 'medium' })}
            </p>
          </div>
        </div>

        {/* Purchased Items List */}
        <div className="p-5 space-y-3 border-b border-neutral-100">
          <h4 className="font-serif text-xs font-bold text-neutral-900 uppercase tracking-wider">Acquired Timepieces</h4>
          <div className="divide-y divide-neutral-50">
            {order.items.map((item, idx) => (
              <div key={idx} id={`receipt-item-${idx}`} className="py-2.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 border border-neutral-100 bg-neutral-50 rounded overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="font-bold text-neutral-900">{item.name}</span>
                    <p className="text-[10px] text-neutral-400">Model: {item.brand} | Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold font-mono text-neutral-900">₹{(item.priceAtPurchase * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping details */}
        <div className="p-5 space-y-3 border-b border-neutral-100 grid grid-cols-2 gap-4">
          <div className="col-span-2 sm:col-span-1 space-y-1">
            <h4 className="font-serif text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Recipient Coordinates</h4>
            <p className="font-bold text-neutral-800">{order.customerDetails.name}</p>
            <p className="text-neutral-500 leading-normal">{order.customerDetails.address}, {order.customerDetails.city} - {order.customerDetails.pincode}</p>
            <p className="text-neutral-500 font-mono">{order.customerDetails.phone}</p>
          </div>
          
          <div className="col-span-2 sm:col-span-1 space-y-1">
            <h4 className="font-serif text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Settlement & Transit</h4>
            <p className="font-bold text-neutral-800">Channel: <span className="font-normal text-neutral-600">{order.paymentMethod}</span></p>
            <p className="font-bold text-neutral-800">Delivery Status: <span className="text-gold-600 font-semibold uppercase tracking-wider text-[10px] bg-gold-50 border border-gold-200 px-1.5 py-0.5 rounded">{order.deliveryStatus}</span></p>
            <p className="text-neutral-500 flex items-center gap-1 mt-1.5">
              <Truck className="w-4 h-4 text-gold-500 shrink-0" />
              Est. Arrival: 2 Business Days
            </p>
          </div>
        </div>

        {/* Receipt Footer */}
        <div className="p-5 bg-neutral-50 flex justify-between items-center font-serif text-sm font-bold text-neutral-900">
          <span>Amount Settlement</span>
          <span id="receipt-total" className="text-lg font-mono text-neutral-950">₹{order.totalAmount.toLocaleString()}</span>
        </div>

      </div>

      {/* Confirmation triggers */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          id="receipt-track-orders-btn"
          onClick={() => setActiveView('customer-dashboard')}
          className="flex-1 py-3.5 bg-neutral-950 hover:bg-neutral-900 text-gold-400 text-xs font-bold uppercase tracking-widest rounded-md text-center flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
        >
          Track My Order History
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          id="receipt-continue-shopping-btn"
          onClick={() => setActiveView('products')}
          className="flex-1 py-3.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-950 text-xs font-bold uppercase tracking-widest rounded-md text-center cursor-pointer border border-neutral-200"
        >
          Continue Shopping
        </button>
      </div>

    </div>
  );
};
