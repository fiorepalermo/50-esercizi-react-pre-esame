/**
 * Esercizio 06: Destrutturazione Props
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è la Destrutturazione Props:
 * La destrutturazione è una feature di JavaScript (ES6) che permette di estrarre
 * valori da un oggetto e assegnarli a variabili con lo stesso nome. In React,
 * viene usata per estrarre le props in variabili separate.
 * 
 * A cosa serve e perché si usa:
 * La destrutturazione props rende il codice più leggibile e riduce la verbosità.
 * Invece di accedere a props con props.name, props.age, puoi usare direttamente
 * name, age. Questo rende il codice più conciso e facile da mantenere.
 * 
 * Quando usarlo / Best practice:
 * - Usa sempre la destrutturazione per le props dei componenti
 * - Destruttura all'inizio della funzione
 * - Usa valori predefiniti per props opzionali
 * - Destruttura solo le props che usi effettivamente
 * - Per molti props, raggruppali in oggetti
 */

import React from 'react';

/**
 * Dati di esempio per l'utente
 * Questo oggetto ha una struttura annidata con address e preferences
 */
const sampleUser = {
  id: 1,
  name: "Alice Johnson",
  age: 28,
  email: "alice.johnson@example.com",
  address: {
    street: "456 Tech Avenue",
    city: "San Francisco",
    country: "USA"
  },
  preferences: {
    theme: "dark",
    notifications: true,
    newsletter: false
  }
};

/**
 * Componente ProfileCard - Visualizza le informazioni di un profilo utente
 * 
 * @param {Object} props - Props del componente
 * @param {Object} props.user - Oggetto utente con struttura annidata
 * 
 * Questo componente dimostra l'uso avanzato della destrutturazione:
 * - Destrutturazione diretti del parametro
 * - Destrutturazione annidata per address e preferences
 * - Valori predefiniti per props opzionali
 */
function ProfileCard({ 
  user: {
    // Destrutturazione diretta da user
    name,
    email,
    // age con valore predefinito 18
    age = 18,
    // Destrutturazione annidata per address
    address: {
      street = 'Unknown',
      city = 'Unknown',
      country = 'Unknown'
    } = {},
    // Destrutturazione annidata per preferences con valori predefiniti
    preferences: {
      theme = 'light',
      notifications = false,
      newsletter = false
    } = {}
  }
}) {
  
  return (
    <div 
      className="profile-card"
      style={{
        border: '1px solid #ddd',
        borderRadius: '12px',
        padding: '24px',
        maxWidth: '500px',
        margin: '20px auto',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        backgroundColor: theme === 'dark' ? '#333' : '#fff',
        color: theme === 'dark' ? '#fff' : '#333'
      }}
    >
      <h2 style={{ marginTop: 0, borderBottom: '1px solid #eee', paddingBottom: '12px' }}>
        Profile Information
      </h2>
      
      {/* Sezione informazioni di base */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Basic Info</h3>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Age:</strong> {age}</p>
        <p><strong>Email:</strong> {email}</p>
      </div>
      
      {/* Sezione indirizzo */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Address</h3>
        <p><strong>Street:</strong> {street}</p>
        <p><strong>City:</strong> {city}</p>
        <p><strong>Country:</strong> {country}</p>
      </div>
      
      {/* Sezione preferenze */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Preferences</h3>
        <p><strong>Theme:</strong> {theme}</p>
        <p><strong>Notifications:</strong> {notifications ? 'Enabled' : 'Disabled'}</p>
        <p><strong>Newsletter:</strong> {newsletter ? 'Subscribed' : 'Not subscribed'}</p>
      </div>
      
      {/* Badge tema */}
      <div 
        style={{
          display: 'inline-block',
          padding: '6px 12px',
          borderRadius: '20px',
          backgroundColor: theme === 'dark' ? '#555' : '#e9ecef',
          color: theme === 'dark' ? '#fff' : '#333',
          fontSize: '12px'
        }}
      >
        {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
      </div>
    </div>
  );
}

/**
 * Componente App - Componente principale
 */
function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#007bff' }}>
        Profile Card with Destructuring
      </h1>
      
      {/* Passiamo l'oggetto user come prop al ProfileCard */}
      <ProfileCard user={sampleUser} />
      
      <div 
        style={{
          marginTop: '40px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}
      >
        <h3>Spiegazione della Destrutturazione Props:</h3>
        
        <h4>1. Destrutturazione Base:</h4>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Senza destrutturazione
function UserCard(props) {
  return <p>{props.name}</p>;
}

// Con destrutturazione
function UserCard({ name }) {
  return <p>{name}</p>;
}`}
        </pre>
        
        <h4>2. Destrutturazione Annidata:</h4>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Oggetto user con struttura annidata
const user = {
  name: 'Alice',
  address: { street: '123 Main', city: 'NYC' }
};

// Destrutturazione annidata
function Profile({ user: { name, address: { street, city } } }) {
  return (
    <div>
      <p>{name}, {street}, {city}</p>
    </div>
  );
}`}
        </pre>
        
        <h4>3. Valori Predefiniti:</h4>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Con valori predefiniti
function Profile({ 
  name,
  age = 18,                    // default 18
  address: { city = 'Unknown' } = {}
}) {
  return <p>{name}, {age}, {city}</p>;
}`}
        </pre>
        
        <h4>4. Vantaggi:</h4>
        <ul>
          <li><strong>Leggibilità:</strong> Codice più pulito e immediato</li>
          <li><strong>Manutenibilità:</strong> Facile vedere quali props il componente usa</li>
          <li><strong>Sicurezza:</strong> Valori predefiniti prevengono errori</li>
          <li><strong>Concisione:</strong> Meno codice boilerplate</li>
        </ul>
      </div>
    </div>
  );
}

// Esportazione del componente
export default App;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Vantaggi dei valori predefiniti nella destrutturazione:
 *    - Evita errori quando una prop non viene passata
 *    - Rende le props opzionali esplicite
 *    - Centralizza la logica dei default in un unico punto
 *    - Migliora la leggibilità del codice
 * 
 * 2. Gestione props undefined:
 *    Se una prop potrebbe essere undefined, hai diverse opzioni:
 *    
 *    a) Valore predefinito nella destrutturazione:
 *       function Component({ prop = 'default' }) { ... }
 *    
 *    b) Conditional rendering:
 *       {prop && <div>{prop}</div>}
 *    
 *    c) Optional chaining (per props annidate):
 *       const value = prop?.nested?.value;
 *    
 *    d) Nullish coalescing:
 *       const value = prop ?? 'default';
 * 
 * 3. Quando NON usare la destrutturazione:
 *    - Se usi solo una o due props e il componente è molto semplice
 *    - Se il componente è generato dinamicamente e non conosci le props
 *    - Se stai passando tutte le props a un altro componente (usa spread operator)
 *    - Se hai bisogno dell'intero oggetto props per qualche operazione
 * 
 * 4. Destrutturazione annidata con valori predefiniti:
 *    La sintassi può diventare complessa con nesting profondo:
 *    
 *    function Component({ 
      user: {
        profile: {
          name = 'Anonymous'
        } = {}      // default per profile
      } = {}        // default per user
    }) { ... }
 *    
 *    In questi casi, valuta se è meglio:
 *    - Aggiungere validazione manuale
 *    - Usare uno schema di validazione (es. yup, zod)
 *    - Ristrutturare i dati per renderli più piatti
 */
