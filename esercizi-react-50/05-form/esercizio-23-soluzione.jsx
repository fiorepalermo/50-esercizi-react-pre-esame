/**
 * Esercizio 23: Form Validation
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Verifica lato client dei dati del form (required, formato, lunghezza)
 * prima dell'invio, basata sullo stato controllato.
 *
 * A cosa serve: Feedback immediato, meno richieste inutili al server, UX migliore.
 * Non sostituisce la validazione server: il client non è affidabile.
 *
 * Quando usarlo / Best practice: Funzione validate(formData) => errors; errori
 * mostrati sotto i campi; submit disabilitato con errori. Per form complessi usa
 * librerie come react-hook-form, zod o yup.
 */

import React, { useState } from 'react';

// Funzione pura di validazione: dati in ingresso, oggetto errori in uscita
function validate(formData) {
  const errors = {};
  if (!formData.name.trim()) errors.name = 'Name is required';
  else if (formData.name.trim().length < 2) errors.name = 'Min 2 characters';
  if (!formData.email) errors.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Invalid email';
  if (!formData.password) errors.password = 'Password is required';
  else if (formData.password.length < 8) errors.password = 'Min 8 characters';
  return errors;
}

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  // Gli errori sono DERIVATI dai dati: ricalcolati a ogni render.
  // Validazione in tempo reale senza useEffect né stato extra.
  const errors = validate(formData);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) alert('Form inviato con successo!');
  };

  const inputStyle = { width: '100%', padding: 8 };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>Registration with Validation</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: 12 }}>
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />
          {/* Errore mostrato solo se esiste per questo campo */}
          {errors.name && <p style={{ color: 'red', margin: '4px 0' }}>{errors.name}</p>}
        </div>

        <div style={{ marginBottom: 12 }}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.email && <p style={{ color: 'red', margin: '4px 0' }}>{errors.email}</p>}
        </div>

        <div style={{ marginBottom: 12 }}>
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.password && <p style={{ color: 'red', margin: '4px 0' }}>{errors.password}</p>}
        </div>

        <button type="submit" disabled={!isValid}>
          Register
        </button>
      </form>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Pattern "derive errors from state": niente useState per gli errori, meno
 *   rischio di desincronizzazione tra dati ed errori.
 * - Se vuoi validare solo al blur/submit, salva un flag "touched" per campo.
 * - noValidate sul form disabilita la validazione nativa HTML in favore della nostra.
 */
