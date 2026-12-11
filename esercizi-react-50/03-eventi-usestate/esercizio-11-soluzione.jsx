/**
 * Esercizio 11: useState con Oggetti
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è useState con Oggetti:
 * Quando si usa useState con oggetti, il valore dello stato è un oggetto JavaScript.
 * Questo permette di gestire stato complesso con più proprietà correlate.
 * 
 * A cosa serve e perché si usa:
 * useState con oggetti serve a raggruppare proprietà correlate in un'unica entità,
 * gestire stato complesso, mantenere la coerenza tra proprietà.
 * Rispetto a useState separati: meno variabili, transazioni atomiche, coerenza.
 * Rispetto a stato piatto: maggiore complessità negli aggiornamenti.
 * 
 * Quando usarlo / Best practice:
 * - Usa useState con oggetti per proprietà logicamente correlate
 * - Mantieni l'IMMUTABILITÀ: non modificare mai direttamente l'oggetto
 * - Usa spread operator {...prevState} per copiare proprietà esistenti
 * - Aggiorna solo le proprietà che cambiano
 * - Usa destrutturazione per estrarre proprietà
 * - Non esagerare: se proprietà non correlate, usa useState separati
 */

import React, { useState, useEffect } from 'react';

/**
 * Componente UserProfile - Gestisce le informazioni di un profilo utente
 * 
 * Questo componente dimostra l'uso di useState con oggetti per gestire
 * stato complesso con più proprietà correlate.
 */
function UserProfile() {
  // Unico useState per tutte le proprietà dell'utente
  const [user, setUser] = useState({
    name: 'John Doe',
    age: 30,
    email: 'john@example.com',
    isActive: true,
    role: 'user',
    lastUpdated: new Date().toISOString()
  });

  // Stato per il messaggio di conferma
  const [message, setMessage] = useState('');

  // uso useEffect per resettare il messaggio dopo 3 secondi
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Funzione helper per aggiornare lo stato con messaggio
  const updateUser = (updates, confirmationMessage) => {
    setUser(prev => ({
      ...prev,
      ...updates,
      lastUpdated: new Date().toISOString()
    }));
    setMessage(confirmationMessage);
  };

  // Handler per il nome
  const handleNameChange = (e) => {
    updateUser({ name: e.target.value }, 'Name updated');
  };

  // Handler per l'età
  const handleAgeChange = (e) => {
    const age = Number(e.target.value);
    if (!isNaN(age) || e.target.value === '') {
      updateUser({ age: age || 0 }, 'Age updated');
    }
  };

  // Handler per l'email
  const handleEmailChange = (e) => {
    updateUser({ email: e.target.value }, 'Email updated');
  };

  // Handler per isActive (toggle)
  const handleToggleActive = () => {
    updateUser({ isActive: !user.isActive }, 
      user.isActive ? 'User deactivated' : 'User activated' );
  };

  // Handler per il ruolo
  const handleRoleChange = (e) => {
    updateUser({ role: e.target.value }, 'Role updated');
  };

  // Formattazione data
  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleString('it-IT');
  };

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '0 auto', 
      padding: '30px',
      border: '1px solid #ddd',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>
        User Profile with Object State
      </h2>
      
      {/* Messaggio di conferma */}
      {message && (
        <div 
          style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: '10px 15px',
            borderRadius: '6px',
            marginBottom: '20px',
            textAlign: 'center',
            animation: 'fadeIn 0.3s ease-in-out'
          }}
        >
          ✅ {message}
        </div>
      )}
      
      {/* Form per il profilo utente */}
      <form style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px' }}>
        
        {/* Campo Nome */}
        <div style={{ marginBottom: '16px' }}>
          <label 
            htmlFor="name"
            style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}
          >
            Name:
          </label>
          <input 
            id="name"
            type="text"
            value={user.name}
            onChange={handleNameChange}
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>
        
        {/* Campo Età */}
        <div style={{ marginBottom: '16px' }}>
          <label 
            htmlFor="age"
            style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}
          >
            Age:
          </label>
          <input 
            id="age"
            type="number"
            value={user.age || ''}
            onChange={handleAgeChange}
            min="0"
            max="120"
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>
        
        {/* Campo Email */}
        <div style={{ marginBottom: '16px' }}>
          <label 
            htmlFor="email"
            style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}
          >
            Email:
          </label>
          <input 
            id="email"
            type="email"
            value={user.email}
            onChange={handleEmailChange}
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>
        
        {/* Campo isActive (Checkbox) */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <input 
              type="checkbox"
              checked={user.isActive}
              onChange={handleToggleActive}
              style={{ marginRight: '8px' }}
            />
            <span style={{ fontWeight: '500' }}>Active User</span>
          </label>
        </div>
        
        {/* Campo Role (Select) */}
        <div style={{ marginBottom: '20px' }}>
          <label 
            htmlFor="role"
            style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}
          >
            Role:
          </label>
          <select 
            id="role"
            value={user.role}
            onChange={handleRoleChange}
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          >
            <option value="user">User</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        
        {/* Sezione info aggiuntive */}
        <div 
          style={{
            marginTop: '20px',
            padding: '15px',
            backgroundColor: '#e9ecef',
            borderRadius: '6px'
          }}
        >
          <p style={{ margin: '0 0 8px 0' }}><strong>Last Updated:</strong> {formatDate(user.lastUpdated)}</p>
          <p style={{ margin: '0' }}><strong>Status:</strong> 
            <span style={{
              color: user.isActive ? '#28a745' : '#dc3545',
              fontWeight: 'bold'
            }}>
              {user.isActive ? 'Active' : 'Inactive'}
            </span>
          </p>
        </div>
        
      </form>
      
      {/* Riepilogo dati utente */}
      <div 
        style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#fff3cd',
          borderRadius: '8px'
        }}
      >
        <h3 style={{ marginTop: '0', color: '#856404' }}>Current User Data:</h3>
        <pre 
          style={{
            backgroundColor: '#343a40',
            color: '#fff',
            padding: '15px',
            borderRadius: '6px',
            overflowX: 'auto'
          }}
        >
{`{
  "name": "${user.name}",
  "age": ${user.age},
  "email": "${user.email}",
  "isActive": ${user.isActive},
  "role": "${user.role}",
  "lastUpdated": "${user.lastUpdated}"
}`}
        </pre>
      </div>
      
      {/* Spiegazione teorica */}
      <div 
        style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#e2e3e5',
          borderRadius: '8px',
          color: '#333'
        }}
      >
        <h3>Spiegazione useState con Oggetti:</h3>
        
        <h4>1. Immutabilità:</h4>
        <p>
          <strong>L'immutabilità è FONDAMENTALE</strong> quando si lavora con oggetti come stato.
          React usa l'uguaglianza referenziale per determinare se un componente deve re-renderizzarsi.
        </p>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// ❌ SBAGLIATO - Modifica diretta
