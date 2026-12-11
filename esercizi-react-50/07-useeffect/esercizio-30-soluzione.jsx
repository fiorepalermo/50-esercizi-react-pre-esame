/**
 * Esercizio 30: useEffect Cleanup
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: La funzione ritornata da useEffect è il cleanup: eseguito prima di
 * ogni re-esecuzione dell'effetto e allo smontaggio del componente.
 *
 * A cosa serve: Previene memory leak e aggiornamenti su componenti smontati:
 * timer, listener e subscription vengono rilasciati correttamente.
 *
 * Quando usarlo / Best practice: Sempre con setInterval, addEventListener,
 * WebSocket, AbortController. Il cleanup deve rilasciare ciò che l'effetto crea.
 */

import React, { useState, useEffect } from 'react';

// Componente figlio con il timer: verrà montato/smontato dal padre
function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('[Timer] mount: avvio interval');
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    // CLEANUP: gira allo smontaggio e prima di ogni re-esecuzione
    return () => {
      console.log('[Timer] cleanup: clearInterval');
      clearInterval(id);
    };
  }, []); // [] -> l'interval parte una sola volta

  return <p>Timer attivo da {seconds} secondi</p>;
}

function App() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20, textAlign: 'center' }}>
      <h2>useEffect Cleanup</h2>

      {showTimer && <Timer />}

      <button onClick={() => setShowTimer((s) => !s)}>
        {showTimer ? 'Unmount Timer' : 'Mount Timer'}
      </button>

      <p style={{ fontSize: 13, color: '#666', marginTop: 20 }}>
        Apri la console: al mount vedi l'avvio, allo smontaggio il cleanup che
        ferma l'interval. Senza cleanup, l'interval continuerebbe a girare
        anche dopo lo smontaggio (memory leak).
      </p>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Il cleanup gira ANCHE quando le dipendenze cambiano: chiude il "vecchio"
 *   effetto prima di aprire il nuovo (es. re-subscribe con nuovo valore).
 * - Pattern fetch con cleanup: AbortController + signal, abort() nel cleanup.
 */
