/**
 * Esercizio 21: Form Checkbox
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Checkbox controllato con prop checked (non value) legata allo stato.
 *
 * A cosa serve: Selezione singola (boolean) o multipla (array di valori),
 * sincronizzata con React. Il toggle su array è immutabile con filter/spread.
 *
 * Quando usarlo / Best practice: boolean per checkbox singolo, array per
 * selezioni multiple. .includes() per verificare, filter+spread per aggiornare.
 */

import React, { useState } from 'react';

const INTERESTS = ['React', 'Vue', 'Angular', 'Svelte'];

function App() {
  const [accepted, setAccepted] = useState(false);
  const [interests, setInterests] = useState([]);

  // Toggle immutabile: se presente rimuovi (filter), altrimenti aggiungi (spread)
  const toggleInterest = (interest) => {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Interessi: ${interests.join(', ') || 'nessuno'}`);
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>Checkbox Form</h2>

      <form onSubmit={handleSubmit}>
        {/* Checkbox singolo: stato booleano */}
        <label style={{ display: 'block', marginBottom: 16 }}>
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
          />{' '}
          Accetto i termini e condizioni
        </label>

        <fieldset style={{ marginBottom: 16 }}>
          <legend>Interessi (selezione multipla):</legend>
          {INTERESTS.map((interest) => (
            <label key={interest} style={{ display: 'block' }}>
              <input
                type="checkbox"
                checked={interests.includes(interest)}
                onChange={() => toggleInterest(interest)}
              />{' '}
              {interest}
            </label>
          ))}
        </fieldset>

        <p>Selezionati: {interests.join(', ') || 'nessuno'}</p>

        {/* Submit condizionato al checkbox booleano */}
        <button type="submit" disabled={!accepted}>
          Invia
        </button>
      </form>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - checked (non value) è la prop che controlla lo stato di checkbox/radio.
 * - e.target.checked per leggere lo stato di un checkbox in onChange.
 * - Il pattern toggle con filter/spread rispetta l'immutabilità.
 */
