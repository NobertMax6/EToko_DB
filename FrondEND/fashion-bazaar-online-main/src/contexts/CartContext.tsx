import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '@/types';
import { toast } from 'sonner';
import { apiFetch } from '@/lib/api';
import { useAuth } from './AuthContext';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, size?: string, color?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);

  // Sync cart dari backend ketika user login
  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!user || user.role !== 'user') {
      setItems([]);
      return;
    }

    if (!token) {
      setItems([]);
      return;
    }

    (async () => {
      try {
        const res = await apiFetch<{ items: any[] }>(
          '/cart',
          { method: 'GET' },
          token
        );
          const mapped: CartItem[] = (res.items || []).map((it: any) => ({
          product: {
            id: it.product.id,
            name: it.product.name,
            price: it.product.price,
            originalPrice: undefined,
            description: '',
            category: 'all',
            subcategory: '',
              images: [
                'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600',
              ],
            stock: it.product.stock,
            rating: 4.5,
            reviewCount: 0,
            isNew: false,
            isFeatured: false,
            createdAt: new Date().toISOString(),
          },
          quantity: it.quantity,
        }));
        setItems(mapped);
      } catch (e) {
        // silent
        setItems([]);
      }
    })();
  }, [user]);

  const addToCart = (product: Product, quantity = 1, size?: string, color?: string) => {
    if (!user || user.role !== 'user') {
      toast.error('Silakan login terlebih dahulu untuk menambahkan ke keranjang.');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Token login tidak ditemukan. Silakan login ulang.');
      return;
    }

    (async () => {
      try {
        await apiFetch('/cart/items', {
          method: 'POST',
          body: JSON.stringify({ product_id: product.id, quantity }),
        }, token);

        // optimistic update
        setItems(prev => {
          const existingIndex = prev.findIndex(item => item.product.id === product.id);
          if (existingIndex > -1) {
            const updated = [...prev];
            updated[existingIndex].quantity += quantity;
            return updated;
          }
          return [...prev, { product, quantity, selectedSize: size, selectedColor: color }];
        });

        toast.success('Produk ditambahkan ke keranjang!');
      } catch (e: any) {
        toast.error(e?.message || 'Gagal menambahkan ke keranjang');
      }
    })();
  };

  const removeFromCart = (productId: string) => {
    const token = localStorage.getItem('token');
    if (!user || !token) {
      toast.error('Silakan login terlebih dahulu.');
      return;
    }
    (async () => {
      try {
        await apiFetch(`/cart/items/${productId}`, { method: 'DELETE' }, token);
        setItems(prev => prev.filter(item => item.product.id !== productId));
        toast.success('Produk dihapus dari keranjang');
      } catch (e: any) {
        toast.error(e?.message || 'Gagal menghapus item');
      }
    })();
  };

  const updateQuantity = (productId: string, quantity: number) => {
    const token = localStorage.getItem('token');
    if (!user || !token) {
      toast.error('Silakan login terlebih dahulu.');
      return;
    }

    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    (async () => {
      try {
        await apiFetch(`/cart/items/${productId}`, {
          method: 'PUT',
          body: JSON.stringify({ quantity }),
        }, token);
        setItems(prev =>
          prev.map(item =>
            item.product.id === productId ? { ...item, quantity } : item
          )
        );
      } catch (e: any) {
        toast.error(e?.message || 'Gagal memperbarui jumlah');
      }
    })();
  };

  const clearCart = () => {
    const token = localStorage.getItem('token');
    if (!user || !token) {
      toast.error('Silakan login terlebih dahulu.');
      return;
    }
    (async () => {
      try {
        await apiFetch('/cart/clear', { method: 'POST' }, token);
        setItems([]);
      } catch (e: any) {
        toast.error(e?.message || 'Gagal mengosongkan keranjang');
      }
    })();
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      subtotal,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
