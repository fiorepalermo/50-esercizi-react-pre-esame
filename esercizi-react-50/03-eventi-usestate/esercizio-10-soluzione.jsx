/**
 * Esercizio 10: useState Hook
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è useState:
 * useState è un Hook di React che permette di aggiungere stato locale a componenti
 * funzionali. È il modo moderno e preferito per gestire lo stato in React.
 * 
 * A cosa serve e perché si usa:
 * useState risolve il problema di non poter avere stato locale in componenti funzionali.
 * Prima degli Hook (React 16.8), solo i componenti class-based potevano avere stato.
 * Con useState, i componenti funzionali possono:
 * - Mantenere stato locale
 * - Rendere l'UI reattiva (aggiornamento automatico)
 * - Essere più semplici e leggibili rispetto ai componenti class-based
 * - Essere riutilizzabili tramite custom hook
 * 
 * Quando usarlo / Best practice:
 * - Usa useState ogni volta che hai bisogno di stato locale
 * - Inizializza con il valore iniziale come argomento
 * - Usa la forma funzionale per aggiornamenti basati sullo stato precedente
 * - Puoi usare oggetti o array come stato
 * - Usa più useState per stati logicamente separati
 * - Non modificare mai direttamente lo stato
 * - Usa nomi descrittivi per variabili di stato e funzioni di aggiornamento
 */

import React, { useState, useEffect } from 'react';

/**
 * Componente Counter - Implementa un contatore con diverse funzionalità
 * 
 * Questo componente dimostra l'uso base di useState:
 * - Inizializzazione dello stato
 * - Aggiornamento dello stato
 * - Forma funzionale per aggiornamenti basati sullo stato precedente
 * - Gestione di stato complesso (più stati separati)
 */
