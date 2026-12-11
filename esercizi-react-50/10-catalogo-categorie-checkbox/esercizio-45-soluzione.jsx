/**
 * Esercizio 45: Integrazione Catalogo
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Sintesi del modulo: dati + ricerca + categorie + reset + ordinamento
 * in un catalogo coeso con componenti separati.
 *
 * A cosa serve: Struttura pulita (FilterBar / ProductList / ProductCard) che
 * nel modulo 11 si estende con il carrello senza riscritture.
 *
 * Quando usarlo / Best practice: Dati costanti separati dallo stato filtri;
 * derivazioni nel render; stato vuoto e conteggio sempre visibili.
 */

import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 999 },
  { id: 2, name: 'T-Shirt', category: 'Clothing', price: 19.99 },
  { id: 3, name: 'Lamp', category: 'Home', price: 45 },
  { id: 4, name: 'Smartphone', category: 'Electronics', price: 699 },
  { id: 5, name: 'Novel', category: 'Books', price: 14.99 },
];

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home'];

// --- Componenti separati: riutilizzabili e testabili ---

function FilterBar({ search, onSearch, selected, onToggle, onReset, sort, onSort, hasFilters }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search products..."
          style={{ flex: 1, padding: 8 }}
        />
        <select value={sort} onChange={(e) => onSort(e.target.value)} style={{ padding: 8 }}>
          <option value="">Sort: none</option>
          <option value="asc">Price: low to high</option>
          <option value="desc">Price: high to low</option>
        </select>
      </div>

      {CATEGORIES.map((category) => (
        <label key={category} style={{ marginRight: 12 }}>
          <input
            type="checkbox"
            checked={selected.includes(category)}
            onChange={() => onToggle(category)}
          />{' '}
          {category}
        </label>
      ))}

      {hasFilters && (
        <div style={{ marginTop: 8 }}>
          <button onClick={onReset}>Reset filters</button>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <li
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: 10,
        borderBottom: '1px solid #eee',
      }}
    >
      <span>
        <strong>{product.name}</strong> <em>({product.category})</em>
      </span>
      <span>${product.price.toFixed(2)}</span>
    </li>
  );
}

function ProductList({ products }) {
  if (products.length === 0) {
    // Stato vuoto esplicito: feedback chiaro all'utente
    return <p style={{ color: '#999' }}>No products match your filters.</p>;
  }
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </ul>
  );
}

function App() {
  // Stato filtri (l'unico stato dell'app)
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState([]);
  const [sort, setSort] = useState('');

  const toggle = (category) => {
    setSelected((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const resetFilters = () => {
    setSearch('');
    setSelected([]);
    setSort('');
  };

  // DERIVAZIONI: filtri concatenati + ordinamento (copia con spread prima di sort!)
  const filtered = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (selected.length === 0 || selected.includes(p.category))
  );
  const sorted =
    sort === ''
      ? filtered
      : [...filtered].sort((a, b) =>
          sort === 'asc' ? a.price - b.price : b.price - a.price
        );

  const hasFilters = search !== '' || selected.length > 0 || sort !== '';

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h1>Product Catalog</h1>

      <FilterBar
        search={search}
        onSearch={setSearch}
        selected={selected}
        onToggle={toggle}
        onReset={resetFilters}
        sort={sort}
        onSort={setSort}
        hasFilters={hasFilters}
      />

      <p>
        Showing <strong>{sorted.length}</strong> of {PRODUCTS.length} products
      </p>

      <ProductList products={sorted} />
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - [...filtered].sort(): sort muta in place, serve la copia per rispettare
 *   l'immutabilità (vedi es. 18).
 * - Next step (modulo 11): aggiungere CartContext e un pulsante "Add to cart"
 *   in ProductCard, senza cambiare la struttura dei filtri.
 */
