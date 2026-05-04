import React, { createContext, useContext, useState, useCallback } from 'react';
import { products, Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  email: string;
  name: string;
  isAuthenticated: boolean;
  role: 'user' | 'admin';
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  userEmail: string;
  userName: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: 'pending' | 'completed' | 'shipped';
}

interface StoreContextType {
  // Products
  products: Product[];
  filteredProducts: Product[];
  
  // Filtering & Sorting
  selectedCategory: string;
  searchQuery: string;
  sortBy: string;
  setSelectedCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sort: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  checkout: () => void;
  
  // Wishlist
  wishlist: number[];
  toggleWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  
  // User/Auth
  user: User | null;
  login: (email: string, name: string, role?: 'user' | 'admin') => void;
  logout: () => void;
  
  // Admin
  orders: Order[];
  
  // UI State
  currentPage: string;
  setCurrentPage: (page: string) => void;
  notification: { message: string; type: 'success' | 'error' | 'info' } | null;
  showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // Load state from localStorage on initial render
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kiwistore_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<number[]>(() => {
    const saved = localStorage.getItem('kiwistore_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kiwistore_orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('kiwistore_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Persistence hooks
  React.useEffect(() => localStorage.setItem('kiwistore_cart', JSON.stringify(cart)), [cart]);
  React.useEffect(() => localStorage.setItem('kiwistore_wishlist', JSON.stringify(wishlist)), [wishlist]);
  React.useEffect(() => localStorage.setItem('kiwistore_orders', JSON.stringify(orders)), [orders]);
  React.useEffect(() => localStorage.setItem('kiwistore_user', JSON.stringify(user)), [user]);

  // Filter and sort products
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      default:
        return 0;
    }
  });

  const showNotification = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const addToCart = useCallback((productId: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === productId);
      if (existing) {
        return prev.map(item => 
          item.product.id === productId 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      const product = products.find(p => p.id === productId);
      if (product) {
        return [...prev, { product, quantity: 1 }];
      }
      return prev;
    });
    showNotification('Added to cart!', 'success');
  }, [showNotification]);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => 
      prev.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isInWishlist = useCallback((productId: number) => {
    return wishlist.includes(productId);
  }, [wishlist]);

  const login = useCallback((email: string, name: string, role: 'user' | 'admin' = 'user') => {
    setUser({ email, name, isAuthenticated: true, role });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setCurrentPage('home');
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const checkout = useCallback(() => {
    if (!user) {
      showNotification('Please login to checkout', 'info');
      setCurrentPage('login');
      return;
    }
    if (cart.length === 0) return;

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      userEmail: user.email,
      userName: user.name,
      items: cart.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity
      })),
      total: cartTotal,
      date: new Date().toISOString(),
      status: 'completed'
    };

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    showNotification('Order placed successfully!', 'success');
  }, [cart, user, cartTotal, showNotification]);

  return (
    <StoreContext.Provider value={{
      products,
      filteredProducts,
      selectedCategory,
      searchQuery,
      sortBy,
      setSelectedCategory,
      setSearchQuery,
      setSortBy,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      isCartOpen,
      setIsCartOpen,
      checkout,
      wishlist,
      toggleWishlist,
      isInWishlist,
      isWishlistOpen,
      setIsWishlistOpen,
      user,
      login,
      logout,
      orders,
      currentPage,
      setCurrentPage,
      notification,
      showNotification
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
