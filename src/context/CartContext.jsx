import { createContext, useContext, useReducer, useEffect, useMemo } from "react";

const KEY = "velora_cart_v1";
const CartCtx = createContext(null);

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? { lines: [], coupon: null }; }
  catch { return { lines: [], coupon: null }; }
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { product, size, color, qty = 1 } = action.payload;
      const key = `${product.id}-${size}-${color}`;
      const existing = state.lines.find((l) => l.key === key);
      const lines = existing
        ? state.lines.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        : [...state.lines, {
            key, productId: product.id, name: product.name, price: product.price,
            image: product.images[0], size, color, qty,
          }];
      return { ...state, lines };
    }
    case "SET_QTY":
      return {
        ...state,
        lines: state.lines
          .map((l) => (l.key === action.key ? { ...l, qty: Math.max(0, action.qty) } : l))
          .filter((l) => l.qty > 0),
      };
    case "REMOVE":
      return { ...state, lines: state.lines.filter((l) => l.key !== action.key) };
    case "COUPON":
      return { ...state, coupon: action.code };
    case "CLEAR":
      return { lines: [], coupon: null };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)); }, [state]);

  const subtotal = useMemo(
    () => state.lines.reduce((s, l) => s + l.price * l.qty, 0),
    [state.lines]
  );
  const count = useMemo(
    () => state.lines.reduce((s, l) => s + l.qty, 0),
    [state.lines]
  );
  const discount = state.coupon === "VELORA10" ? Math.round(subtotal * 0.1) : 0;

  return (
    <CartCtx.Provider value={{ ...state, subtotal, count, discount, total: subtotal - discount, dispatch }}>
      {children}
    </CartCtx.Provider>
  );
}

export const useCart = () => useContext(CartCtx);