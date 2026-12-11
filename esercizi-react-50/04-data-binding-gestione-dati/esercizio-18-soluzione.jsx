/**
 * Esercizio 18: Immutabilità
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Principio di non mutare mai stato/props direttamente, creando sempre
 * nuove copie con le modifiche.
 *
 * A cosa serve: React usa il confronto per reference (===) per rilevare i
 * cambiamenti. Mutare l'oggetto originale non cambia la reference: nessun
 * re-render, bug silenziosi. L'immutabilità rende il flusso prevedibile.
 *
 * Quando usarlo / Best practice: Sempre. Spread per oggetti, spread/filter/map
 * per array. Per stato profondamente annidato valuta Immer o normalize lo stato.
 */

import React, { useState } from 'react';

function App() {
  const [user, setUser] = useState({
    name: 'John',
    address: { city: 'Rome', country: 'Italy' },
    hobbies: ['reading', 'coding'],
  });

  // 1. Aggiorna campo top-level: spread dell'oggetto, sovrascrivo name
  const updateName = () =>
    setUser((prev) => ({ ...prev, name: prev.name === 'John' ? 'Jane' : 'John' }));

  // 2. Aggiorna campo ANNIDATO: devo copiare OGNI livello toccato
  const updateCity = () =>
    setUser((prev) => ({
      ...prev, // copia livello 1
      address: {
        ...prev.address, // copia livello 2 (altrimenti muterei l'originale!)
        city: prev.address.city === 'Rome' ? 'Milan' : 'Rome',
      },
    }));

  // 3. Aggiunge hobby: nuovo array con spread (immutabile)
  const addHobby = () =>
    setUser((prev) => ({
      ...prev,
      hobbies: [...prev.hobbies, `hobby-${prev.hobbies.length + 1}`],
    }));

  // 4. Rimuove ultimo hobby: .slice() restituisce un nuovo array
  const removeHobby = () =>
    setUser((prev) => ({ ...prev, hobbies: prev.hobbies.slice(0, -1) }));

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h2>Immutability Demo</h2>

      <pre style={{ background: '#333', color: '#fff', padding: 15 }}>
        {JSON.stringify(user, null, 2)}
      </pre>

      <button onClick={updateName}>Toggle Name</button>{' '}
      <button onClick={updateCity}>Toggle City</button>{' '}
      <button onClick={addHobby}>Add Hobby</button>{' '}
      <button onClick={removeHobby}>Remove Last Hobby</button>

      <div style={{ marginTop: 20, padding: 15, background: '#f8f9fa' }}>
        <h4>Metodi mutanti vs immutabili:</h4>
        <ul>
          <li>Aggiungere: <code>push()</code> NO → <code>[...arr, item]</code> SÌ</li>
          <li>Rimuovere: <code>splice()</code> NO → <code>filter()</code> / <code>slice()</code> SÌ</li>
          <li>Aggiornare: <code>arr[i] = x</code> NO → <code>map()</code> SÌ</li>
          <li>Ordinare: <code>sort()</code> muta! → <code>[...arr].sort()</code> SÌ</li>
        </ul>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Lo spread è SHALLOW (superficiale): {...prev} copia solo il primo livello.
 *   Per campi annidati devi copiare esplicitamente ogni livello modificato.
 * - Immer permette di scrivere codice "mutante" che produce comunque
 *   oggetti immutabili: produce(state, draft => { draft.name = 'Jane' }).
 */
