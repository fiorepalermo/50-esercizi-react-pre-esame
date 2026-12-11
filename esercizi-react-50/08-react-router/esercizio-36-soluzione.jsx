/**
 * Esercizio 36: useNavigate
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Hook per navigare dal codice (non da link): navigate('/path'),
 * navigate(-1) per il back, opzione { replace: true }.
 *
 * A cosa serve: Redirect dopo login/submit/delete, o in risposta a condizioni.
 * replace: true sostituisce la voce di history: il back non riporta al login.
 *
 * Quando usarlo / Best practice: Navigazione imperativa in handler ed effetti.
 * Per redirect dichiarativi durante il render usa <Navigate to="..." replace />.
 */

import React, { useState } from 'react';

// Demo: simuliamo la navigazione con uno stato "route" al posto del router.
// La logica è IDENTICA a quella che useresti con react-router-dom.

function App() {
  const [route, setRoute] = useState('login'); // "login" | "dashboard"
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [history, setHistory] = useState([]); // per mostrare la history simulata

  // --- Equivalente reale con react-router-dom ---
  //
  // import { useNavigate, Navigate } from 'react-router-dom';
  //
  // function LoginPage() {
  //   const navigate = useNavigate();
  //   const handleLogin = () => {
  //     // ... login logic ...
  //     navigate('/dashboard', { replace: true });
  //     // replace: true -> il login sparisce dalla history:
  //     // il tasto "back" non riporta al form di login
  //   };
  // }
  //
  // function Dashboard({ isLoggedIn }) {
  //   const navigate = useNavigate();
  //   if (!isLoggedIn) {
  //     // Redirect dichiarativo durante il render
  //     return <Navigate to="/login" replace />;
  //   }
  //   return <button onClick={() => navigate(-1)}>Back</button>;
  // }

  // Simula navigate(path, { replace })
  const navigate = (path, opts = {}) => {
    setHistory((h) =>
      opts.replace ? [...h.slice(0, -1), path] : [...h, path]
    );
    setRoute(path);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    // replace: true: il login non resta nella history
    navigate('dashboard', { replace: true });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('login', { replace: true });
  };

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h1>useNavigate Demo</h1>

      <div style={{ padding: 15, border: '1px solid #ddd', borderRadius: 8 }}>
        <p>
          Current route: <strong>{route}</strong> | Logged in:{' '}
          <strong>{String(isLoggedIn)}</strong>
        </p>
        <p style={{ fontSize: 13, color: '#666' }}>
          History (simulated): {history.length ? history.join(' → ') : '(empty)'}
        </p>

        {route === 'login' ? (
          <div>
            <h3>Login Page</h3>
            <button onClick={handleLogin}>Log in</button>
          </div>
        ) : (
          <div>
            <h3>Dashboard</h3>
            {!isLoggedIn && (
              <p style={{ color: 'red' }}>
                (In un'app reale: &lt;Navigate to="/login" replace /&gt;)
              </p>
            )}
            <button onClick={handleLogout}>Log out</button>
            {/* navigate(-1): torna alla voce precedente della history */}
            <button onClick={() => navigate(-1)} style={{ marginLeft: 8 }}>
              navigate(-1) — Back
            </button>
          </div>
        )}
      </div>

      <div style={{ marginTop: 20, padding: 15, background: '#f8f9fa' }}>
        <h4>API di useNavigate:</h4>
        <ul>
          <li><code>navigate('/path')</code> — push nella history</li>
          <li><code>navigate('/path', {'{ replace: true }'})</code> — sostituisce la voce corrente</li>
          <li><code>navigate(-1)</code> — back; <code>navigate(1)</code> — forward</li>
          <li><code>navigate('/x', {'{ state: { from: '/' } }'})</code> — passa dati</li>
          <li><code>&lt;Navigate to="/x" replace /&gt;</code> — redirect dichiarativo al render</li>
        </ul>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - navigate in un event handler = useNavigate; redirect condizionale durante
 *   il render = componente <Navigate>.
 * - replace: true dopo il login previene il "back al form di login" dell'utente.
 */
