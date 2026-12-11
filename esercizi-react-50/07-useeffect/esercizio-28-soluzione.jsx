/**
 * Esercizio 28: useEffect Basics
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Hook per side effects (fetch, timer, subscription, DOM) nei componenti
 * funzionali, eseguito DOPO il render.
 *
 * A cosa serve: Il corpo del componente deve restare puro; useEffect separa gli
 * effetti collaterali dal rendering, controllandone tempistica e ripetizione.
 * Sostituisce componentDidMount/Update/Unmount delle classi.
 *
 * Quando usarlo / Best practice: Effetti verso il mondo esterno. Senza array di
 * dipendenze l'effetto gira dopo OGNI render: utile per document.title, rischioso per fetch.
 */

import React, { useState, useEffect } from 'react';

function App() {
  const [count, setCount] = useState(0);

  // Senza array di dipendenze: eseguito DOPO OGNI render
  useEffect(() => {
    // Side effect: modifica qualcosa FUORI da React (document)
    document.title = `Count: ${count}`;
    console.log(`[Effect] eseguito dopo il render, count = ${count}`);
  }); // <-- nessuna dipendenza dichiarata

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20, textAlign: 'center' }}>
      <h2>useEffect Basics</h2>
      <p style={{ fontSize: 32 }}>{count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <p style={{ color: '#666', fontSize: 13 }}>
        Osserva la console e il titolo del tab del browser: l'effetto gira dopo
        ogni render (montaggio + ogni aggiornamento).
      </p>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Flusso: render → commit al DOM → esecuzione degli effetti.
 * - Un componente "puro" nel corpo: niente fetch, niente mutation, niente DOM.
 * - Effetto senza dipendenze = componentDidMount + componentDidUpdate.
 */