function Counter() {
  // Stato principale per il contatore
  const [count, setCount] = useState(0);
  
  // Stato per memorizzare il valore precedente
  const [previousCount, setPreviousCount] = useState(null);
  
  // Stato per l'input dell'utente
  const [inputValue, setInputValue] = useState('');

  // uso useEffect per aggiornare previousCount ogni volta che count cambia
  useEffect(() => {
    setPreviousCount(count);
  }, [count]); // Dipendenza: count

  /**
   * Incrementa il contatore di 1
   * Usa la forma funzionale per aggiornamenti basati sullo stato precedente
   */
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  /**
   * Decrementa il contatore di 1
   * Usa la forma funzionale
   */
  const decrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  /**
   * Azzera il contatore
   * Aggiornamento diretto (non dipende dallo stato precedente)
   */
  const reset = () => {
    setCount(0);
  };

  /**
   * Doppia il valore del contatore
   * Usa la forma funzionale
   */
  const double = () => {
    setCount(prevCount => prevCount * 2);
  };

  /**
   * Imposta il contatore a un valore specifico
   * Usa il valore dall'input
   */
  const setValue = () => {
    const num = Number(inputValue);
    if (!isNaN(num)) {
      setCount(num);
      setInputValue('');
    }
  };

  /**
   * Gestisce il cambio dell'input
   */
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  /**
   * Gestisce la pressione del tasto Enter nell'input
   */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setValue();
    }
  };

  // Determina il colore in base al valore del contatore
  const getCountColor = () => {
    if (count > 0) return '#28a745'; // Verde per positivi
    if (count < 0) return '#dc3545'; // Rosso per negativi
    return '#6c757d'; // Grigio per zero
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
        Counter with useState
      </h2>
      
      {/* Sezione: Valore del contatore */}
      <div 
        style={{
          textAlign: 'center',
          marginBottom: '30px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}
      >
        <h1 
          style={{
            fontSize: '72px',
            color: getCountColor(),
            margin: '0',
            fontWeight: 'bold'
          }}
        >
          {count}
        </h1>
        
        {previousCount !== null && (
          <p style={{ marginTop: '10px', color: '#666' }}>
            Previous value: <strong>{previousCount}</strong>
          </p>
        )}
      </div>
      
      {/* Sezione: Controlli */}
      <div 
        style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '30px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}
      >
        <button 
          onClick={decrement}
          style={{
            padding: '12px 24px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.2s'
          }}
        >
          -1
        </button>
        
        <button 
          onClick={increment}
          style={{
            padding: '12px 24px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.2s'
          }}
        >
          +1
        </button>
        
        <button 
          onClick={double}
          style={{
            padding: '12px 24px',
            backgroundColor: '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.2s'
          }}
        >
          ×2
        </button>
        
        <button 
          onClick={reset}
          style={{
            padding: '12px 24px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.2s'
          }}
        >
          Reset
        </button>
      </div>
      
      {/* Sezione: Imposta valore personalizzato */}
      <div 
        style={{
          textAlign: 'center',
          marginBottom: '20px'
        }}
      >
        <h3 style={{ marginBottom: '16px' }}>Set Custom Value:</h3>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <input 
            type="number"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Enter value"
            style={{
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '6px',
              width: '150px',
              fontSize: '16px'
            }}
          />
          <button 
            onClick={setValue}
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Set
          </button>
        </div>
      </div>
      
      {/* Spiegazione teorica */}
      <div 
        style={{
          padding: '20px',
          backgroundColor: '#e2e3e5',
          borderRadius: '8px',
          color: '#333'
        }}
      >
        <h3>Spiegazione useState:</h3>
        
        <h4>1. Sintassi Base:</h4>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`const [state, setState] = useState(initialState);`}
        </pre>
        <ul>
          <li><strong>state:</strong> il valore corrente dello stato</li>
          <li><strong>setState:</strong> la funzione per aggiornare lo stato</li>
          <li><strong>initialState:</strong> il valore iniziale dello stato</li>
        </ul>
        
        <h4>2. Tipi di Stato:</h4>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Numero
const [count, setCount] = useState(0);

// Stringa
const [name, setName] = useState('');

// Booleano
const [isActive, setIsActive] = useState(false);

// Oggetto
const [user, setUser] = useState({ name: '', age: 0 });

// Array
const [items, setItems] = useState([]);`}
        </pre>
        
        <h4>3. Aggiornamento Stato:</h4>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Aggiornamento diretto
setCount(5);

// Aggiornamento basato sullo stato precedente (FORMA FUNZIONALE)
setCount(prevCount => prevCount + 1);

// Aggiornamento oggetti (IMMUTABILITÀ!)
setUser(prevUser => ({ ...prevUser, name: 'New Name' }));

// Aggiornamento array
setItems(prevItems => [...prevItems, newItem]);`}
        </pre>
        
        <h4>4. Forma Funzionale:</h4>
        <p>
          Usa la forma funzionale quando l'aggiornamento dipende dal valore corrente:
        </p>
        <ul>
          <li><strong>Vantaggi:</strong> Evita race conditions con aggiornamenti asincroni</li>
          <li><strong>Sicurezza:</strong> Usa sempre il valore più recente dello stato</li>
          <li><strong>Batch:</strong> React può raggruppare più aggiornamenti
        </ul>
        <p>
          <strong>Quando usarla:</strong> Quando il nuovo stato dipende dal vecchio (es. count + 1)
        </p>
        <p>
          <strong>Quando NON usarla:</strong> Quando il nuovo stato è indipendente (es. setCount(0))
        </p>
        
        <h4>5. Flusso di useState:</h4>
        <ol>
          <li>Initial render → useState(0) → count = 0</li>
          <li>User clicks button → setCount(prev => prev + 1)</li>
          <li>React schedules re-render</li>
          <li>React updates count to 1</li>
          <li>Re-render → count = 1 → UI shows 1</li>
        </ol>
        <p>
          <strong>Importante:</strong> setState NON aggiorna immediatamente lo stato!
          Il componente deve re-renderizzare per vedere il nuovo valore.
        </p>
        
        <h4>6. Best Practices:</h4>
        <ul>
          <li><strong>Immutabilità:</strong> NON modificare mai direttamente lo stato (<code>count = 5</code> ❌)</li>
          <li><strong>Nomi descrittivi:</strong> Usa nomi chiari (<code>const [count, setCount]</code> ✅)</li>
          <li><strong>Stati separati:</strong> Usa più useState per stati logicamente separati</li>
          <li><strong>Funzioni pure:</strong> Mantieni gli aggiornamenti puri (stesso input = stesso output)</li>
          <li><strong>Inizializzazione costosa:</strong> Usa funzione per inizializzazione costosa (<code>useState(() => computeExpensiveValue())</code>)</li>
        </ul>
      </div>
    </div>
  );
}

