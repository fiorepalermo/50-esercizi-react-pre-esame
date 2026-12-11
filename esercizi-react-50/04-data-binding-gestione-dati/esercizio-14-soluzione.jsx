/**
 * Esercizio 14: Data Binding Unidirezionale
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è Data Binding Unidirezionale:
 * Data Binding Unidirezionale è il principio fondamentale in React che descrive come
 * i dati fluiscono attraverso i componenti: sempre da padre a figlio tramite props.
 * Questo meccansimo risolve il problema della gestione manuale del flusso dati e
 * garantisce che l'applicazione sia prevedibile e facile da debuggare.
 * 
 * A cosa serve e perché si usa:
 * Il data binding unidirezionale serve a mantenere il controllo sui dati, rendere
 * l'applicazione prevedibile, evitare side effects, semplificare il debugging e
 * migliorare la manutenibilità. Rispetto al two-way data binding (Angular), offre
 * maggiore controllo e prevedibilità.
 * 
 * Quando usarlo / Best practice:
 * - Usa SEMPE il data binding unidirezionale in React
 * - Passa sempre dati tramite props
 * - Non usare variabili globali
 * - Mantieni il flusso dati unidirezionale
 * - Non modificare mai direttamente le props
 * - Usa callback functions per permettere ai figli di richiedere cambiamenti
 */

import React, { useState } from 'react';

/**
 * Componente CounterDisplay - Mostra il valore del contatore
 * 
 * Questo componente riceve il valore del contatore come prop e lo visualizza.
 * Non modifica mai il valore ricevuto (data binding unidirezionale).
 */
function CounterDisplay({ count }) {
  return (
    <div 
      style={{
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        textAlign: 'center'
      }}
    >
      <h2>Current Count</h2>
      <p 
        style={{
          fontSize: '36px',
          fontWeight: 'bold',
          color: '#007bff',
          margin: '10px 0'
        }}
      >
        {count}
      </p>
    </div>
  );
}

/**
 * Componente CounterControls - Pulsanti per controllare il contatore
 * 
 * Questo componente riceve funzioni callback come props e le chiama
 * quando l'utente interagisce con i pulsanti.
 * Non ha accesso diretto al contatore, può solo chiedere cambiamenti.
 */
