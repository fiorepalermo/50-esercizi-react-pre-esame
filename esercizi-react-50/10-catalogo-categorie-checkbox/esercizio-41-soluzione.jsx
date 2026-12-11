/**
 * Esercizio 41: Checkbox Controllati
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Checkbox il cui stato checked è posseduto da React state; l'utente
 * lo cambia solo via onChange.
 *
 * A cosa serve: Le selezioni vivono in React: contatori, pulsanti e filtri si
 * sincronizzano automaticamente. Base delle selezioni multiple del catalogo.
 *
 * Quando usarlo / Best practice: checked + onChange sempre insieme; leggi
 * e.target.checked; per gruppi usa array di id + toggle immutabile.
 */

import React, { useState } from 'react';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home'];

function App() {
  // Stato: array di categorie selezionate (single source of truth)
  const [selected, setSelected] = useState(['Electronics']);

  // Toggle immutabile: presente -> filter (rimuovi), assente -> spread (aggiungi)
  const toggle = (category) => {
    setSelected((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // Valori DERIVATI: nessuno stato extra necessario
  const allSelected = selected.length === CATEGORIES.length;

  const toggleAll = () => {
    setSelected(allSelected ? [] : CATEGORIES);
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>Controlled Checkboxes</h2>

      {CATEGORIES.map((category) => (
        <label key={category} style={{ display: 'block', marginBottom: 6 }}>
          <input
            type="checkbox"
            checked={selected.includes(category)} // React possiede lo stato
            onChange={() => toggle(category)}
          />{' '}
          {category}
        </label>
      ))}

      <p style={{ marginTop: 12 }}>
        Selected: <strong>{selected.length}</strong> of {CATEGORIES.length}
      </p>
      <button onClick={toggleAll}>
        {allSelected ? 'Deselect all' : 'Select all'}
      </button>

      <p style={{ color: '#666', fontSize: 13, marginTop: 12 }}>
        Stato corrente: [{selected.join(', ')}]
      </p>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - defaultChecked = non controllato (solo iniziale); checked = controllato.
 * - allSelected è derivato: se lo salvassi nello stato, rischierebbe di
 *   desincronizzarsi con le selezioni.
 */
