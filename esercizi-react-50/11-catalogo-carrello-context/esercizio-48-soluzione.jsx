/**
 * Esercizio 48: removeFromCart e updateQuantity
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: removeFromCart elimina la riga (filter); updateQuantity cambia la
 * quantità (map+spread) e rimuove l'item se la quantità scende a 0.
 *
 * A cosa serve: Correggere il carrello. quantity 0 = item assente: evita righe
 * incoerenti che falserebbero i totali.
 *
 * Quando usarlo / Best practice: Bottoni +/- più sicuri dell'input libero
 * (clamp a min 1); sempre forma funzionale e immutabilità.
 */

import React, { createContext, useState, useContext, useMemo } from 'react';

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      return existing
        ? prev.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...prev, { product, quantity: 1 }];
    });
  };

  // Rimuove la riga interamente: filter restituisce un nuovo array
  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  // Modifica la quantità; quantity <= 0 = rimozione (riga incoerente se 0!)
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => setItems([]);

  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, updateQuantity, clearCart }),
    [items]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart dentro CartProvider');
  return ctx;
}

const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Phone', price: 699 },
];

function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <li style={{ display: 'flex', justifyContent: 'space-between', padding: 8 }}>
      <span>
        {product.name} — ${product.price}
      </span>
      <button onClick={() => addToCart(product)}>Add</button>
    </li>
  );
}

// Riga del carrello: quantità con +/- e rimozione
function CartRow({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  return (
    <li
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 8,
        borderBottom: '1px solid #eee',
      }}
    >
      <span>
        {item.product.name} — ${(item.product.price * item.quantity).toFixed(2)}
      </span>

      <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        {/* -1: se arriva a 0, updateQuantity rimuove la riga */}
        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
          -
        </button>
        <span style={{ minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
          +
        </button>
        <button
          onClick={() => removeFromCart(item.product.id)}
          style={{ marginLeft: 8, color: 'red' }}
        >
          Remove
        </button>
      </span>
    </li>
  );
}

function Cart() {
  const { items } = useCart();
  if (items.length === 0) return <p>Cart is empty.</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {items.map((item) => (
        <CartRow key={item.product.id} item={item} />
      ))}
    </ul>
  );
}

function App() {
  return (
    <CartProvider>
      <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
        <h1>Cart Operations</h1>
        <h2>Products</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </ul>
        <h2>Cart</h2>
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;

/**
 * NOTE:
 * - updateQuantity che delega a removeFromCart per qty<=0: un solo punto che
 *   modifica il carrello, logica coerente.
 * - Con input numerico libero: clamp con Math.max(1, parseInt(qty) || 1).
 */
