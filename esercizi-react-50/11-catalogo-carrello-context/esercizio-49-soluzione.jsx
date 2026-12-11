/**
 * Esercizio 49: Calcolo Totali
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: totalItems e totalPrice derivati dall'array items con reduce(),
 * non salvati nello stato.
 *
 * A cosa serve: Valori sempre coerenti con il carrello: impossibile
 * desincronizzarli (nessuna delle 4 azioni può "dimenticare" di aggiornarli).
 *
 * Quando usarlo / Best practice: reduce con valore iniziale 0; price *
 * quantity per riga; toFixed(2) solo per la VISUALIZZAZIONE (i calcoli
 * restano numerici).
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

  const removeFromCart = (productId) =>
    setItems((prev) => prev.filter((i) => i.product.id !== productId));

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

  // TOTALI DERIVATI: ricalcolati quando cambia items (dipendenza di useMemo).
  // reduce aggrega l'array in un singolo valore; 0 è l'accumulatore iniziale.
  const { totalItems, totalPrice } = useMemo(() => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = items.reduce(
      (sum, i) => sum + i.product.price * i.quantity,
      0
    );
    return { totalItems, totalPrice };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
    }),
    [items, totalItems, totalPrice]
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
  { id: 3, name: 'Book', price: 14.99 },
];

function Header() {
  const { totalItems } = useCart();
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: 12,
        background: '#333',
        color: '#fff',
        marginBottom: 20,
      }}
    >
      <strong>My Shop</strong>
      <span>Cart: {totalItems} item(s)</span>
    </header>
  );
}

function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <li style={{ display: 'flex', justifyContent: 'space-between', padding: 8 }}>
      <span>
        {product.name} — ${product.price.toFixed(2)}
      </span>
      <button onClick={() => addToCart(product)}>Add</button>
    </li>
  );
}

// Riepilogo con subtotale per riga + totale generale
function CartSummary() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) return <p>Cart is empty.</p>;

  return (
    <div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(({ product, quantity }) => (
          <li
            key={product.id}
            style={{ display: 'flex', justifyContent: 'space-between', padding: 6 }}
          >
            <span>
              {product.name} x {quantity}
            </span>
            <span>${(product.price * quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>

      <hr />
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>
          Total ({totalItems} item{totalItems === 1 ? '' : 's'})
        </strong>
        {/* toFixed(2) SOLO qui, per la visualizzazione */}
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      <button onClick={clearCart} style={{ marginTop: 12 }}>
        Clear cart
      </button>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
        <Header />
        <h2>Products</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </ul>
        <h2>Cart Summary</h2>
        <CartSummary />
      </div>
    </CartProvider>
  );
}

export default App;

/**
 * NOTE:
 * - Estensione: sconti/spedizioni sono altri step della pipeline dei totali:
 *   const total = subtotal * (1 - discount) + shipping.
 * - Per valute reali usa centesimi interi o librerie tipo currency.js:
 *   il floating point (0.1 + 0.2 !== 0.3) è una trappola classica.
 */
