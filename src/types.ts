/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  username: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Specifications {
  brand: string;
  material: string;
  dialType: string;
  strapType: string;
  waterResistance: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  originalPrice: number;
  discountBadge?: string;
  rating: number;
  image: string;
  gallery: string[];
  specifications: Specifications;
  category: string; // 'Gold' | 'Silver' | 'Black' | 'Classic' | 'Sport'
  inventory: number;
  reviews: Review[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'customer' | 'admin';
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  image: string;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  customerDetails: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    pincode: string;
  };
  paymentMethod: 'Credit Card' | 'Debit Card' | 'UPI' | 'Cash on Delivery';
  totalAmount: number;
  orderDate: string;
  deliveryStatus: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  orderId: string; // User-facing neat ID, e.g., CL-827361
}

export interface AppState {
  users: User[];
  currentUser: User | null;
  products: Product[];
  cart: CartItem[];
  wishlist: string[]; // List of productIds
  orders: Order[];
}
