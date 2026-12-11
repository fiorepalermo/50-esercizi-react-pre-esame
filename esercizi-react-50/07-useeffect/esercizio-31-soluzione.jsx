/**
 * Esercizio 31: useEffect Fetch
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Data fetching in useEffect: la richiesta parte dopo il render e si
 * riesegue quando cambiano le dipendenze (es. [userId]).
 *
 * A cosa serve: Il fetch non può stare nel corpo del componente (impuro, girerebbe
 * a ogni render). useEffect + dipendenze = caricamento controllato dei dati.
 *
 * Quando usarlo / Best practice: Gestisci sempre loading/error/data. Cancella le
 * richieste obsolete con AbortController nel cleanup per evitare race conditions
 * (una risposta vecchia che sovrascrive quella nuova).
 */

import React, { useState, useEffect } from 'react';

function App() {
  const [userId, setUserId] = useState(1);
  const [state, setState] = useState({ loading: true, error: null, data: null });

  useEffect(() => {
    // AbortController: permette di cancellare la fetch
    const controller = new AbortController();

    setState({ loading: true, error: null, data: null });

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      signal: controller.signal, // collega la richiesta al controller
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setState({ loading: false, error: null, data }))
      .catch((err) => {
        // Un abort genera un errore "AbortError": va ignorato, non è un vero errore
        if (err.name === 'AbortError') return;
        setState({ loading: false, error: err.message, data: null });
      });

    // CLEANUP: se il componente smonta o userId cambia, cancella la richiesta
    // in corso. Senza questo, una risposta lenta e vecchia potrebbe sovrascrivere
    // quella nuova (race condition).
    return () => controller.abort();
  }, [userId]); // rieseguito quando cambia userId

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h2>Fetch with useEffect</h2>

      <select
        value={userId}
        onChange={(e) => setUserId(Number(e.target.value))}
        style={{ padding: 8, marginBottom: 16 }}
      >
        {[1, 2, 3, 4, 5].map((id) => (
          <option key={id} value={id}>
            User {id}
          </option>
        ))}
      </select>

      {state.loading && <p>Loading...</p>}
      {state.error && <p style={{ color: 'red' }}>Error: {state.error}</p>}
      {state.data && (
        <div style={{ padding: 15, background: '#f8f9fa', borderRadius: 8 }}>
          <h3>{state.data.name}</h3>
          <p>Email: {state.data.email}</p>
          <p>Phone: {state.data.phone}</p>
          <p>Company: {state.data.company.name}</p>
        </div>
      )}
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Race condition: cambi id velocemente -> due fetch in parallelo; se il primo
 *   (vecchio) risponde dopo il secondo, sovrascriverebbe i dati sbagliati.
 * - AbortController risolve alla radice cancellando la richiesta. In alternativa:
 *   un flag "cancelled" nel cleanup e il check prima di setState.
 */
