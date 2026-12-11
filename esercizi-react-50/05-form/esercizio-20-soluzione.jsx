/**
 * Esercizio 20: Form Input (text, textarea, select)
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Gestione di un form multi-campo con un unico stato oggetto e
 * l'attributo name per aggiornare il campo corretto.
 *
 * A cosa serve: Un solo handler generico invece di N handler. Lo spread
 * {...prev} mantiene l'immutabilità aggiornando solo il campo toccato.
 *
 * Quando usarlo / Best practice: Campi correlati = un oggetto. name dell'input
 * = chiave dello stato. textarea usa value, select usa value sul <select>.
 */

import React, { useState } from 'react';

function App() {
  // Un solo stato oggetto per tutto il form
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    role: 'user',
  });
  const [submitted, setSubmitted] = useState(null);

  // Handler generico: [e.target.name] è una computed property che
  // seleziona dinamicamente il campo da aggiornare
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(formData);
  };

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Bio:</label>
          {/* textarea in React usa value, non children */}
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={3}
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Role:</label>
          {/* select controllato: value sul <select>, non selected sugli option */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={{ width: '100%', padding: 8 }}
          >
            <option value="user">User</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <pre style={{ background: '#333', color: '#fff', padding: 15, marginTop: 20 }}>
          {JSON.stringify(submitted, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Lo spread {...prev} è indispensabile: senza, perderesti gli altri campi.
 * - Destructuring const { name, value } = e.target rende il codice più pulito.
 */
