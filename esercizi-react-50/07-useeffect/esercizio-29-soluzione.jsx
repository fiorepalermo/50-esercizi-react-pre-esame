/**
 * Esercizio 29: useEffect con Dipendenze
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: L'array di dipendenze (secondo argomento) controlla quando l'effetto
 * si riesegue: [] = solo al mount, [a] = al mount e quando "a" cambia.
 *
 * A cosa serve: Evita effetti superflui (es. fetch a ogni render). React
 * confronta le dipendenze con Object.is tra un render e il successivo.
 *
 * Quando usarlo / Best practice: Dichiara TUTTE le variabili esterne usate
 * nell'effetto (regola exhaustive-deps). Oggetti/arrays sono confrontati per
 * reference: nuovi a ogni render → effetto che gira sempre.
 */

import React, { useState, useEffect } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  // Contatori di esecuzione per visualizzare quando gira ogni effetto
  const [runs, setRuns] = useState({ mount: 0, count: 0, both: 0 });

  // Effetto 1: [] -> SOLO al mount
  useEffect(() => {
    console.log('[Effetto 1] solo al mount');
    setRuns((r) => ({ ...r, mount: r.mount + 1 }));
  }, []);

  // Effetto 2: [count] -> al mount e quando count cambia
  useEffect(() => {
    console.log('[Effetto 2] count =', count);
    setRuns((r) => ({ ...r, count: r.count + 1 }));
  }, [count]);

  // Effetto 3: [count, step] -> al mount e quando UNO dei due cambia
  useEffect(() => {
    console.log('[Effetto 3] count =', count, ', step =', step);
    setRuns((r) => ({ ...r, both: r.both + 1 }));
  }, [count, step]);

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h2>Effect Dependencies</h2>

      <p>count = {count} | step = {step}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment count</button>{' '}
      <button onClick={() => setStep((s) => s + 1)}>Increment step</button>

      <div style={{ marginTop: 20, padding: 15, background: '#f8f9fa' }}>
        <h4>Esecuzioni:</h4>
        <ul>
          <li>Effetto [] (solo mount): <strong>{runs.mount}</strong></li>
          <li>Effetto [count]: <strong>{runs.count}</strong></li>
          <li>Effetto [count, step]: <strong>{runs.both}</strong></li>
        </ul>
        <p style={{ fontSize: 13, color: '#666' }}>
          Clicca i pulsanti e osserva: il primo effetto non gira mai più; il
          secondo solo quando cambia count; il terzo quando cambia uno dei due.
        </p>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Dimenticare una dipendenza = effetto che usa valori "stale" (vecchi): bug classico.
 * - { } e [ ] letterali sono nuovi oggetti a ogni render: come dipendenze fanno
 *   girare l'effetto a ogni render. Estrarli con useMemo se necessari.
 */
