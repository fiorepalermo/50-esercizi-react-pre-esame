/**
 * Esercizio 17: Filtro e Ricerca
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Il filtraggio crea un sottoinsieme di un array con .filter() in base
 * a criteri (es. ricerca testuale).
 *
 * A cosa serve: Permette all'utente di trovare elementi in collezioni grandi.
 * .filter() restituisce un nuovo array: rispetta l'immutabilità richiesta da React.
 *
 * Quando usarlo / Best practice: Deriva i dati filtrati dallo stato (non salvarli
 * nello stato!), usa toLowerCase() per case-insensitive, useMemo per filtri costosi.
 */

import React, { useState } from 'react';

const products = [
  { id: 1, name: 'Laptop', category: 'Electronics' },
  { id: 2, name: 'T-Shirt', category: 'Clothing' },
  { id: 3, name: 'Lamp', category: 'Home' },
  { id: 4, name: 'Smartphone', category: 'Electronics' },
  { id: 5, name: 'Novel', category: 'Books' },
];

function App() {
  // Stato per il termine di ricerca (l'unico stato necessario)
  const [query, setQuery] = useState('');

  // La lista filtrata è DERIVATA: ricalcolata ad ogni render.
  // Non va salvata nello stato, sarebbe una duplicazione (single source of truth).
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h2>Search Products</h2>

      {/* Input controllato: value legato allo stato, onChange lo aggiorna */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        style={{ width: '100%', padding: 8, marginBottom: 12 }}
      />

      <p>
        Found <strong>{filtered.length}</strong> of {products.length} products
      </p>

      {filtered.length === 0 ? (
        <p>No products match "{query}"</p>
      ) : (
        <ul>
          {filtered.map((p) => (
            <li key={p.id}>
              {p.name} <em>({p.category})</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Pattern "derive, don't duplicate": la lista filtrata non è nello stato,
 *   viene ricalcolata ad ogni render. Meno bug, stato sempre coerente.
 * - Per liste molto lunghe: const filtered = useMemo(() =>
 *   products.filter(...), [query]) evita ricalcoli inutili.
 * - Filtro multi-campo: p.name.includes(q) || p.category.includes(q).
 */