// Esportazione del componente
export default Counter;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Perché non modificare direttamente lo stato:
 *    React non sa che lo stato è cambiato se non usi setState. Il componente non
 *    si re-renderizza e l'UI non si aggiorna. Inoltre, perderesti i benefici
 *    dell'immutabilità (diffing algorithm, performance, ecc.).
 *    
 *    // SBAGLIATO
 *    count = count + 1;  // NON triggera re-render!
 *    
 *    // CORRETTO
 *    setCount(count + 1);  // Triggera re-render
 * 
 * 2. Differenza tra setCount(5) e setCount(prev => prev + 1):
 *    
 *    setCount(5):
 *    - Imposta il valore a 5 indipendentemente dal valore corrente
 *    - Se ci sono più chiamate, l'ultima sovrascrive le precedenti
 *    
 *    setCount(prev => prev + 1):
 *    - Riceve il valore corrente come argomento
 *    - Garantisce di usare il valore più recente
 *    - Se ci sono più chiamate in batch, React le applica in sequenza
 *    
 *    Esempio con più chiamate:
 *    
 *    setCount(count + 1);  // Se count è 0, impostato a 1
    setCount(count + 1);  // count è ancora 0 (non aggiornato), impostato a 1
    // Risultato: count = 1 (non 2!)
    
 *    setCount(prev => prev + 1);  // count = 0 → 1
 *    setCount(prev => prev + 1);  // count = 1 → 2
 *    // Risultato: count = 2 ✅
 * 
 * 3. Aggiornamento batch di useState:
 *    React raggruppa (batch) più setState in un unico re-render per performance:
 *    
 *    function Counter() {
 *      const [count, setCount] = useState(0);
 *      
 *      function incrementTwice() {
 *        setCount(prev => prev + 1);
 *        setCount(prev => prev + 1);
 *        // React batcha questi due aggiornamenti in un unico re-render
 *        // Risultato: count = 2 (non 1 + 1 = 1 come potresti aspettarti)
 *      }
 *    }
 *    
 *    In React 18+, il batching è automatico anche per aggiornamenti asincroni.
 * 
 * 4. Perché React non aggiorna immediatamente lo stato:
 *    React usa un sistema di <strong>reconciliation</strong> per ottimizzare gli aggiornamenti:
 *    
 *    a) setState schedule un re-render (non lo esegue immediatamente)
 *    b) React attende la fine di tutti gli event handler
 *    c) React applica tutti gli aggiornamenti di stato in batch
 *    d) React esegue il re-render con il nuovo stato
 *    
 *    Questo permette a React di:
 *    - Raggruppare più aggiornamenti
 *    - Evitare re-render inutili
 *    - Ottimizzare le performance
 *    
 *    Se hai bisogno del valore aggiornato Immediately, usa useEffect:
 *    
 *    useEffect(() => {
 *      console.log(count); // Questo logga il valore aggiornato
 *    }, [count]);
 * 
 * 5. Quando usare la forma funzionale vs diretta:
 *    
 *    FORMA DIRETTA (setCount(5)):
 *    - Usa quando il nuovo stato è indipendente dal valore corrente
 *    - Usa quando hai un valore specifico da impostare
 *    - Esempi: reset, impostare un valore specifico, aggiornamenti basati su props
 *    
 *    FORMA FUNZIONALE (setCount(prev => prev + 1)):
 *    - Usa quando il nuovo stato dipende dal valore corrente
 *    - Usa quando vuoi evitare race conditions
 *    - Usa quando hai aggiornamenti asincroni o in batch
 *    - Esempi: incrementare, decrementare, toggle, aggiornamenti basati sullo stato
 */
