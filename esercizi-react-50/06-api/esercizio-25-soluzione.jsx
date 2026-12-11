/**
 * Esercizio 25: Gestione Stati API
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Ogni chiamata asincrona ha tre stati: loading, error, data.
 *
 * A cosa serve: UX appropriata in ogni fase (spinner, errore, dati) e
 * prevedibilità: gli stati sono mutuamente esclusivi e chiari.
 *
 * Quando usarlo / Best practice: Sempre con richieste asincrone. Un oggetto
 * stato unico { loading, error, data } rende impossibili combinazioni
 * incoerenti (es. loading=true e data presente).
 */

import React, { useState, useEffect } from 'react';

function App() {
  // Un solo oggetto: le tre fasi sono mutuamente esclusive
  const [state, setState] = useState({ loading: true, error: null, data: null });

  const fetchData = () => {
    setState({ loading: true, error: null, data: null }); // reset a ogni richiesta
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setState({ loading: false, error: null, data }))
      .catch((err) => setState({ loading: false, error: err.message, data: null }));
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // UI a cascata: un solo ramo attivo per volta
  if (state.loading) return <p style={{ padding: 20 }}>Loading...</p>;
  if (state.error)
    return (
      <div style={{ padding: 20 }}>
        <p style={{ color: 'red' }}>Error: {state.error}</p>
        <button onClick={fetchData}>Retry</button>
      </div>
    );

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h2>Users</h2>
      <ul>
        {state.data.map((user) => (
          <li key={user.id}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Il reset iniziale (loading: true, data: null) evita di mostrare dati vecchi
 *   durante un retry.
 * - Alternativa comune: tre useState separati. L'oggetto unico previene stati
 *   incoerenti; i tre useState sono più verbosi ma flessibili.
 */
