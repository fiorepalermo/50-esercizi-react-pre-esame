/**
 * Esercizio 19: Controlled Components
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Input il cui valore è gestito da React state (value + onChange).
 *
 * A cosa serve: React diventa la single source of truth. Permette validazione
 * in tempo reale, trasformazioni, e sincronizzazione garantita tra UI e stato.
 *
 * Quando usarlo / Best practice: Per quasi tutti i form. Senza onChange su un
 * input con value, l'input risulta "sola lettura" (React warning).
 */

import React, { useState } from 'react';

function App() {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // previene il reload della pagina
    alert(`Inviato: ${text}`);
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>Controlled Input</h2>

      <form onSubmit={handleSubmit}>
        {/* Controlled component: value dallo stato, onChange aggiorna lo stato */}
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
          style={{ width: '100%', padding: 8 }}
        />

        <p>
          Valore: <strong>{text || '(vuoto)'}</strong> — {text.length} caratteri
        </p>

        {/* Submit disabilitato finché l'input è vuoto: possibile solo perché
            il valore è controllato da React */}
        <button type="submit" disabled={text.trim() === ''}>
          Invia
        </button>
      </form>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - value: input controllato (React controlla il valore).
 * - defaultValue: input non controllato (solo valore iniziale, poi DOM).
 * - Un input con value ma senza onChange genera warning e non accetta input.
 */
