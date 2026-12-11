/**
 * Esercizio 47: addToCart
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Azione che aggiunge un prodotto al carrello, incrementando la
 * quantità se esiste già (niente righe duplicate).
 *
 * A cosa serve: Il flusso base dell'e-commerce. find() per verificare,
 * map()/spread per aggiornare: sempre immutabile e con forma funzionale.
 *
 * Quando usarlo / Best practice: setItems(prev => ...); feedback visivo
 * (quantità sulla card) oltre al click.
 */

import React, { createContext, useState, useContext, useMemo } from 'react';

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addToCart = (product) => {
    setItems((prev) => {
      // 1. Cerca se il prodotto è già nel carrello
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        // 2a. Esiste: incrementa la quantità (map + spread, immutabile)
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      // 2b. Non esiste: nuova riga con quantity 1 (spread, immutabile)
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) =>
    setItems((prev) => prev.filter((i) => i.product.id !== productId));

  const value = useMemo(() => ({ items, addToCart, removeFromCart }), [items]);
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
  { id: 3, name: 'Book', price: 14.99 },
];

function ProductCard({ product }) {
  const { items, addToCart } = useCart();
  // Quantità corrente di QUESTO prodotto nel carrello (0 se assente)
  const inCart = items.find((i) => i.product.id === product.id)?.quantity || 0;

  return (
    <li
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        borderBottom: '1px solid #eee',
      }}
    >
      <span>
        {product.name} — ${product.price}
        {inCart > 0 && (
          <strong style={{ color: 'green' }}> (x{inCart} in cart)</strong>
        )}
      </span>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </li>
  );
}

function CartList() {
  const { items } = useCart();
  if (items.length === 0) return <p>Cart is empty.</p>;
  return (
    <ul>
      {items.map(({ product, quantity }) => (
        <li key={product.id}>
          {product.name} x {quantity}
        </li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <CartProvider>
      <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
        <h1>addToCart</h1>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </ul>
        <h2>Cart</h2>
        <CartList />
      </div>
    </CartProvider>
  );
}

export default App;

/**
 * NOTE:
 * - push muterebbe l'array nello stato (vietato): sempre [...prev, item].
 * - La quantità sulla card deriva da items: zero stato duplicato, sempre
 *   sincronizzata con il carrello.
 */
