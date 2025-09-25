import { createContext, useContext, useReducer, useEffect } from 'react';

import type { ReactNode } from 'react';
import type { Product, CartItem } from '../types/Product';

type State = { cart: CartItem[] };

type Action =
  | { type: 'INIT'; cart: CartItem[] }
  | { type: 'ADD'; product: Product }
  | { type: 'REMOVE'; id: string }
  | { type: 'SET_QUANTITY'; id: string; quantity: number }
  | { type: 'CLEAR' };

const CartContext = createContext<{
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  setQuantity: () => {},
  clearCart: () => {},
});

function cartReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INIT':
      return { cart: action.cart };
    case 'ADD':
      const exists = state.cart.find((c) => c.id === action.product.id);
      if (exists) {
        return {
          cart: state.cart.map((c) =>
            c.id === action.product.id ? { ...c, quantity: c.quantity + 1 } : c
          ),
        };
      }
      return { cart: [...state.cart, { ...action.product, quantity: 1 }] };
    case 'REMOVE':
      return { cart: state.cart.filter((c) => c.id !== action.id) };
    case 'SET_QUANTITY':
      return {
        cart: state.cart.map((c) =>
          c.id === action.id ? { ...c, quantity: action.quantity } : c
        ),
      };
    case 'CLEAR':
      return { cart: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { cart: [] });

  useEffect(() => {
    const raw = localStorage.getItem('cart_v1');
    if (raw) {
      try {
        dispatch({ type: 'INIT', cart: JSON.parse(raw) });
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart_v1', JSON.stringify(state.cart));
  }, [state.cart]);

  const addToCart = (product: Product) => dispatch({ type: 'ADD', product });
  const removeFromCart = (id: string) => dispatch({ type: 'REMOVE', id });
  const setQuantity = (id: string, quantity: number) =>
    dispatch({ type: 'SET_QUANTITY', id, quantity });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        addToCart,
        removeFromCart,
        setQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
