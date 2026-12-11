/**
 * Esercizio 43: Filtro Combinato
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Più criteri applicati insieme (ricerca testuale AND categorie),
 * combinati concatenando .filter().
 *
 * A cosa serve: Comportamento standard di un e-commerce: cercare dentro un
 * sottoinsieme. Ogni criterio resta una riga indipendente e leggibile.
 *
 * Quando usarlo / Best practice: Criterio inattivo = pass-through (testo vuoto
 * o array vuoto non filtrano). useMemo per liste grandi.
 */

import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Laptop', category: 'Electronics' },
  { id: 2, name: 'T-Shirt', category: 'Clothing' },
  { id: 3, name: 'Lamp', category: 'Home' },
  { id: 4, name: 'Smartphone', category: 'Electronics' },
  { id: 5, name: 'Love Novel', category: 'Books' },
];

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home'];

function App() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState([]);

  const toggle = (category) => {
    setSelected((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // FILTRO COMBINATO: tre criteri concatenati con AND logico.
  // 1. Testo: match sul nome, case-insensitive (pass-through se vuoto)
  const bySearch = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  // 2. Categorie: appartenenza all'array (pass-through se vuoto)
  const byCategory =
    selected.length === 0
      ? bySearch
      : bySearch.filter((p) => selected.includes(p.category));

  const filtered = byCategory;

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h2>Combined Filter</h2>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name..."
        style={{ width: '100%', padding: 8, marginBottom: 12 }}
      />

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

      <p style={{ marginTop: 12 }}>
        Showing <strong>{filtered.length}</strong> of {PRODUCTS.length} products
      </p>

      {/* Badge dei filtri attivi: feedback all'utente */}
      {(search || selected.length > 0) && (
        <p style={{ fontSize: 13, color: '#666' }}>
          Active filters: {search && `"${search}"`}{' '}
          {selected.length > 0 && `in [${selected.join(', ')}]`}
        </p>
      )}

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
 * - Concatenare filter(A).filter(B) equivale a un solo filter con &&, ma ogni
 *   criterio è isolato, testabile e modificabile separatamente.
 * - Estensibilità: aggiungere un terzo criterio (prezzo max) = un filter in più.
 */
