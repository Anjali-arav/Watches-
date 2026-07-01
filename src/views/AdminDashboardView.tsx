import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Plus, Trash2, Landmark, ListPlus, Compass, Settings2, Users, Package, RefreshCw, Key, ChevronDown } from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const {
    currentUser,
    login,
    products,
    orders,
    users,
    addProduct,
    deleteProduct,
    updateProductInventory,
    updateOrderStatus
  } = useApp();

  // Admin login states
  const [adminEmail, setAdminEmail] = useState('admin@chronoluxe.com');
  const [adminPassword, setAdminPassword] = useState('admin123');
  const [authError, setAuthError] = useState('');

  // Active admin tab
  const [adminTab, setAdminTab] = useState<'overview' | 'products' | 'orders' | 'customers'>('overview');

  // Add Watch Form States
  const [newName, setNewName] = useState('');
  const [newBrand, setNewBrand] = useState('Rolex');
  const [newCategory, setNewCategory] = useState('Gold');
  const [newPrice, setNewPrice] = useState(45000);
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80');
  const [newDesc, setNewDesc] = useState('');
  const [newInventory, setNewInventory] = useState(10);
  // Specs
  const [newMaterial, setNewMaterial] = useState('18K Yellow Gold');
  const [newDial, setNewDial] = useState('Champagne Dial, Calibre 3255 Automatic');
  const [newStrap, setNewStrap] = useState('President Gold Bracelet');
  const [newWater, setNewWater] = useState('100 Meters / 330 Feet');

  // Handle Admin login
  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(adminEmail, adminPassword);
    if (!success) {
      setAuthError('Invalid administrator credentials.');
    } else {
      setAuthError('');
    }
  };

  // Add Watch form submit
  const handleAddWatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newProduct = {
      id: newName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: newName,
      brand: newBrand,
      category: newCategory as any,
      price: Number(newPrice),
      image: newImage,
      gallery: [newImage, newImage, newImage],
      description: newDesc || `${newName} is a certified master-grade chronograph, hand-calibrated for executive distinction.`,
      rating: 5.0,
      inventory: Number(newInventory),
      specifications: {
        brand: newBrand,
        material: newMaterial,
        dialType: newDial,
        strapType: newStrap,
        waterResistance: newWater
      },
      reviews: []
    };

    addProduct(newProduct);
    
    // Clear form
    setNewName('');
    setNewDesc('');
    setNewInventory(10);
  };

  // Gate content if not Admin
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div id="admin-login-gate" className="mx-auto max-w-md px-4 py-16 animate-fade-in text-left">
        <div className="rounded-xl border border-neutral-200 bg-white p-8 shadow-xl space-y-6">
          
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-950 text-gold-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-xl font-bold text-neutral-900">Salon Admin Portal</h2>
            <p className="text-xs text-neutral-400">Verify secure administrator credentials to enter the system controls.</p>
          </div>

          {authError && (
            <p id="admin-login-error" className="p-3 text-[11px] font-semibold bg-rose-50 border border-rose-100 text-rose-600 rounded">
              {authError}
            </p>
          )}

          <form onSubmit={handleAdminLoginSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Admin Email</label>
              <input
                id="admin-email-input"
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Password</label>
              <input
                id="admin-pass-input"
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
              />
            </div>

            <button
              id="admin-login-submit"
              type="submit"
              className="w-full py-3 bg-neutral-950 text-gold-400 hover:text-gold-300 font-bold uppercase tracking-wider rounded cursor-pointer transition-colors shadow"
            >
              Verify & Authenticate
            </button>
          </form>

          {/* Seed accounts note */}
          <div className="p-3 bg-neutral-50 border border-neutral-100 rounded text-[10px] text-neutral-500 space-y-1">
            <span className="font-bold text-neutral-800 uppercase tracking-wider flex items-center gap-1">
              <Key className="w-3.5 h-3.5 text-gold-500" />
              Pre-seeded Admin Account
            </span>
            <p>For instant evaluation, the form is preloaded with: <br /><strong>Email:</strong> admin@chronoluxe.com <br /><strong>Password:</strong> admin123</p>
          </div>

        </div>
      </div>
    );
  }

  // Admin metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div id="admin-dashboard-view" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-8 text-left space-y-8 animate-fade-in">
      
      {/* Admin Title */}
      <div className="border-b border-neutral-200 pb-5">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-neutral-900">Grand Salon Management</h1>
        <p className="text-xs text-neutral-500 mt-1">Hello, Chief Admin. Monitor revenues, update inventory, and handle customer cargo statuses.</p>
      </div>

      {/* Overview Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-white border border-neutral-200 rounded-xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-gold-100 rounded-lg text-gold-600">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Gross Sales</span>
            <p id="admin-sales" className="text-lg font-bold font-mono text-neutral-900 mt-0.5">₹{totalRevenue.toLocaleString()}</p>
          </div>
        </div>

        <div className="p-6 bg-white border border-neutral-200 rounded-xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-neutral-100 rounded-lg text-neutral-900">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Total Watches</span>
            <p id="admin-products" className="text-lg font-bold font-mono text-neutral-900 mt-0.5">{products.length} models</p>
          </div>
        </div>

        <div className="p-6 bg-white border border-neutral-200 rounded-xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-100 rounded-lg text-emerald-600">
            <ListPlus className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Total Orders</span>
            <p id="admin-orders" className="text-lg font-bold font-mono text-neutral-900 mt-0.5">{orders.length} units</p>
          </div>
        </div>

        <div className="p-6 bg-white border border-neutral-200 rounded-xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-neutral-950 text-gold-400 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Accounts</span>
            <p id="admin-users" className="text-lg font-bold font-mono text-neutral-900 mt-0.5">{users.length} clients</p>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-neutral-200">
        {[
          { id: 'overview', label: 'Overview & Add' },
          { id: 'products', label: 'Watch Inventory' },
          { id: 'orders', label: 'Dispatch Orders' },
          { id: 'customers', label: 'Client Ledger' }
        ].map((tab) => (
          <button
            key={tab.id}
            id={`admin-tab-${tab.id}`}
            onClick={() => setAdminTab(tab.id as any)}
            className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              adminTab === tab.id
                ? 'border-neutral-950 text-neutral-950'
                : 'border-transparent text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: OVERVIEW & ADD */}
      {adminTab === 'overview' && (
        <div id="admin-tab-overview" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Welcome Note */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-lg font-bold text-neutral-900">Add Premium Timepiece</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Add new inventory models into our database ledger. Provide descriptive specs regarding the bezel, materials weight, mechanical caliber, and secure high-res photography.
            </p>
          </div>

          {/* Form to Add Product */}
          <div className="lg:col-span-8 bg-white border border-neutral-200 rounded-xl p-6 shadow-sm">
            <form id="admin-add-product-form" onSubmit={handleAddWatchSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Watch Name */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Watch Display Name</label>
                  <input
                    id="add-name"
                    type="text"
                    required
                    placeholder="E.g., Chrono President Gold"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Brand */}
                <div>
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Manufacturer Brand</label>
                  <select
                    id="add-brand"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="w-full p-2 border border-neutral-200 rounded focus:border-gold-500 bg-white"
                  >
                    <option value="Rolex">Rolex</option>
                    <option value="Audemars Piguet">Audemars Piguet</option>
                    <option value="Patek Philippe">Patek Philippe</option>
                    <option value="Chrono Luxe">Chrono Luxe</option>
                    <option value="Hublot">Hublot</option>
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Gold / Silver Series</label>
                  <select
                    id="add-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-2 border border-neutral-200 rounded focus:border-gold-500 bg-white"
                  >
                    <option value="Gold">Gold</option>
                    <option value="Silver">Silver</option>
                    <option value="Black">Black</option>
                    <option value="Classic">Classic</option>
                    <option value="Smart">Smart</option>
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Tariff Valuation (INR - ₹)</label>
                  <input
                    id="add-price"
                    type="number"
                    required
                    min="10000"
                    max="100000"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Initial Stock */}
                <div>
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Stock Allocation Units</label>
                  <input
                    id="add-inventory"
                    type="number"
                    required
                    min="1"
                    value={newInventory}
                    onChange={(e) => setNewInventory(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Image URL */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Executive Photography URL</label>
                  <input
                    id="add-image"
                    type="url"
                    required
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none font-mono"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Brief Description Tag</label>
                  <textarea
                    id="add-desc"
                    rows={3}
                    placeholder="Enter short description..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full px-4 py-2 border border-neutral-200 rounded focus:border-gold-500 focus:outline-none"
                  />
                </div>

                {/* Technical Specifications Sub-Header */}
                <div className="sm:col-span-2 border-t border-neutral-100 pt-3">
                  <span className="text-[10px] text-gold-600 font-bold uppercase tracking-wider">Horology Blueprint Dimensions</span>
                </div>

                {/* Spec: Material */}
                <div>
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1">Chassis Material</label>
                  <input
                    id="add-spec-material"
                    type="text"
                    required
                    value={newMaterial}
                    onChange={(e) => setNewMaterial(e.target.value)}
                    className="w-full px-3 py-1.5 border border-neutral-200 rounded focus:border-gold-500"
                  />
                </div>

                {/* Spec: Dial */}
                <div>
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1">Dial & Caliber Movement</label>
                  <input
                    id="add-spec-dial"
                    type="text"
                    required
                    value={newDial}
                    onChange={(e) => setNewDial(e.target.value)}
                    className="w-full px-3 py-1.5 border border-neutral-200 rounded focus:border-gold-500"
                  />
                </div>

                {/* Spec: Strap */}
                <div>
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1">Strap Clasp / Link Type</label>
                  <input
                    id="add-spec-strap"
                    type="text"
                    required
                    value={newStrap}
                    onChange={(e) => setNewStrap(e.target.value)}
                    className="w-full px-3 py-1.5 border border-neutral-200 rounded focus:border-gold-500"
                  />
                </div>

                {/* Spec: Water */}
                <div>
                  <label className="block font-bold text-neutral-400 uppercase tracking-wider mb-1">Water Resistance Standard</label>
                  <input
                    id="add-spec-water"
                    type="text"
                    required
                    value={newWater}
                    onChange={(e) => setNewWater(e.target.value)}
                    className="w-full px-3 py-1.5 border border-neutral-200 rounded focus:border-gold-500"
                  />
                </div>

              </div>

              <div className="text-right border-t border-neutral-100 pt-4">
                <button
                  id="add-product-submit"
                  type="submit"
                  className="inline-flex items-center gap-1.5 py-3 px-8 bg-neutral-950 text-gold-400 hover:text-gold-300 font-bold uppercase tracking-widest rounded transition-all cursor-pointer shadow"
                >
                  <Plus className="w-4 h-4" />
                  Publish Timepiece Listing
                </button>
              </div>
            </form>
          </div>

        </div>
      )}

      {/* TAB CONTENT: PRODUCTS LIST */}
      {adminTab === 'products' && (
        <div id="admin-tab-products" className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-neutral-900">Watch Ledger Inventory</h3>
          
          <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden shadow-sm">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 text-[10px] font-bold text-neutral-400 uppercase tracking-wider border-b border-neutral-100">
                  <th className="p-4">Watch Detail</th>
                  <th className="p-4 text-center">Category</th>
                  <th className="p-4 text-center">Price</th>
                  <th className="p-4 text-center">Active Stock</th>
                  <th className="p-4 text-right">Operation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-medium">
                {products.map((p) => (
                  <tr key={p.id} id={`admin-product-row-${p.id}`} className="hover:bg-neutral-50/50">
                    {/* Watch info */}
                    <td className="p-4 flex items-center gap-3">
                      <div className="h-10 w-10 rounded border border-neutral-100 bg-neutral-50 overflow-hidden shrink-0">
                        <img src={p.image} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">{p.brand}</span>
                        <p className="font-bold text-neutral-900">{p.name}</p>
                      </div>
                    </td>
                    
                    {/* Category */}
                    <td className="p-4 text-center text-neutral-600">{p.category} Series</td>

                    {/* Price */}
                    <td className="p-4 text-center font-bold font-mono text-neutral-900">₹{p.price.toLocaleString()}</td>

                    {/* Inventory Adjust */}
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <input
                          id={`inventory-input-${p.id}`}
                          type="number"
                          min="0"
                          value={p.inventory}
                          onChange={(e) => updateProductInventory(p.id, Number(e.target.value))}
                          className="w-14 p-1 text-center border border-neutral-200 rounded font-bold font-mono focus:outline-none"
                        />
                        <span className="text-[10px] text-neutral-400">pcs</span>
                      </div>
                    </td>

                    {/* Delete operation */}
                    <td className="p-4 text-right">
                      <button
                        id={`admin-delete-btn-${p.id}`}
                        onClick={() => deleteProduct(p.id)}
                        className="p-2 text-neutral-400 hover:text-rose-600 rounded hover:bg-rose-50 transition-colors cursor-pointer"
                        aria-label="Delete Timepiece"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: ORDERS */}
      {adminTab === 'orders' && (
        <div id="admin-tab-orders" className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-neutral-900">Dispatch Cargo status</h3>

          {orders.length === 0 ? (
            <p className="text-xs text-neutral-400">No client orders are logged in the master database.</p>
          ) : (
            <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden shadow-sm">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-neutral-50 text-[10px] font-bold text-neutral-400 uppercase tracking-wider border-b border-neutral-100">
                    <th className="p-4">Cargo ID</th>
                    <th className="p-4">Client Detail</th>
                    <th className="p-4 text-center">Units Purchased</th>
                    <th className="p-4 text-center">Order Amount</th>
                    <th className="p-4 text-center">Settlement</th>
                    <th className="p-4 text-right">Dispatch status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-medium">
                  {orders.map((order) => (
                    <tr key={order.id} id={`admin-order-row-${order.id}`} className="hover:bg-neutral-50/50">
                      {/* Order ID */}
                      <td className="p-4 font-bold font-mono text-neutral-900">{order.orderId}</td>
                      
                      {/* Customer */}
                      <td className="p-4">
                        <p className="font-bold text-neutral-800">{order.customerDetails.name}</p>
                        <p className="text-[10px] text-neutral-400 font-mono">{order.customerDetails.phone}</p>
                      </td>

                      {/* Watch names & counts */}
                      <td className="p-4 text-center">
                        {order.items.reduce((sum, i) => sum + i.quantity, 0)} watch(es)
                      </td>

                      {/* Total price */}
                      <td className="p-4 text-center font-bold font-mono text-neutral-950">₹{order.totalAmount.toLocaleString()}</td>

                      {/* Payment method */}
                      <td className="p-4 text-center text-neutral-600">{order.paymentMethod}</td>

                      {/* Dispatch Status Dropdown */}
                      <td className="p-4 text-right">
                        <div className="inline-flex items-center gap-1 border border-neutral-200 rounded p-1.5 bg-neutral-50 focus-within:border-gold-500">
                          <select
                            id={`status-select-${order.id}`}
                            value={order.deliveryStatus}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                            className="bg-transparent text-xs text-neutral-700 font-bold focus:outline-none appearance-none pr-6 pl-1"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                          <ChevronDown className="w-3.5 h-3.5 text-neutral-400 -ml-5 pointer-events-none" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: CLIENT LEDGER */}
      {adminTab === 'customers' && (
        <div id="admin-tab-customers" className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-neutral-900">Registered Client Ledgers</h3>

          <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden shadow-sm">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 text-[10px] font-bold text-neutral-400 uppercase tracking-wider border-b border-neutral-100">
                  <th className="p-4">Client Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Contact Phone</th>
                  <th className="p-4">City</th>
                  <th className="p-4 text-right">Role status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-medium">
                {users.map((client) => (
                  <tr key={client.id} id={`admin-user-row-${client.id}`} className="hover:bg-neutral-50/50">
                    <td className="p-4 font-bold text-neutral-900">{client.name}</td>
                    <td className="p-4 font-mono text-neutral-500">{client.email}</td>
                    <td className="p-4 font-mono text-neutral-500">{client.phone || 'Not recorded'}</td>
                    <td className="p-4 text-neutral-600">{client.city || 'Not recorded'}</td>
                    <td className="p-4 text-right">
                      <span className={`px-2.5 py-1 text-[9px] uppercase font-bold tracking-wider rounded ${
                        client.role === 'admin'
                          ? 'bg-gold-50 text-gold-600 border border-gold-200'
                          : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
                      }`}>
                        {client.role === 'admin' ? 'Co-Administrator' : 'Exclusive Client'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
