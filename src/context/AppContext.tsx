import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, User, CartItem, Order, AppState, OrderItem } from '../types';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  products: Product[];
  currentUser: User | null;
  users: User[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  toasts: ToastMessage[];
  activeView: string;
  setActiveView: (view: string) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  placedOrder: Order | null;
  setPlacedOrder: (order: Order | null) => void;
  checkoutPaymentMethod: 'Credit Card' | 'Debit Card' | 'UPI' | 'Cash on Delivery';
  setCheckoutPaymentMethod: (method: 'Credit Card' | 'Debit Card' | 'UPI' | 'Cash on Delivery') => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  login: (email: string, password: string) => boolean;
  register: (userData: Omit<User, 'id' | 'role'>) => boolean;
  logout: () => void;
  updateProfile: (updatedData: Partial<User>) => void;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  createOrder: (
    customerDetails: Order['customerDetails'],
    paymentMethod: Order['paymentMethod']
  ) => Order | null;
  createDirectOrder: (
    productId: string,
    quantity: number,
    customerDetails: Order['customerDetails'],
    paymentMethod: Order['paymentMethod']
  ) => Order | null;
  
  // Admin functions
  addProduct: (product: Omit<Product, 'id' | 'reviews'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Seed some users
const SEED_USERS: User[] = [
  {
    id: 'user-admin',
    name: 'Chrono Luxe Admin',
    email: 'admin@chronoluxe.com',
    password: 'admin123',
    role: 'admin',
    phone: '9876543210',
    address: '12, Luxury Arcade, MG Road',
    city: 'Mumbai',
    pincode: '400001'
  },
  {
    id: 'user-customer',
    name: 'Anjali Govindavajhula',
    email: 'anjaligovindavajhula@gmail.com', // Bootstrapped user from runtime metadata
    password: 'password123',
    role: 'customer',
    phone: '9876543210',
    address: 'A-404, Regal Crest, Sector 15',
    city: 'Bengaluru',
    pincode: '560001'
  }
];

// Seed some orders
const SEED_ORDERS: Order[] = [
  {
    id: 'order-1',
    userId: 'user-customer',
    orderId: 'CL-827361',
    items: [
      {
        productId: 'chrono-elite-gold',
        name: 'Chrono Elite Smartwatch',
        brand: 'Chrono Luxe',
        image: 'https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=800&q=80',
        quantity: 1,
        priceAtPurchase: 85000
      }
    ],
    customerDetails: {
      name: 'Anjali Govindavajhula',
      phone: '9876543210',
      email: 'anjaligovindavajhula@gmail.com',
      address: 'A-404, Regal Crest, Sector 15',
      city: 'Bengaluru',
      pincode: '560001'
    },
    paymentMethod: 'Credit Card',
    totalAmount: 85000,
    orderDate: '2026-06-20T14:32:00.000Z',
    deliveryStatus: 'Delivered'
  },
  {
    id: 'order-2',
    userId: 'user-customer',
    orderId: 'CL-194827',
    items: [
      {
        productId: 'classic-leather-pro',
        name: 'Classic Leather Pro',
        brand: 'Geneva',
        image: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80',
        quantity: 1,
        priceAtPurchase: 35000
      }
    ],
    customerDetails: {
      name: 'Anjali Govindavajhula',
      phone: '9876543210',
      email: 'anjaligovindavajhula@gmail.com',
      address: 'A-404, Regal Crest, Sector 15',
      city: 'Bengaluru',
      pincode: '560001'
    },
    paymentMethod: 'UPI',
    totalAmount: 35000,
    orderDate: '2026-06-29T10:15:00.000Z',
    deliveryStatus: 'Shipped'
  }
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('cl_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('cl_users');
    return saved ? JSON.parse(saved) : SEED_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cl_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cl_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('cl_wishlist');
    return saved ? JSON.parse(saved) : ['titan-premium-black'];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('cl_orders');
    return saved ? JSON.parse(saved) : SEED_ORDERS;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeView, setActiveView] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [checkoutPaymentMethod, setCheckoutPaymentMethod] = useState<'Credit Card' | 'Debit Card' | 'UPI' | 'Cash on Delivery'>('Credit Card');

  // Keep localStorage updated
  useEffect(() => {
    localStorage.setItem('cl_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cl_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('cl_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('cl_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('cl_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('cl_orders', JSON.stringify(orders));
  }, [orders]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = (email: string, password: string): boolean => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      setCurrentUser(user);
      showToast(`Welcome back, ${user.name}!`, 'success');
      return true;
    }
    showToast('Invalid email or password.', 'error');
    return false;
  };

  const register = (userData: Omit<User, 'id' | 'role'>): boolean => {
    const exists = users.some((u) => u.email.toLowerCase() === userData.email.toLowerCase());
    if (exists) {
      showToast('An account with this email already exists.', 'error');
      return false;
    }
    const newUser: User = {
      ...userData,
      id: `user-${Math.random().toString(36).substring(2, 9)}`,
      role: 'customer'
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    showToast('Account registered successfully!', 'success');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setCart([]);
    showToast('Logged out safely.', 'info');
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedData };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    showToast('Profile updated successfully!', 'success');
  };

  const addToCart = (productId: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (product.inventory <= 0) {
      showToast('This model is currently out of stock.', 'error');
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        const newQty = existing.quantity + quantity;
        if (newQty > product.inventory) {
          showToast(`Cannot add more. Only ${product.inventory} pieces available in stock.`, 'error');
          return prev;
        }
        showToast(`Updated quantity in cart for ${product.name}.`, 'success');
        return prev.map((item) => (item.productId === productId ? { ...item, quantity: newQty } : item));
      }
      showToast(`${product.name} added to your cart.`, 'success');
      return [...prev, { productId, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    if (quantity > product.inventory) {
      showToast(`Only ${product.inventory} pieces available in stock.`, 'error');
      return;
    }

    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    if (product) {
      showToast(`${product.name} removed from your cart.`, 'info');
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`${product.name} removed from your Wishlist.`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`${product.name} added to your Wishlist.`, 'success');
        return [...prev, productId];
      }
    });
  };

  const createOrder = (
    customerDetails: Order['customerDetails'],
    paymentMethod: Order['paymentMethod']
  ): Order | null => {
    if (!currentUser) {
      showToast('Please sign in to place your order.', 'error');
      return null;
    }

    if (cart.length === 0) {
      showToast('Your cart is empty.', 'error');
      return null;
    }

    // Assemble order items
    const orderItems: OrderItem[] = [];
    let totalAmount = 0;

    for (const item of cart) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) continue;

      if (product.inventory < item.quantity) {
        showToast(`Sorry, ${product.name} does not have enough stock.`, 'error');
        return null;
      }

      orderItems.push({
        productId: product.id,
        name: product.name,
        brand: product.brand,
        image: product.image,
        quantity: item.quantity,
        priceAtPurchase: product.price
      });

      totalAmount += product.price * item.quantity;
    }

    // Decrement inventories
    setProducts((prev) =>
      prev.map((p) => {
        const cartItem = cart.find((c) => c.productId === p.id);
        if (cartItem) {
          return { ...p, inventory: Math.max(0, p.inventory - cartItem.quantity) };
        }
        return p;
      })
    );

    const randomID = Math.floor(100000 + Math.random() * 900000);
    const newOrder: Order = {
      id: `order-${Math.random().toString(36).substring(2, 9)}`,
      userId: currentUser.id,
      orderId: `CL-${randomID}`,
      items: orderItems,
      customerDetails,
      paymentMethod,
      totalAmount,
      orderDate: new Date().toISOString(),
      deliveryStatus: 'Processing'
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast('Your order has been placed successfully!', 'success');
    return newOrder;
  };

  const createDirectOrder = (
    productId: string,
    quantity: number,
    customerDetails: Order['customerDetails'],
    paymentMethod: Order['paymentMethod']
  ): Order | null => {
    if (!currentUser) {
      showToast('Please sign in to place your order.', 'error');
      return null;
    }

    const product = products.find((p) => p.id === productId);
    if (!product) return null;

    if (product.inventory < quantity) {
      showToast(`Sorry, ${product.name} does not have enough stock.`, 'error');
      return null;
    }

    const orderItems: OrderItem[] = [
      {
        productId: product.id,
        name: product.name,
        brand: product.brand,
        image: product.image,
        quantity,
        priceAtPurchase: product.price
      }
    ];

    const totalAmount = product.price * quantity;

    // Decrement inventory
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inventory: Math.max(0, p.inventory - quantity) } : p))
    );

    const randomID = Math.floor(100000 + Math.random() * 900000);
    const newOrder: Order = {
      id: `order-${Math.random().toString(36).substring(2, 9)}`,
      userId: currentUser.id,
      orderId: `CL-${randomID}`,
      items: orderItems,
      customerDetails,
      paymentMethod,
      totalAmount,
      orderDate: new Date().toISOString(),
      deliveryStatus: 'Processing'
    };

    setOrders((prev) => [newOrder, ...prev]);
    showToast('Direct order has been placed successfully!', 'success');
    return newOrder;
  };

  // Admin Actions
  const addProduct = (productData: Omit<Product, 'id' | 'reviews'>) => {
    const newProduct: Product = {
      ...productData,
      id: productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      reviews: []
    };
    setProducts((prev) => [...prev, newProduct]);
    showToast(`Model ${productData.name} added to catalog.`, 'success');
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
    showToast(`Model ${updatedProduct.name} updated.`, 'success');
  };

  const deleteProduct = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    if (product) {
      showToast(`Model ${product.name} deleted from catalog.`, 'info');
    }
  };

  return (
    <AppContext.Provider
      value={{
        products,
        currentUser,
        users,
        cart,
        wishlist,
        orders,
        toasts,
        activeView,
        setActiveView,
        selectedProductId,
        setSelectedProductId,
        searchQuery,
        setSearchQuery,
        placedOrder,
        setPlacedOrder,
        checkoutPaymentMethod,
        setCheckoutPaymentMethod,
        showToast,
        removeToast,
        login,
        register,
        logout,
        updateProfile,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        createOrder,
        createDirectOrder,
        addProduct,
        updateProduct,
        deleteProduct
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