user.name = 'Jane';        // Modifica l'oggetto esistente
setUser(user);             // Stesso oggetto, React NON rileva cambiamento!

// ✅ CORRETTO - Creazione nuova copia
setUser(prev => ({
  ...prev,                 // Copia tutte le proprietà
  name: 'Jane'            // Sovrascrive name
}));`}
        </pre>
        
        <h4>2. Pattern di Aggiornamento:</h4>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Singola proprietà
setUser(prev => ({ ...prev, name: 'Jane' }));

// Multipla proprietà
setUser(prev => ({
  ...prev,
  name: 'Jane',
  age: 35
}));

// Aggiornamento condizionale
setUser(prev => ({
  ...prev,
  isActive: !prev.isActive
}));

// Con logica complessa
setUser(prev => {
  const newAge = prev.age + 1;
  return {
    ...prev,
    age: newAge,
    lastUpdated: new Date().toISOString()
  };
});`}
        </pre>
        
        <h4>3. Vantaggi degli Oggetti come Stato:</h4>
        <ul>
          <li><strong>Organizzazione:</strong> Proprietà correlate insieme</li>
          <li><strong>Coerenza:</strong> Tutte le proprietà vengono aggiornate insieme</li>
          <li><strong>Transazioni atomiche:</strong> Tutti i cambiamentivengono applicati in un unico aggiornamento</li>
          <li><strong>Destrutturazione:</strong> Facile estrarre le proprietà per l'uso</li>
          <li><strong>Meno hook:</strong> Un solo useState invece di tanti</li>
        </ul>
        
        <h4>4. Svantaggi:</h4>
        <ul>
          <li><strong>Complessità:</strong> Aggiornamenti richiedono attenzione all'immutabilità</li>
          <li><strong>Performance:</strong> Aggiornare una proprietà causa re-render con tutte</li>
          <li><strong>Merging:</strong> Lo spread operator ...può essere verboso</li>
        </ul>
        
        <h4>5. Quando usare useState separati:</h4>
        <p>Usa useState separati quando:</p>
        <ul>
          <li>Le proprietà <strong>non sono correlate</strong> tra loro</li>
          <li>Le proprietà <strong>cambiano indipendentemente</strong></li>
          <li>Vuoi <strong>ottimizzare le performance</strong> (re-render solo per proprietà specifiche)</li>
          <li>Il codice diventa <strong>più leggibile</strong> con stati separati</li>
        </ul>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Esempio: meglio useState separati
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [isLoading, setIsLoading] = useState(false);

