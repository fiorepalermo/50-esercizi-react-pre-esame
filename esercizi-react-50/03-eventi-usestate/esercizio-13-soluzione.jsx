/**
 * Esercizio 13: Eventi e useState
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è la combinazione Eventi + useState:
 * La combinazione di eventi e useState è il cuore della reattività in React.
 * Gli eventi triggerano cambiamenti di stato, che causano re-render e aggiornamenti UI.
 * Questo flusso: Evento → setState → Re-render → UI aggiornata
 * 
 * A cosa serve e perché si usa:
 * Questa combinazione serve a creare interattività, mantenere stato sincronizzato,
 * implementare comportamenti dinamici e creare UX responsive.
 * Rispetto ad altri approcci (JS vanilla, jQuery), React offre un modo dichiarativo
 * e reattivo per gestire l'interattività.
 * 
 * Quando usarlo / Best practice:
 * - Usa sempre questa combinazione per gestire interattività
 * - Mantieni event handler semplici e puri
 * - Usa Single Responsibility per ogni handler
 * - Mantieni immutabilità dello stato
 * - Usa e.preventDefault() quando necessario
 * - Usa useCallback per handler che vengono passati come props
 */

import React, { useState } from 'react';

/**
 * Componente InteractiveCard - Dimostra varie interazioni con eventi e useState
 */
