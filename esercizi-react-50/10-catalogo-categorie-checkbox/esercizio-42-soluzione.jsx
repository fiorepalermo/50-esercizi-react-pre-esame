/**
 * Esercizio 42: Array di Categorie Selezionate
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Stato come array di valori selezionati, manipolato in modo immutabile
 * (includes/filter/spread).
 *
 * A cosa serve: L'array si usa direttamente per filtrare: products.filter(p =>
 * selected.includes(p.category)). Nessuna selezione = nessun filtro.
 *
 * Quando usarlo / Best practice: Un solo handler toggle; filtra nel render
 * (deriva, non duplicare); reset con setSelected([]).
 */

import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Laptop', category: 'Electronics' },
  { id: 2, name: 'T-Shirt', category: 'Clothing' },
  { id: 3, name: 'Novel', category: 'Books' },
  { id: 4, name: 'Smartphone', category: 'Electronics' },
  { id: 5, name: 'Lamp', category: 'Home' },
];

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home'];

function App() {
  const [selected, setSelected] = useState([]);

  const toggle = (category) => {
    setSelected((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // Filtro derivato: array vuoto = mostra tutti (nessun filtro attivo)
  const filtered =
    selected.length === 0
      ? PRODUCTS
      : PRODUCTS.filter((p) => selected.includes(p.category));

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h2>Category Filter</h2>

      <div style={{ marginBottom: 16 }}>
        {CATEGORIES.map((category) => (
          <label key={category} style={{ marginRight: 12 }}>
            <input
              type="checkbox"
              checked={selected.includes(category)}
              onChange={() => toggle(category)}
            />{' '}
            {category}
          </label>
        ))}
      </div>

      <p>
        Showing <strong>{filtered.length}</strong> of {PRODUCTS.length} products
      </p>

      <ul>
        {filtered.map((p) => (
          <li key={p.id}>
            {p.name} <em>({p.category})</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Alternativa con oggetto: { Electronics: true, Clothing: false }. Più
 *   leggibile per poche categorie; l'array scala meglio e si serializza in URL.
 * - Il filtraggio avviene ad ogni render: per liste grandi usa useMemo.
 */
