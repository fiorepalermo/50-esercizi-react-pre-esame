/**
 * Esercizio 46: CartContext
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Context globale con lo stato del carrello (items) e le azioni
 * addToCart / removeFromCart / updateQuantity / clearCart.
 *
 * A cosa serve: Il carrello serve a componenti distanti (header, catalogo,
 * checkout): il Context elimina il prop drilling. File dedicato + custom hook.
 *
 * Quando usarlo / Best practice: items = [{ product, quantity }]; azioni
 * immutabili; value memoizzato con useMemo; totali DERIVATI con reduce.
 */

import React, { createContext, useState, useContext, useMemo } from 'react';

// --- 1. Context ---
const CartContext = createContext(null);

// --- 2. Provider: possiede lo stato e tutte le azioni ---
function CartProvider({ children }) {
  // items: array di { product, quantity }. quantity separata dal prodotto:
  // non duplico i dati del prodotto, solo la quantità cambia.
  const [items, setItems] = useState([]);

  // Aggiunge un prodotto: se esiste già incrementa la quantità
  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        // Immutabilità: map + spread per aggiornare solo l'item toccato
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  // Rimuove TUTTE le unità di un prodotto
  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  // Imposta la quantità; a 0 (o meno) rimuove l'item
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  // Svuota il carrello
  const clearCart = () => setItems([]);

  // useMemo: senza, un nuovo oggetto value a ogni render del Provider
  // farebbe re-renderizzare OGNI consumer, anche senza cambiamenti reali.
  // addToCart ecc. sono funzioni stabili (definite nel Provider) e vanno
  // incluse nelle dipendenze per correttezza con exhaustive-deps.
  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, updateQuantity, clearCart }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// --- 3. Custom hook: unico punto di accesso, con validazione fail-fast ---
function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve essere usato dentro <CartProvider>');
  return ctx;
}

// --- 4. Componenti consumer ---

function Header() {
  // Il badge legge il carrello direttamente dal Context: zero prop drilling
  const { items } = useCart();
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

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

function App() {
  return (
    <CartProvider>
      <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
        <Header />
        <p style={{ color: '#666' }}>
          Struttura base completa. Le azioni vengono usate negli esercizi 47-48,
          i totali nell'esercizio 49, l'integrazione nel 50.
        </p>
      </div>
    </CartProvider>
  );
}

export default App;
export { CartProvider, useCart };

/**
 * NOTE:
 * - I totali NON vanno nello stato: si derivano con reduce ad ogni render
 *   (l'es. 49 mostra come). Stato duplicato = rischio desincronizzazione.
 * - In un progetto reale: file CartContext.jsx separato con questi export.
 */