function InteractiveCard() {
  // Stati per le varie funzionalità
  const [count, setCount] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [text, setText] = useState('');
  const [color, setColor] = useState('#007bff');
  
  // Stato per tracciare le interazioni
  const [interactions, setInteractions] = useState([]);

  // Array di colori disponibili
  const colors = [
    { value: '#007bff', name: 'Blue' },
    { value: '#28a745', name: 'Green' },
    { value: '#dc3545', name: 'Red' },
    { value: '#ffc107', name: 'Yellow' },
    { value: '#6c757d', name: 'Gray' },
    { value: '#17a2b8', name: 'Cyan' },
    { value: '#fd7e14', name: 'Orange' },
    { value: '#6f42c1', name: 'Purple' }
  ];

  // Funzione helper per aggiungere interazione al log
  const logInteraction = (action) => {
    setInteractions(prev => [
      ...prev,
      { action, timestamp: new Date().toLocaleTimeString('it-IT') }
    ]);
  };

  // Handler per incrementare il contatore
  const handleIncrement = () => {
    setCount(prev => prev + 1);
    logInteraction('Increment');
  };

  // Handler per decrementare il contatore
  const handleDecrement = () => {
    setCount(prev => prev - 1);
    logInteraction('Decrement');
  };

  // Handler per toggle contenuto
  const handleToggle = () => {
    setIsExpanded(prev => !prev);
    logInteraction(isExpanded ? 'Collapsed' : 'Expanded');
  };

  // Handler per campo di testo
  const handleTextChange = (e) => {
    setText(e.target.value);
    // Non loggiamo ogni keystroke per non riempire il log
  };

  // Handler per cambio colore
  const handleColorChange = (newColor) => {
    setColor(newColor);
    logInteraction(`Color changed to ${newColor}`);
  };

  // Handler per reset tutto
  const handleReset = () => {
    setCount(0);
    setIsExpanded(false);
    setText('');
    setColor('#007bff');
    setInteractions([]);
    logInteraction('Reset all');
  };

  // Handler per "Do Everything"
  const handleDoEverything = () => {
    setCount(prev => prev + 1);
    setIsExpanded(prev => !prev);
    setText('Everything done!');
    setColor('#6f42c1');
    logInteraction('Do Everything');
  };

  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: '30px'
    }}>
      <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>
        Interactive Card - Eventi + useState
      </h2>
      
      {/* La card interattiva */}
      <div 
        style={{
          border: '2px solid #ddd',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '30px',
          backgroundColor: '#fff',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          borderTop: `4px solid ${color}`
        }}
      >
        <h3 style={{ marginTop: '0', color: color }}>Interactive Card</h3>
        
        {/* Sezione Contatore */}
        <div 
          style={{
            marginBottom: '20px',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}
        >
          <h4 style={{ marginTop: '0' }}>Counter</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button 
              onClick={handleDecrement}
              style={{
                padding: '8px 16px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              -1
            </button>
            
            <span 
              style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: color,
                minWidth: '40px',
                textAlign: 'center'
              }}
            >
              {count}
            </span>
            
            <button 
              onClick={handleIncrement}
              style={{
                padding: '8px 16px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              +1
            </button>
          </div>
        </div>
        
        {/* Sezione Toggle */}
        <div 
          style={{
            marginBottom: '20px',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}
        >
          <h4 style={{ marginTop: '0' }}>Toggle Content</h4>
          <button 
            onClick={handleToggle}
            style={{
              padding: '8px 16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginBottom: '12px'
            }}
          >
            {isExpanded ? 'Hide Content' : 'Show Content'}
          </button>
          
          {isExpanded && (
            <div 
              style={{
                padding: '12px',
                backgroundColor: 'white',
                border: '1px solid #eee',
                borderRadius: '4px',
                animation: 'fadeIn 0.3s ease-in-out'
              }}
            >
              <p>This is the expandable content! You can show and hide it with the button above.</p>
            </div>
          )}
        </div>
        
        {/* Sezione Testo */}
        <div 
          style={{
            marginBottom: '20px',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}
        >
          <h4 style={{ marginTop: '0' }}>Text Input</h4>
          <input 
            type="text"
            value={text}
            onChange={handleTextChange}
            placeholder="Type something..."
            style={{
              width: '100%',
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />
          {text && (
            <p style={{ marginTop: '8px', fontSize: '14px' }}>
              You typed: <strong>{text}</strong>
            </p>
          )}
        </div>
        
        {/* Sezione Colore */}
        <div 
          style={{
            marginBottom: '20px',
            padding: '16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}
        >
          <h4 style={{ marginTop: '0' }}>Card Color</h4>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {colors.map(({ value, name }) => (
              <button 
                key={value}
                onClick={() => handleColorChange(value)}
                style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: value,
                  border: color === value ? '2px solid #000' : '2px solid transparent',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: value === '#ffc107' || value === '#fd7e14' ? '#000' : '#fff'
                }}
                title={name}
              >
                {color === value && '✓'}
              </button>
            ))}
          </div>
        </div>
        
        {/* Azioni generali */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <button 
            onClick={handleDoEverything}
            style={{
              flex: 1,
              padding: '10px',
              backgroundColor: '#6f42c1',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Do Everything
          </button>
          
          <button 
            onClick={handleReset}
            style={{
              flex: 1,
              padding: '10px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Reset All
          </button>
        </div>
      </div>
      
      {/* Log delle interazioni */}
      <div 
        style={{
          backgroundColor: '#343a40',
          color: '#fff',
          padding: '20px',
          borderRadius: '8px'
        }}
      >
        <h3 style={{ marginTop: '0' }}>Interaction Log</h3>
        
        {interactions.length === 0 ? (
          <p style={{ color: '#adb5bd' }}>No interactions yet...</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {interactions.map((interaction, index) => (
              <li 
                key={index}
                style={{
                  padding: '8px 0',
                  borderBottom: index < interactions.length - 1 ? '1px solid #495057' : 'none'
                }}
              >
                <span style={{ color: '#ffc107' }}>{interaction.timestamp}</span> - {interaction.action}
              </li>
            ))}
          </ul>
        )}
      </div>
      
      {/* Spiegazione teorica */}
      <div 
        style={{
          marginTop: '40px',
          padding: '20px',
          backgroundColor: '#e2e3e5',
          borderRadius: '8px',
          color: '#333'
        }}
      >
        <h3>Spiegazione Eventi + useState:</h3>
        
        <h4>1. Flusso Reattivo:</h4>
        <p>
          Il flusso <strong>Evento → setState → Re-render → UI aggiornata</strong> è 
          il cuore della reattività in React:
        </p>
        <ol>
          <li><strong>Evento:</strong> L'utente interagisce con l'UI (click, input, ecc.)</li>
          <li><strong>Event Handler:</strong> La funzione gestore viene eseguita</li>
          <li><strong>setState:</strong> Chiamata per aggiornare lo stato</li>
          <li><strong>Schedule Re-render:</strong> React pianifica un nuovo render</li>
          <li><strong>Re-render:</strong> Il componente viene re-renderizzato con il nuovo stato</li>
          <li><strong>Commit:</strong> React applica le modifiche al DOM reale</li>
          <li><strong>UI Aggiornata:</strong> L'utente vede il cambiamento</li>
        </ol>
        
        <h4>2. Perchè è "Reattiva":</h4>
        <p>
          Il sistema è chiamato <strong>reattivo</strong> perché:
        </p>
        <ul>
          <li><strong>Dichiarativa:</strong> Non dici COME aggiornare l'UI, ma COSA mostrare in base allo stato</li>
          <li><strong>Automatica:</strong> React si occupa di aggiornare il DOM automaticamente</li>
          <li><strong>Sincronizzata:</strong> L'UI è sempre allineata con lo stato corrente</li>
          <li><strong>Efficiente:</strong> Solo le parti necessarie vengono aggiornate (Virtual DOM)</li>
          <li><strong>Prevedibile:</strong> Il flusso è unidirezionale e deterministico</li>
        </ul>
        
        <h4>3. Pattern Comuni:</h4>
        
        <h5>a) Contatori:</h5>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`const [count, setCount] = useState(0);

<button onClick={() => setCount(c => c + 1)}>+</button>
<button onClick={() => setCount(c => c - 1)}>-</button>`}
        </pre>
        
        <h5>b) Toggle:</h5>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`const [isOn, setIsOn] = useState(false);

<button onClick={() => setIsOn(on => !on)}>
  {isOn ? 'ON' : 'OFF'}
</button>`}
        </pre>
        
        <h5>c) Form Controlled:</h5>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`const [value, setValue] = useState('');

<input 
  type="text" 
  value={value} 
  onChange={(e) => setValue(e.target.value)}
/>`}
        </pre>
        
        <h5>d) Liste:</h5>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`const [items, setItems] = useState([]);

<button onClick={() => setItems(i => [...i, newItem])}>
  Add Item
</button>`}
        </pre>
        
        <h4>4. Controllato vs Non Controllato:</h4>
        
        <h5>Componenti Controllati:</h5>
        <p>
          I componenti <strong>controllati</strong> sono quelli in cui il valore è 
          gestito da React state:
        </p>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`<input 
  type="text" 
  value={value}          // Controllato da React state
  onChange={handleChange} // Aggiorna lo stato
/>`}
        </pre>
        <ul>
          <li>React ha il controllo completo sul valore</li>
          <li>Facile da validare e gestire</li>
          <li>Sincronizzato con lo stato</li>
          <li>Più codice, ma più prevedibile</li>
        </ul>
        
        <h5>Componenti Non Controllati:</h5>
        <p>
          I componenti <strong>non controllati</strong> sono quelli in cui il valore 
          è gestito dal DOM stesso:
        </p>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`<input 
  type="text" 
  defaultValue="Initial"  // Inizializzato da React, poi gestito dal DOM
  ref={inputRef}
/>`}
        </pre>
        <ul>
          <li>DOM ha il controllo sul valore</li>
          <li>Meno codice</li>
          <li>Più difficile da gestire e validare</li>
          <li>Può essere utile per form complessi con molte field</li>
        </ul>
        
        <h4>5. Quando usare useCallback:</h4>
        <p>
          Usa <code>useCallback</code> per gli event handler quando:
        </p>
        <ul>
          <li>L'handler viene <strong>passato come prop</strong> a componenti figlil memoizzati</li>
          <li>L'handler <strong>dipende da dipendenze</strong> che cambiano spesso</li>
          <li>Vuoi <strong>ottimizzare le performance</strong> evitando re-render inutili</li>
          <li>L'handler viene <strong>creato in un loop</strong> (es. map su array)
        </ul>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Senza useCallback - viene ricreato ad ogni render
const handleClick = () => { ... };

// Con useCallback - viene memoizzato
const handleClick = useCallback(() => { ... }, [dependencies]);`}
        </pre>
        <p>
          <strong>Nota:</strong> Per la maggior parte dei casi, NON hai bisogno di useCallback.
          Usalo solo quando hai prova di problemi di performance.
        </p>
        
        <h4>6. Best Practices:</h4>
        <ul>
          <li><strong>Event handler semplici:</strong> Mantieni gli handler brevi e focalizzati</li>
          <li><strong>Single Responsibility:</strong> Ogni handler dovrebbe fare una cosa sola</li>
          <li><strong>Immutabilità:</strong> Non modificare mai direttamente lo stato</li>
          <li><strong>Prevenzione default:</strong> Usa <code>e.preventDefault()</code> quando necessario</li>
          <li><strong>Propagation:</strong> Usa <code>e.stopPropagation()</code> quando appropriato</li>
          <li><strong>Performance:</strong> Non creare handler inutili, usa useCallback se necessario</li>
          <li><strong>Cleanup:</strong> Pulisci risorse in useEffect se necessario</li>
        </ul>
      </div>
    </div>
  );
}

// Esportazione del componente
export default InteractiveCard;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Flusso completo con esempio:
 *    
 *    // Inizializzazione
 *    function Counter() {
 *      const [count, setCount] = useState(0);  // count = 0
 *      
 *      // Handler
 *      const handleClick = () => {
 *        setCount(prev => prev + 1);           // 1. setState chiamato
 *      };                                      // 2. React schedule re-render
 *      
 *      return (
 *        <div>
 *          <p>Count: {count}</p>                // 3. Re-render con count = 1
 *          <button onClick={handleClick}>+</button>
 *        </div>
 *      );
 *    }
 *    
 *    // Flow:
 *    // Click → handleClick() → setCount(0 + 1) → Schedule update → Re-render → count = 1
 * 
 * 2. Eventi sequenziali:
 *    Se hai bisogno di eseguire più aggiornamenti in sequenza:
 *    
 *    // Opzione 1: Usa useEffect
 *    const [step, setStep] = useState(1);
    
    useEffect(() => {
 *      if (step === 1) {
 *        setTimeout(() => setStep(2), 1000);
 *      } else if (step === 2) {
 *        setTimeout(() => setStep(3), 1000);
 *      }
 *    }, [step]);
 *    
 *    // Opzione 2: Usa un unique state con logica
 *    const [status, setStatus] = useState('idle');
 *    
 *    const handleAction = async () => {
 *      setStatus('loading');
 *      await doFirstThing();
 *      setStatus('step1');
 *      await doSecondThing();
 *      setStatus('done');
 *    };
 *    
 *    // Opzione 3: Usa reducer per logica complessa
 *    const [state, dispatch] = useReducer(reducer, initialState);
 * 
 * 3. Performance con molti handler:
 *    Per ottimizzare le performance:
 *    
 *    a) useCallback per handler passati come props:
 *       const handleClick = useCallback(() => { ... }, [deps]);
 *    
 *    b) Memoizzazione componenti figli:
 *       const MemoizedChild = React.memo(Child);
 *    
 *    c) Evita funzioni inline in JSX (vengono ricreate ad ogni render):
 *       // ❌ SBAGLIATO
 *       <button onClick={() => doSomething()}>
 *       
 *       // ✅ CORRETTO
 *       const handleClick = useCallback(() => doSomething(), []);
 *       <button onClick={handleClick}>
 *    
 *    d) Usa arrow function in class properties:
 *       class MyComponent extends React.Component {
 *         handleClick = () => { ... };  // Viene creata una volta
 *       }
 * 
 * 4. Gestione errori negli handler:
 *    È buona prassi gestire gli errori negli event handler:
 *    
 *    const handleClick = async () => {
 *      try {
 *        await doSomethingAsync();
 *      } catch (error) {
 *        console.error('Error:', error);
 *        // Mostra errore all'utente
 *        setError(error.message);
 *      }
 *    };
 *    
 *    Oppure con wrapper:
 *    
 *    const safeHandler = (handler) => {
 *      return (...args) => {
 *        try {
 *          handler(...args);
 *        } catch (error) {
 *          console.error(error);
 *        }
 *      };
 *    };
 *    
 *    <button onClick={safeHandler(handleClick)}>Click</button>
 */
