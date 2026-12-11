/**
 * Esercizio 24: Fetch API
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: API nativa del browser per richieste HTTP asincrone, basata su Promise.
 *
 * A cosa serve: Recuperare dati da server esterni senza librerie. I dati vanno
 * nello stato React per renderizzare la UI reattivamente.
 *
 * Quando usarlo / Best practice: Controlla sempre res.ok (fetch non lancia
 * errori per 4xx/5xx), gestisci sempre il .catch(), usa res.json() per il body.
 */

import React, { useState, useEffect } from 'react';

function App() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((res) => {
        // IMPORTANTE: fetch risolve la Promise anche con 404/500!
        // Solo errori di rete (DNS, offline) la rifiutano.
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json(); // estrae il body JSON (anche asincrono)
      })
      .then((data) => setPosts(data))
      .catch((err) => setError(err.message)); // gestisce errori di rete e HTTP
  }, []); // [] = esegui una sola volta al mount

  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20 }}>
      <h2>Posts from API</h2>
      {posts.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id} style={{ marginBottom: 12 }}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - res.json() è ASINCRONO: restituisce una Promise, serve un altro .then().
 * - res.ok è true solo per status 2xx. Senza quel check, un 404 finirebbe
 *   nel .then() come se fosse successo.
 */
