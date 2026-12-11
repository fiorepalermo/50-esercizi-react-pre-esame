/**
 * Esercizio 03: JSX Approfondito
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è JSX:
 * JSX (JavaScript XML) è un'estensione sintattica per JavaScript che permette di scrivere
 * codice HTML-like all'interno del codice JavaScript. È la sintassi principale usata
 * in React per definire la struttura dell'interfaccia utente.
 * 
 * A cosa serve e perché si usa:
 * JSX rende il codice più leggibile mantenendo la logica e la presentazione vicine.
 * Permette di incorporare espressioni JavaScript direttamente nel markup.
 * Rispetto a HTML tradizionale:
 * - È espressione JavaScript (non stringa HTML)
 * - Permette interpolazione di variabili con {}
 * - Viene validato dal transpiler (prevenzione errori)
 * - Usa className invece di class (parola riservata in JS)
 * - Usa htmlFor invece di for (parola riservata in JS)
 * 
 * Quando usarlo / Best practice:
 * - Usa JSX per tutti i componenti React
 * - Usa className per le classi CSS
 * - Usa {} per espressioni JavaScript
 * - Usa camelCase per attributi come onClick, onChange
 * - Formatta correttamente il JSX con indentazione coerente
 */

import React from 'react';

/**
 * Componente UserCard - Visualizza le informazioni di un utente
 * 
 * @param {Object} props - Props del componente
 * @param {Object} props.user - Oggetto utente con name, age, email, isPremium, bio, joinDate
 * 
 * Questo componente dimostra l'uso avanzato di JSX:
 * - Espressioni JavaScript in JSX con {}
 * - Attributi dinamici
 * - Classi CSS condizionali
 * - Rendering condizionale
 * - Formattazione dati
 */
function UserCard({ user }) {
  // Calcolo se l'utente è maggiorenne
  const isAdult = user.age >= 18;
  
  // Formattazione data di iscrizione (da YYYY-MM-DD a formato leggibile)
  const formattedDate = new Date(user.joinDate).toLocaleDateString('it-IT', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div 
      className={`user-card ${user.isPremium ? 'premium' : 'standard'}`}
      data-testid="user-card"
    >
      {/* Titolo con nome utente */}
      <h2 className="user-name">{user.name}</h2>
      
      {/* Badge Premium - Rendering condizionale con && */}
      {user.isPremium && (
        <span className="badge premium-badge">Premium Member</span>
      )}
      
      {/* Informazioni utente */}
      <div className="user-info">
        {/* Età con calcolo maggiorenne */}
        <p>
          <strong>Age:</strong> {user.age} 
          <span className="age-status">
            ({isAdult ? 'Adult' : 'Minor'})
          </span>
        </p>
        
        {/* Email con link mailto */}
        <p>
          <strong>Email:</strong> 
          <a href={`mailto:${user.email}`} className="email-link">
            {user.email}
          </a>
        </p>
        
        {/* Data di iscrizione formattata */}
        <p>
          <strong>Joined:</strong> {formattedDate}
        </p>
        
        {/* Bio - Rendering condizionale con operatore ternario */}
        <div className="user-bio">
          <strong>Bio:</strong>
          {user.bio ? (
            <p>{user.bio}</p>
          ) : (
            <p className="no-bio">No bio provided</p>
          )}
        </div>
      </div>
      
      {/* Status utente - Usiamo camelCase per style */}
      <div 
        className="status-indicator"
        style={{
          backgroundColor: user.isPremium ? '#4CAF50' : '#2196F3',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '4px',
          marginTop: '16px'
        }}
      >
        {user.isPremium ? 'Premium User' : 'Standard User'}
      </div>
    </div>
  );
}

// Esportazione del componente
export default UserCard;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Perché className invece di class:
 *    In JavaScript, `class` è una parola riservata (usata per definire classi ES6).
 *    Per questo motivo, JSX usa `className` per specificare le classi CSS.
 *    Questo è coerente con il metodo className del DOM API di JavaScript.
 * 
 * 2. Differenza tra {expression} e "string":
 *    - {expression}: Valuta l'espressione JavaScript e inserisce il risultato
 *    - "string": È un letterale stringa, non viene valutato
 *    Esempio:
 *      <p>Hello {name}</p> -> se name = "John", diventa "Hello John"
 *      <p>Hello "John"</p> -> diventa "Hello John" (stringa statica)
 * 
 * 3. Rendering condizionale:
 *    - {condition && <Component />} : rende se condition è true
 *    - {condition ? <A /> : <B />} : operatore ternario
 *    - {condition && <A />}{!condition && <B />} : due condizioni separate
 *    - if/else fuori dal return: per logica complessa
 * 
 * 4. Attributi dinamici:
 *    - <div className={dynamicClass}> : classe dinamica
 *    - <input value={value} onChange={handleChange}> : value dinamico
 *    - <img src={imageUrl} alt={description}> : src e alt dinamici
 *    - <div style={{ color: textColor }}> : stile inline dinamico
 * 
 * 5. Stili inline in JSX:
 *    Gli stili inline in JSX devono essere un oggetto JavaScript con:
 *    - Nomi delle proprietà in camelCase (non kebab-case)
 *    - Valori come stringhe o numeri (non pixel, usare stringa "10px")
 *    Esempio: {{ backgroundColor: 'blue', marginTop: '10px' }}
 */