// vs

// Esempio: meglio un solo oggetto
const [user, setUser] = useState({
  name: '',
  email: '',
  age: 0
});`}
        </pre>
        
        <h4>6. Best Practices:</h4>
        <ul>
          <li><strong>Immutabilità:</strong> NON modificare mai direttamente l'oggetto stato</li>
          <li><strong>Spread operator:</strong> Usa {...prevState} per copiare proprietà</li>
          <li><strong>Aggiornamenti parziali:</strong> Aggiorna solo le proprietà che cambiano</li>
          <li><strong>Forma funzionale:</strong> Usa la forma funzionale per aggiornamenti basati sullo stato</li>
          <li><strong>Destrutturazione:</strong> Estrai le proprietà per renderizzare</li>
          <li><strong>Normalizzazione:</strong> Considera normalizzazione per applicazioni complesse</li>
        </ul>
      </div>
    </div>
  );
}

// Esportazione del componente
export default UserProfile;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Perché l'immutabilità è fondamentale:
 *    React usa l'uguaglianza referenziale (===) per determinare se un componente
 *    deve re-renderizzarsi. Se passi lo stesso oggetto, React pensa che nulla
 *    è cambiato e non aggiorna il componente.
 *    
 *    // Questo NON triggera re-render:
 *    const obj = { name: 'John' };
 *    setState(obj);
 *    setState(obj); // Stesso oggetto, nessun cambiamento rilevato
 *    
 *    // Questo SÌ triggera re-render:
 *    setState({ name: 'John' });
 *    setState({ name: 'Jane' }); // Oggetti diversi, cambiamento rilevato
 * 
 * 2. Problema con aggiornamento diretto:
 *    Se modifichi direttamente una proprietà e poi chiami setState con lo
 *    stesso oggetto, React non rileva il cambiamento:
 *    
 *    const obj = { name: 'John' };
 *    obj.name = 'Jane';      // Modifica l'oggetto
 *    setState(obj);          // Stesso oggetto, React non sa che è cambiato
 *    
 *    Devi SEMPERE creare un nuovo oggetto:
 *    setState({ ...obj, name: 'Jane' });
 * 
 * 3. Aggiornamenti complessi:
 *    Per aggiornamenti complessi, puoi usare una funzione che restituisce il nuovo stato:
 *    
 *    setUser(prev => {
 *      // Logica complessa qui
 *      const newName = transform(prev.name);
 *      const newAge = calculateAge(prev.age);
 *      
 *      return {
 *        ...prev,
 *        name: newName,
 *        age: newAge,
 *        lastUpdated: new Date().toISOString()
 *      };
 *    });
 * 
 * 4. Normalizzazione dello stato:
 *    Per applicazioni complesse, considera di normalizzare lo stato:
 *    
 *    // Non normalizzato (difficile da mantenere)
 *    const [users, setUsers] = useState([
 *      { id: 1, name: 'John', posts: [...] },
 *      { id: 2, name: 'Jane', posts: [...] }
 *    ]);
 *    
 *    // Normalizzato (più facile da mantenere)
 *    const [users, setUsers] = useState({
 *      byId: { 1: { name: 'John' }, 2: { name: 'Jane' } },
 *      allIds: [1, 2]
 *    });
 *    const [posts, setPosts] = useState({
 *      byId: { 1: [...], 2: [...] },
 *      byUser: { 1: [1], 2: [2] }
 *    });
 * 
 * 5. Librerie per stato complesso:
 *    Per stato molto complesso, considera librerie come:
 *    - Immer: Per aggiornamenti immutabili semplificati
 *    - Redux: Per stato globale
 *    - Zustand: Alternative moderna a Redux
 *    - Jotai: Atomico stato globale
 *    - Recoil: Stato globale di Facebook
 */
