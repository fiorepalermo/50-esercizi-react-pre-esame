/**
 * Esercizio 35: useParams
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Hook che restituisce i parametri dinamici dell'URL. Route con
 * /products/:id -> useParams() = { id: "3" }.
 *
 * A cosa serve: Una sola Route serve infinite pagine di dettaglio. Il valore è
 * SEMPRE una stringa: convertilo e validalo prima dell'uso.
 *
 * Quando usarlo / Best practice: Pagine di dettaglio. Valida il parametro,
 * gestisci "not found", combina con useEffect per il fetch dei dati.
 */

import React, { useState, useEffect } from 'react';

// Dati di esempio (in un'app reale: fetch per id)
const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 999, description: 'Powerful laptop' },
  { id: 2, name: 'Phone', price: 699, description: 'Latest smartphone' },
  { id: 3, name: 'Tablet', price: 449, description: 'Portable tablet' },
];

// --- Versione reale con react-router-dom (documentata) ---
//
// <Routes>
//   <Route path="/products/:id" element={<ProductDetail />} />
// </Routes>
//
// function ProductDetail() {
//   const { id } = useParams();          // id è una STRINGA
//   const product = PRODUCTS.find(p => p.id === Number(id));
//   if (!product) return <h2>Product not found</h2>;
//   return <h2>{product.name}</h2>;
// }

// Demo senza router installato: simuliamo useParams con un selettore
function ProductDetail({ urlId }) {
  // useParams restituisce stringhe: converto in numero per il confronto
  const id = Number(urlId);

  // Validazione del parametro: sempre necessaria con input esterni
  if (Number.isNaN(id)) {
    return <p style={{ color: 'red' }}>Invalid product id: "{urlId}"</p>;
  }

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return <p>Product with id {id} not found.</p>;
  }

  return (
    <div style={{ padding: 15, background: '#f8f9fa', borderRadius: 8 }}>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}

function App() {
  // Simula l'URL /products/:id cambiando il valore
  const [urlId, setUrlId] = useState('1');

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h1>useParams Demo</h1>

      <label>
        Simulated URL: <code>/products/{urlId}</code>
      </label>
      <select
        value={urlId}
        onChange={(e) => setUrlId(e.target.value)}
        style={{ display: 'block', margin: '8px 0 16px', padding: 8 }}
      >
        <option value="1">/products/1</option>
        <option value="2">/products/2</option>
        <option value="3">/products/3</option>
        <option value="99">/products/99 (not found)</option>
        <option value="abc">/products/abc (invalid)</option>
      </select>

      <ProductDetail urlId={urlId} />

      <div style={{ marginTop: 20, padding: 15, background: '#f8f9fa' }}>
        <h4>Parametri multipli:</h4>
        <pre style={{ background: '#333', color: '#fff', padding: 10 }}>
{`<Route path="/users/:userId/posts/:postId" element={<Post />} />

function Post() {
  const { userId, postId } = useParams(); // entrambi stringhe!
  // fetch(`/api/users/${userId}/posts/${postId}`)
}`}
        </pre>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - useParams restituisce stringhe perché l'URL è testo: Number(id) prima dei
 *   confronti numerici.
 * - Pattern completo: useParams -> useEffect(fetch su id) -> loading/error/data.
 * - Parametri opzionali: /products/:id? non esiste in v6; usa due Route.
 */
