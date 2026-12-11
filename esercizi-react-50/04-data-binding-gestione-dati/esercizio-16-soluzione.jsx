/**
 * Esercizio 16: Key Prop
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: La key è un identificatore univoco che React usa nel diffing per
 * tracciare gli elementi di una lista tra i re-render.
 *
 * A cosa serve: Ottimizza il rendering (React aggiorna solo ciò che è cambiato)
 * e preserva lo stato dei componenti. Key sbagliate = bug e perdita di stato.
 *
 * Quando usarlo / Best practice: Sempre nelle liste. ID stabili e univoci,
 * mai indice se la lista si riordina/filtra, mai valori generati nel render.
 */

import React, { useState } from 'react';

let nextId = 4;

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build a project' },
    { id: 3, text: 'Get a job' },
  ]);

  const removeFirst = () => {
    // Rimuove il primo elemento: con ID come key React capisce che
    // l'elemento 1 è stato rimosso e gli altri sono rimasti gli stessi.
    setTodos((prev) => prev.slice(1));
  };

  const addTodo = () => {
    setTodos((prev) => [...prev, { id: nextId++, text: `New todo ${nextId}` }]);
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h2>Key Prop Demo</h2>

      <h3>With stable IDs as keys (correct)</h3>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}{' '}
            {/* defaultValue: input NON controllato. Con key stabile, il testo
                digitato resta associato all'elemento corretto dopo la rimozione. */}
            <input defaultValue={todo.text} placeholder="Edit me..." />
          </li>
        ))}
      </ul>

      <button onClick={removeFirst}>Remove First</button>{' '}
      <button onClick={addTodo}>Add Todo</button>

      <div style={{ marginTop: 30, padding: 15, background: '#f8f9fa' }}>
        <h4>Perché l'indice è problematico:</h4>
        <p>
          Lista [A, B, C] con keys [0, 1, 2]. Rimuovendo A, la lista diventa
          [B, C] con keys [0, 1]. React pensa che B sia diventato "B→C" e C sia
          stato rimosso, ma in realtà è A ad essere stato rimosso: lo stato degli
          input (DOM interno) finisce associato all'elemento sbagliato.
        </p>
        <p>
          L'indice è accettabile solo se: la lista è statica (mai riordinata,
          filtrata o con elementi rimossi in mezzo) e gli elementi non hanno
          stato interno.
        </p>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - React usa le key nell'algoritmo di reconciliation per confrontare gli
 *   alberi Virtual DOM: elementi con stessa key vengono riutilizzati.
 * - La key non è accessibile come prop nel componente figlio: è metadato interno.
 */
