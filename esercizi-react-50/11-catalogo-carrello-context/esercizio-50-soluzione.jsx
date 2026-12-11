/**
 * Esercizio 50: Integrazione Completa
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Catalogo con filtri + carrello globale, organizzati in DUE Context
 * separati (FilterContext e CartContext) con rispettivi custom hook.
 *
 * A cosa serve: Progetto di sintesi: stato multi-dominio in Context separati
 * (re-render isolati: cambiare un filtro non re-renderizza il carrello e viceversa),
 * componenti che consumano solo il loro dominio.
 *
 * Quando usarlo / Best practice: Un Context per dominio; hook useFilters/useCart;
 * componenti consumer minimi; main.jsx monta i Provider in cascata.
 */

import React, { createContext, useState, useContext, useMemo } from 'react';

// ============ DATI ============

const PRODUCTS = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 999 },
  { id: 2, name: 'T-Shirt', category: 'Clothing', price: 19.99 },
  { id: 3, name: 'Novel', category: 'Books', price: 14.99 },
  { id: 4, name: 'Smartphone', category: 'Electronics', price: 699 },
  { id: 5, name: 'Lamp', category: 'Home', price: 45 },
];

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home'];

// ============ FILTER CONTEXT ============

const FilterContext = createContext(null);

function FilterProvider({ children }) {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedCategories([]);
  };

  const value = useMemo(
    () => ({ search, setSearch, selectedCategories, toggleCategory, resetFilters }),
    [search, selectedCategories]
  );

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilters dentro FilterProvider');
  return ctx;
}

// ============ CART CONTEXT (come es. 49) ============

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

// ============ COMPONENTI UI ============

// Header: consuma SOLO il carrello (badge + totale)
function Header({ onOpenCart }) {
  const { totalItems, totalPrice } = useCart();
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        background: '#333',
        color: '#fff',
        marginBottom: 20,
        borderRadius: 8,
      }}
    >
      <strong>My Shop</strong>
      <button
        onClick={onOpenCart}
        style={{
          padding: '8px 16px',
          borderRadius: 20,
          border: 'none',
          cursor: 'pointer',
          background: '#ffc107',
        }}
      >
        Cart ({totalItems}) — ${totalPrice.toFixed(2)}
      </button>
    </header>
  );
}

// FilterBar: consuma SOLO i filtri
function FilterBar() {
  const { search, setSearch, selectedCategories, toggleCategory, resetFilters } =
    useFilters();
  const hasFilters = search !== '' || selectedCategories.length > 0;

  return (
    <div style={{ marginBottom: 16 }}>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        style={{ width: '100%', padding: 8, marginBottom: 8 }}
      />
      {CATEGORIES.map((category) => (
        <label key={category} style={{ marginRight: 12 }}>
          <input
            type="checkbox"
            checked={selectedCategories.includes(category)}
            onChange={() => toggleCategory(category)}
          />{' '}
          {category}
        </label>
      ))}
      {hasFilters && (
        <div style={{ marginTop: 8 }}>
          <button onClick={resetFilters}>Reset filters</button>
        </div>
      )}
    </div>
  );
}

// ProductCard: consuma SOLO il carrello (addToCart)
function ProductCard({ product }) {
  const { addToCart, items } = useCart();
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
        <strong>{product.name}</strong> <em>({product.category})</em> — $
        {product.price.toFixed(2)}
        {inCart > 0 && <strong style={{ color: 'green' }}> x{inCart}</strong>}
      </span>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </li>
  );
}

// CatalogPage: combina filtri (ricerca derivata) e lista
function CatalogPage() {
  const { search, selectedCategories } = useFilters();

  // Filtro combinato (come es. 43): testo AND categorie
  const filtered = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (selectedCategories.length === 0 ||
        selectedCategories.includes(p.category))
  );

  return (
    <div>
      <h2>Catalog</h2>
      <FilterBar />
      <p style={{ fontSize: 13, color: '#666' }}>
        {filtered.length} of {PRODUCTS.length} products
      </p>
      {filtered.length === 0 ? (
        <p style={{ color: '#999' }}>No products match your filters.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </ul>
      )}
    </div>
  );
}

// CartSidebar: consuma SOLO il carrello, con gestione quantità (es. 48-49)
function CartSidebar({ onClose }) {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();

  return (
    <div
      style={{
        border: '2px solid #007bff',
        borderRadius: 8,
        padding: 16,
        marginTop: 20,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h2 style={{ margin: 0 }}>Cart</h2>
        <button onClick={onClose}>Close</button>
      </div>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 8,
                  borderBottom: '1px solid #eee',
                }}
              >
                <span>
                  {product.name} x{quantity} = $
                  {(product.price * quantity).toFixed(2)}
                </span>
                <span style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => updateQuantity(product.id, quantity - 1)}>
                    -
                  </button>
                  <button onClick={() => updateQuantity(product.id, quantity + 1)}>
                    +
                  </button>
                  <button onClick={() => removeFromCart(product.id)} style={{ color: 'red' }}>
                    X
                  </button>
                </span>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
            <strong>Total</strong>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>

          <button onClick={clearCart} style={{ marginTop: 12 }}>
            Clear cart
          </button>
          <button
            style={{ marginTop: 12, marginLeft: 8, background: '#28a745', color: '#fff' }}
            onClick={() => alert('Checkout flow: form + POST /orders (vedi moduli 5 e 6)')}
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

// ============ APP: composition root ============

function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    // I Provider in cascata: entrambi i domini disponibili a tutta l'app.
    // In un progetto reale stanno in main.jsx.
    <FilterProvider>
      <CartProvider>
        <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
          <Header onOpenCart={() => setCartOpen((o) => !o)} />
          <CatalogPage />
          {cartOpen && <CartSidebar onClose={() => setCartOpen(false)} />}
        </div>
      </CartProvider>
    </FilterProvider>
  );
}

export default App;
export { FilterProvider, CartProvider, useFilters, useCart };

/**
 * NOTE:
 * - Perché DUE Context: cambiare un filtro re-renderizza solo i consumer dei
 *   filtri; cambiare il carrello solo i consumer del carrello. Un Context unico
 *   li accopperebbe.
 * - Passi per il checkout reale: form indirizzo (modulo 5) -> validazione ->
 *   POST /orders con items (modulo 6) -> conferma + clearCart (modulo 11).
 * - Estensioni: persistenza carrello in localStorage (useEffect), routing
 *   /catalog e /cart (modulo 8), prodotti da API (modulo 7).
 */
