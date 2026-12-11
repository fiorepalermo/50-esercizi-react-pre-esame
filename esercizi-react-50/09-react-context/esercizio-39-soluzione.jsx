/**
 * Esercizio 39: Provider e Consumer
 *
 * Spiegazione dell'argomento:
 *
 * Cos'è: Il Provider inietta il valore nel Context per i discendenti; il
 * Consumer lo legge. useContext è il modo moderno di consumare.
 *
 * A cosa serve: Con Provider annidati, ogni consumer legge il Provider PIÙ
 * VICINO: permette override locali (es. sezione con tema diverso).
 *
 * Quando usarlo / Best practice: useContext nei componenti funzionali; Consumer
 * solo in class components. Ogni consumer re-renderizza al cambio del value:
 * separa i Context per dati che cambiano a frequenze diverse.
 */

import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext(null);

// Consumo MODERNO: useContext
function WithHook() {
  const user = useContext(UserContext);
  return (
    <div style={{ padding: 10, background: '#d4edda', marginBottom: 8 }}>
      useContext → <strong>{user ? user.name : 'nessuno'}</strong>
    </div>
  );
}

// Consumo CLASSICO: componente Consumer con render prop
function WithConsumer() {
  return (
    <div style={{ padding: 10, background: '#cce5ff' }}>
      <UserContext.Consumer>
        {/* render prop: la funzione riceve il valore del Context */}
        {(user) => (
          <>
            Consumer → <strong>{user ? user.name : 'nessuno'}</strong>
          </>
        )}
      </UserContext.Consumer>
    </div>
  );
}

function App() {
  const [admin] = useState({ name: 'Admin (esterno)' });
  const [guest] = useState({ name: 'Guest (interno)' });

  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h1>Provider & Consumer</h1>

      {/* Provider ESTERNO: value = admin */}
      <UserContext.Provider value={admin}>
        <div style={{ padding: 12, border: '2px solid #28a745', marginBottom: 12 }}>
          <p style={{ fontSize: 13 }}>Provider esterno: {admin.name}</p>
          <WithHook />
          <WithConsumer />

          {/* Provider INTERNO annidato: SOVRASCRIVE per i suoi discendenti */}
          <UserContext.Provider value={guest}>
            <div style={{ padding: 12, border: '2px solid #007bff', marginTop: 8 }}>
              <p style={{ fontSize: 13 }}>Provider interno: {guest.name}</p>
              <WithHook />
              <WithConsumer />
            </div>
          </UserContext.Provider>
          {/* Qui di nuovo vale il Provider esterno (admin) */}
        </div>
      </UserContext.Provider>

      <div style={{ padding: 15, background: '#f8f9fa' }}>
        <h4>Regola di shadowing:</h4>
        <p style={{ fontSize: 14 }}>
          Con Provider annidati, un consumer legge SEMPRE il Provider più vicino
          sopra di lui. Fuori da entrambi: il defaultValue del createContext.
        </p>
        <h4>Re-render:</h4>
        <p style={{ fontSize: 14 }}>
          Quando il value di un Provider cambia, TUTTI i suoi consumer
          re-renderizzano (anche con React.memo, che non blocca il Context).
          Solution: Context separati (es. UserContext per dati, UserActionsContext
          per funzioni) o splitting del value con useMemo.
        </p>
      </div>
    </div>
  );
}

export default App;

/**
 * NOTE:
 * - Il value del Provider è di solito un oggetto { stato, azioni }: memoizzalo.
 * - useContext e Consumer leggono lo stesso valore: scegli useContext per
 *   leggibilità, Consumer solo in class components.
 */
