/**
 * Esercizio 26: Async/Await
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Sintassi moderna per le Promise: await sospende l'esecuzione finché
 * la Promise si risolve, rendendo il codice asincrono lineare e leggibile.
 *
 * A cosa serve: Elimina le catene di .then() e il callback hell; try/catch
 * gestisce gli errori come nel codice sincrono. Ideale per chiamate sequenziali.
 *
 * Quando usarlo / Best practice: Sempre che possibile. In useEffect dichiara
 * una funzione async interna e chiamala subito (l'effetto non può essere async).
 */

import React, { useState, useEffect } from 'react';

function App() {
  const [state, setState] = useState({ loading: true, error: null, data: null });

  useEffect(() => {
    // useEffect non può essere async: dichiariamo una funzione async interna
    async function fetchData() {
      try {
        // Chiamata 1: utenti
        const usersRes = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!usersRes.ok) throw new Error(`HTTP ${usersRes.status}`);
        const users = await usersRes.json();

        // Chiamata 2 DIPENDENTE dalla prima: post del primo utente.
        // Con await le due chiamate sono sequenziali e leggibili.
        const postsRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${users[0].id}&_limit=3`
        );
        const posts = await postsRes.json();

        setState({ loading: false, error: null, data: { users, posts } });
      } catch (err) {
        setState({ loading: false, error: err.message, data: null });
      }
    }
    fetchData();
  }, []);

  if (state.loading) return <p style={{ padding: 20 }}>Loading...</p>;
  if (state.error) return <p style={{ color: 'red', padding: 20 }}>Error: {state.error}</p>;

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <h2>Users & Posts (async/await)</h2>
      <h3>First user: {state.data.users[0].name}</h3>
      <ul>
        {state.data.posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Chiamate indipendenti? Esegui in parallelo: const [a, b] = await
 *   Promise.all([fetchA(), fetchB()]) — molto più veloce che in sequenza.
 * - finally { } è utile per spegnere il loading indipendentemente dal risultato.
 */
