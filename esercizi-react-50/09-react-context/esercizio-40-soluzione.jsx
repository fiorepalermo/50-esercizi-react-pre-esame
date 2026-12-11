/**
 * Esercizio 40: useContext Hook + Custom Hook
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: useContext(Ctx) legge il valore del Context nel componente funzionale;
 * il componente si iscrive e re-renderizza al cambio del value.
 *
 * A cosa serve: Accesso diretto allo stato condiviso senza prop drilling.
 * Il custom hook (useAuth) incapsula l'accesso: validazione, naming pulito,
 * implementazione nascosta ai componenti.
 *
 * Quando usarlo / Best practice: Esporta sempre useXxx(), mai il Context grezzo.
 * Lancia errore nel hook se il Provider manca: fail-fast invece di null silenzioso.
 */

import React, { createContext, useState, useContext } from 'react';

// --- 1. Context con default null: se è null, il Provider manca ---
const AuthContext = createContext(null);

// --- 2. Provider: possiede lo stato e le azioni ---
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Azioni esposte insieme allo stato: interfaccia completa
  const login = (name) => setUser({ name, role: 'user' });
  const logout = () => setUser(null);

  // useMemo sul value: senza, un nuovo oggetto a ogni render del Provider
  // farebbe re-renderizzare tutti i consumer inutilmente
  const value = React.useMemo(() => ({ user, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// --- 3. Custom hook: l'UNICO modo in cui i componenti accedono al Context ---
function useAuth() {
  const context = useContext(AuthContext);
  // Fail-fast: se il Provider manca, il default è null -> errore esplicito
  // subito in sviluppo, invece di un crash oscuro "cannot read name of null".
  if (!context) {
    throw new Error('useAuth deve essere usato dentro <AuthProvider>');
  }
  return context;
}

// --- 4. Componenti consumer: usano SOLO il custom hook ---

function LoginScreen() {
  const { login } = useAuth();
  return <button onClick={() => login('Alice')}>Log in as Alice</button>;
}

function UserProfile() {
  const { user, logout } = useAuth();
  return (
    <div style={{ padding: 12, background: '#d4edda', borderRadius: 6 }}>
      <p>
        Logged in as <strong>{user.name}</strong>
      </p>
      <button onClick={logout}>Log out</button>
    </div>
  );
}

function Header() {
  const { user } = useAuth();
  return (
    <header style={{ marginBottom: 16, padding: 10, background: '#f8f9fa' }}>
      {user ? `Welcome, ${user.name}` : 'Welcome, guest'}
    </header>
  );
}

function App() {
  return (
    <AuthProvider>
      <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
        <h1>useContext + Custom Hook</h1>
        <Header />
        <AuthGate />
      </div>
    </AuthProvider>
  );
}

// Componente che sceglie la vista in base allo stato di autenticazione
function AuthGate() {
  const { user } = useAuth();
  return user ? <UserProfile /> : <LoginScreen />;
}

export default App;
export { AuthProvider, useAuth };

/**
 * NOTE:
 * - Struttura tipica in un file dedicato (AuthContext.jsx):
 *   createContext + Provider + useAuth, tutti esportati.
 * - Separazione stato/azioni: AuthStateContext (dati) e AuthActionsContext
 *   (funzioni stabili) evitano re-render dei componenti che usano solo azioni.
 */