function CounterControls({ onIncrement, onDecrement, onReset }) {
  return (
    <div 
      style={{
        padding: '20px',
        backgroundColor: '#e9ecef',
        borderRadius: '8px',
        textAlign: 'center'
      }}
    >
      <h3>Controls</h3>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <button 
          onClick={onDecrement}
          style={{
            padding: '10px 20px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          -1
        </button>
        
        <button 
          onClick={onReset}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
        
        <button 
          onClick={onIncrement}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          +1
        </button>
      </div>
    </div>
  );
}

/**
 * Componente ParentCounter - Componente padre che gestisce lo stato
 * 
 * Questo componente:
 * 1. Mantiene lo stato del contatore (single source of truth)
 * 2. Passa il valore del contatore al figlio CounterDisplay
 * 3. Passa le funzioni di aggiornamento al figlio CounterControls
 * 
 * Questo è l'esempio perfetto di DATA BINDING UNIDIREZIONALE:
 * - Lo stato è gestito dal padre
 * - I dati fluiscono dal padre ai figli (via props)
 * - I figli non possono modificare direttamente i dati
 * - I figli possono solo richiedere cambiamenti tramite callback
 */
function ParentCounter() {
  // Single source of truth: lo stato è gestito qui
  const [count, setCount] = useState(0);

  // Funzioni per modificare lo stato
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div 
      style={{
        maxWidth: '600px',
        margin: '0 auto',
        padding: '30px',
        border: '1px solid #ddd',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}
    >
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>
        Data Binding Unidirezionale
      </h1>
      
      {/* Passa il valore come prop a CounterDisplay */}
      <CounterDisplay count={count} />
      
      <div style={{ height: '20px' }} />
      
      {/* Passa le funzioni come props a CounterControls */}
      <CounterControls 
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
      
      {/* Spiegazione del flusso dati */}
      <div 
        style={{
          marginTop: '40px',
          padding: '20px',
          backgroundColor: '#e2e3e5',
          borderRadius: '8px',
          color: '#333'
        }}
      >
        <h3>Flusso Dati Unidirezionale:</h3>
        <ol>
          <li>
            <strong>ParentCounter</strong> (Padre) gestisce lo stato <code>count</code>
          </li>
          <li>
            <strong>ParentCounter</strong> passa <code>count</code> a 
            <strong>CounterDisplay</strong> (Figlio) tramite props
          </li>
          <li>
            <strong>ParentCounter</strong> passa funzioni (<code>onIncrement</code>, 
            <code>onDecrement</code>, <code>onReset</code>) a 
            <strong>CounterControls</strong> (Figlio) tramite props
          </li>
          <li>
            <strong>CounterDisplay</strong> visualizza <code>count</code> ma NON lo modifica
          </li>
          <li>
            <strong>CounterControls</strong> chiama le funzioni per richiedere cambiamenti, 
            ma NON ha accesso diretto a <code>count</code>
          </li>
          <li>
            <strong>ParentCounter</strong> riceve la richiesta e aggiorna lo stato
          </li>
          <li>
            React re-renderizza tutti i componenti con il nuovo valore di <code>count</code>
          </li>
        </ol>
        <p>
          <strong>Importante:</strong> I dati fluiscono SOLO in una direzione:
          <strong>Padre → Figlio</strong> (via props)
        </p>
        <p>
          Le modifiche vengono richieste SOLO tramite <strong>callback functions</strong>:
          <strong>Figlio → Padre</strong> (via function props)
        </p>
        <p>
          Questo pattern garantisce:
          <strong>Prevedibilità, Manutenibilità, e Facilità di Debugging</strong>
        </p>
      </div>
    </div>
  );
}

// Esportazione dei componenti per testing
export { CounterDisplay, CounterControls, ParentCounter };
export default ParentCounter;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Perché React usa flusso dati unidirezionale:
 *    - Prevedibilità: Sai esattamente da dove vengono i dati
 *    - Debugging: Facile tracciare il flusso dei dati
 *    - Manutenibilità: Ogni componente ha una singola responsabilità
 *    - Performance: React può ottimizzare il re-render
 *    - Sicurezza: Evita mutazioni inaspettate
 * 
 * 2. Vantaggi del data binding unidirezionale:
 *    - Codice più facile da capire e mantenere
 *    - Flusso dati chiaro e tracciabile
 *    - Minore probabilità di bug dovuti a mutazioni inaspettate
 *    - Più facile testare i componenti in isolamento
 *    - Maggiore controllo sui dati
 * 
 * 3. Comunicazione bidirezionale in React:
 *    Per comunicare in entrambe le direzioni (padre ↔ figlio):
 *    
 *    a) Callback Functions (Pattern più comune):
 *       Padre → Figlio: dati via props
 *       Figlio → Padre: callback functions via props
 *    
 *    b) Lifting State Up:
 *       Sposta lo stato al comune antenato
 *       Entrambi i componenti ricevono dati e callback dal genitore comune
 *    
 *    c) Context API:
 *       Per dati che devono essere accessibili da molti componenti
 *    
 *    d) State Management (Redux, Zustand):
 *       Per stato globale in applicazioni complesse
 * 
 * 4. Perché props sono sola lettura:
 *    Le props sono sola lettura per mantenere il flusso dati unidirezionale.
 *    Se un componente figlio potesse modificare le props:
 *    - Il flusso dati diventa bidirezionale e imprevedibile
 *    - Difficile tracciare chi modifica cosa
 *    - Difficile debuggare
 *    - Possibili race conditions
 *    
 *    Se un figlio ha bisogno di modificare dati:
 *    - Il padre passa una callback function come prop
 *    - Il figlio chiama la callback per richiedere il cambiamento
 *    - Il padre decide se e come aggiornare lo stato
 * 
 * 5. Gestione dati modificabili da più componenti:
 *    
 *    a) Lifting State Up:
 *       Sposta lo stato al livello più alto comune
 *       Passa dati e callback a tutti i componenti che ne hanno bisogno
 *    
 *    b) Context API:
 *       Crea un Context per lo stato condiviso
 *       Usa Provider al livello appropriato
 *       Usa useContext o Consumer per accedere allo stato
 *    
 *    c) State Management:
 *       Usa Redux, Zustand, Jotai per stato globale
 *       Centralizza lo stato in un unico punto
 *       Fornisci funzioni per aggiornare lo stato
 *    
 *    d) Custom Hooks:
 *       Crea hook personalizzati che incapsulano la logica dello stato
 *       Usa gli hook in più componenti
 */
