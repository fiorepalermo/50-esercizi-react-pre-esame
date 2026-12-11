/**
 * Esercizio 37: Prop Drilling
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Antipattern in cui una prop attraversa N componenti intermedi che non
 * la usano, solo per arrivare a un componente profondo.
 *
 * A cosa serve (il problema): Codice verboso, componenti intermedi accoppiati a
 * dati estranei, refactoring fragile. Soluzione: Context API per dati "globali".
 *
 * Quando usarlo / Best practice: 1-2 livelli con props va bene; da 3+ livelli
 * "passacarte" valuta Context. Non abusare: lo stato locale resta locale.
 */

import React, { useState } from 'react';

// Livello 3 (più profondo): il componente che USA davvero user
function UserCard({ user }) {
  return (
    <div style={{ padding: 12, background: '#d4edda', borderRadius: 6 }}>
      <strong>{user.name}</strong> — {user.email}
    </div>
  );
}

// Livello 2: NON usa user, lo passa solo giù (prop drilling!)
function Sidebar({ user }) {
  return (
    <div style={{ padding: 12, border: '1px dashed #999' }}>
      <p>Sidebar (non usa user, lo passa solo)</p>
      <UserCard user={user} />
    </div>
  );
}

// Livello 1: idem, passacarte
function Layout({ user }) {
  return (
    <div style={{ padding: 12, border: '1px dashed #999' }}>
      <p>Layout (non usa user, lo passa solo)</p>
      <Sidebar user={user} />
    </div>
  );
}

function App() {
  const [user] = useState({ name: 'John', email: 'john@example.com' });

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h1>Prop Drilling</h1>
      <Layout user={user} />

      <div style={{ marginTop: 20, padding: 15, background: '#f8f9fa' }}>
        <h4>Refactoring con Context (soluzione):</h4>
        <pre style={{ background: '#333', color: '#fff', padding: 10, overflowX: 'auto' }}>
{`const UserContext = createContext(null);

function App() {
  const [user] = useState({ name: 'John' });
  return (
    <UserContext.Provider value={user}>
      <Layout />   {/* niente props! */}
    </UserContext.Provider>
  );
}

function UserCard() {
  const user = useContext(UserContext); // accesso diretto
  return <p>{user.name}</p>;
}`}
        </pre>
        <p style={{ fontSize: 13 }}>
          Layout e Sidebar non vedono più user: non sono più accoppiati a un dato
          che non li riguarda. I componenti profondi si iscrivono direttamente al
          Context.
        </p>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Riconoscimento: props che attraversano componenti che le nominano solo
 *   nella firma. Se rimuovere un livello rompe altri componenti: prop drilling.
 * - Alternative: Context, state managers (Redux/Zustand), composizione
 *   (passare componenti come children invece di dati).
 */
