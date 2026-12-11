/**
 * Esercizio 44: Reset Filtri
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Azione che riporta tutti i criteri di filtro ai valori iniziali.
 *
 * A cosa serve: Con più filtri combinati, l'utente torna alla lista completa
 * con un click. hasActiveFilters si DERIVA dallo stato, senza duplicarlo.
 *
 * Quando usarlo / Best practice: Reset totale (tutti i criteri) + reset
 * parziali (solo testo). Mostra il reset solo quando serve.
 */

import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Laptop', category: 'Electronics' },
  { id: 2, name: 'T-Shirt', category: 'Clothing' },
  { id: 3, name: 'Lamp', category: 'Home' },
  { id: 4, name: 'Smartphone', category: 'Electronics' },
];

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home'];

function App() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState([]);

  // Derivazioni dallo stato: nessun valore duplicato
  const hasActiveFilters = search !== '' || selected.length > 0;
  const activeCount = (search ? 1 : 0) + selected.length;

  const toggle = (category) => {
    setSelected((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // RESET TOTALE: ogni criterio torna al valore iniziale
  const resetFilters = () => {
    setSearch('');
    setSelected([]);
  };

  // RESET PARZIALE: solo la ricerca
  const clearSearch = () => setSearch('');

  const filtered = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (selected.length === 0 || selected.includes(p.category))
  );

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h2>Filters with Reset</h2>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          style={{ flex: 1, padding: 8 }}
        />
        {/* Reset parziale: visibile solo con testo attivo */}
        {search && (
          <button onClick={clearSearch} title="Clear search">
            X
          </button>
        )}
      </div>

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
        {filtered.length} results | {activeCount} active filter
        {activeCount === 1 ? '' : 's'}
      </p>

      {/* RESET TOTALE: visibile solo se almeno un filtro è attivo */}
      {hasActiveFilters && <button onClick={resetFilters}>Reset all filters</button>}

      <ul style={{ marginTop: 16 }}>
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
 * - hasActiveFilters derivato: se lo salassi nello stato, potresti avere
 *   "reset visibile" ma nessun filtro reale (desincronizzazione).
 * - Con filtri condivisi tra più componenti (catalogo + sidebar), sposta
 *   stato e azioni in un FilterContext (vedi modulo 11 per il pattern).
 */
