/**
 * Esercizio 27: API POST
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Metodo HTTP per inviare dati al server e creare risorse. Con fetch:
 * method, headers (Content-Type) e body serializzato con JSON.stringify.
 *
 * A cosa serve: Inviare dati utente (form, ordini). Il Content-Type: application/json
 * dice al server come interpretare il body.
 *
 * Quando usarlo / Best practice: POST crea, PUT/PATCH aggiorna, DELETE rimuove.
 * Disabilita il submit durante l'invio, gestisci sempre risposta ed errori.
 */

import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({ title: '', body: '' });
  const [submitting, setSubmitting] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setResponse(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // JSON.stringify: l'oggetto JS deve diventare una stringa JSON per il body
        body: JSON.stringify({ ...formData, userId: 1 }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json(); // il server risponde con la risorsa creata
      setResponse(json);
      setFormData({ title: '', body: '' }); // reset del form dopo il successo
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false); // sempre eseguito: successo o errore
    }
  };

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h2>Create Post (POST)</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
          required
        />
        <textarea
          name="body"
          placeholder="Body"
          value={formData.body}
          onChange={handleChange}
          rows={3}
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
          required
        />
        {/* submitting disabilita il pulsante: previene il doppio submit */}
        <button type="submit" disabled={submitting}>
          {submitting ? 'Sending...' : 'Create Post'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {response && (
        <div style={{ marginTop: 20 }}>
          <h3>Server response (created resource):</h3>
          <pre style={{ background: '#333', color: '#fff', padding: 15 }}>
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - POST = crea; PUT = sostituisce tutta la risorsa; PATCH = aggiorna parzialmente.
 * - JSON.stringify è obbligatorio: fetch non serializza automaticamente gli oggetti.
 * - JSONPlaceholder finge la creazione: la risposta non è realmente salvata.
 */
