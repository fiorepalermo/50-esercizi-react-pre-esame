/**
 * Esercizio 09: Eventi Synthetic
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è un Evento Synthetic:
 * Gli eventi synthetic sono wrapper cross-browser intorno agli eventi nativi del
 * browser. React crea questi oggetti evento per normalizzare le differenze tra
 * browser e fornire un'interfaccia coerente.
 * 
 * A cosa serve e perché si usa:
 * Gli eventi synthetic risolvono il problema delle differenze tra browser nella
 * gestione degli eventi. Ogni browser ha implementazioni diverse, React
 * normalizza tutto questo fornendo:
 * - Interfaccia coerente per tutti gli eventi
 * - Cross-browser compatibility
 * - Event pooling per performance
 * - Gestione automatica di preventDefault() e stopPropagation()
 * - Supporto per il Virtual DOM
 * 
 * Quando usarlo / Best practice:
 * - Usa sempre gli eventi synthetic di React per gestire eventi DOM
 * - Usa camelCase per i nomi degli eventi
 * - Usa funzioni come handler, non stringhe
 * - Non usare return false per prevenire il comportamento predefinito
 * - Non salviamo l'oggetto evento asincronamente (event pooling)
 * - Usa arrow function o .bind() per passaggi di parametri
 * - Mantieni gli handler puri (senza effetti collaterali)
 */

import React, { useState } from 'react';

/**
 * Componente EventDemo - Dimostra vari tipi di eventi synthetic
 * 
 * Questo componente mostra come gestire diversi tipi di eventi in React:
 * - onClick
 * - onDoubleClick
 * - onMouseEnter / onMouseLeave
 * - onChange
 * - onSubmit
 * - onKeyDown
 */
function EventDemo() {
  // Stati per tracciare gli eventi
  const [clickCount, setClickCount] = useState(0);
  const [doubleClickCount, setDoubleClickCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [formValue, setFormValue] = useState('');
  const [lastKey, setLastKey] = useState('');
  const [submitCount, setSubmitCount] = useState(0);

  /**
   * Handler per evento onClick
   * @param {React.MouseEvent} e - Oggetto evento synthetic
   */
  const handleClick = (e) => {
    // Incrementa il contatore
    setClickCount(prev => prev + 1);
    
    // Log nella console
    console.log('[onClick Event]', {
      type: e.type,
      target: e.target,
      currentTarget: e.currentTarget,
      timestamp: e.timeStamp
    });
    
    // Mostra le proprietà dell'evento
    console.log('Event properties:', {
      clientX: e.clientX,
      clientY: e.clientY,
      screenX: e.screenX,
      screenY: e.screenY,
      ctrlKey: e.ctrlKey,
      shiftKey: e.shiftKey,
      altKey: e.altKey,
      metaKey: e.metaKey
    });
  };

  /**
   * Handler per evento onDoubleClick
   * @param {React.MouseEvent} e - Oggetto evento synthetic
   */
  const handleDoubleClick = (e) => {
    setDoubleClickCount(prev => prev + 1);
    
    console.log('[onDoubleClick Event]', {
      type: e.type,
      target: e.target,
      detail: e.detail // Numero di click (per double click è 2)
    });
  };

  /**
   * Handler per onMouseEnter
   * @param {React.MouseEvent} e - Oggetto evento synthetic
   */
  const handleMouseEnter = (e) => {
    setIsHovered(true);
    
    console.log('[onMouseEnter Event]', {
      type: e.type,
      target: e.target
    });
  };

  /**
   * Handler per onMouseLeave
   * @param {React.MouseEvent} e - Oggetto evento synthetic
   */
  const handleMouseLeave = (e) => {
    setIsHovered(false);
    
    console.log('[onMouseLeave Event]', {
      type: e.type,
      target: e.target
    });
  };

  /**
   * Handler per onChange (input di testo)
   * @param {React.ChangeEvent<HTMLInputElement>} e - Oggetto evento synthetic
   */
  const handleInputChange = (e) => {
    // Aggiorna lo stato con il valore dell'input
    setInputValue(e.target.value);
    
    console.log('[onChange Event - Input]', {
      type: e.type,
      target: e.target,
      value: e.target.value,
      name: e.target.name
    });
  };

  /**
   * Handler per onChange (form input)
   * @param {React.ChangeEvent<HTMLInputElement>} e - Oggetto evento synthetic
   */
  const handleFormInputChange = (e) => {
    setFormValue(e.target.value);
    
    console.log('[onChange Event - Form]', {
      type: e.type,
      value: e.target.value
    });
  };

  /**
   * Handler per onKeyDown
   * @param {React.KeyboardEvent} e - Oggetto evento synthetic
   */
  const handleKeyDown = (e) => {
    setLastKey(e.key);
    
    console.log('[onKeyDown Event]', {
      type: e.type,
      key: e.key,
      code: e.code,
      keyCode: e.keyCode, // deprecated, ma ancora utile
      ctrlKey: e.ctrlKey,
      shiftKey: e.shiftKey,
      altKey: e.altKey,
      metaKey: e.metaKey
    });
  };

  /**
   * Handler per onSubmit
   * @param {React.FormEvent} e - Oggetto evento synthetic
   */
  const handleSubmit = (e) => {
    // Previene il comportamento predefinito (reload della pagina)
    e.preventDefault();
    
    setSubmitCount(prev => prev + 1);
    
    console.log('[onSubmit Event]', {
      type: e.type,
      formValue: formValue,
      timestamp: e.timeStamp
    });
    
    // Qui potresti inviare i dati a un server
    console.log('Form submitted with value:', formValue);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '40px' }}>
        Eventi Synthetic in React
      </h1>
      
      {/* Sezione: Mouse Events */}
      <div 
        style={{
          backgroundColor: '#f8f9fa',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '30px'
        }}
      >
        <h2>🖱️ Mouse Events</h2>
        
        <div style={{ display: 'flex', gap: '20px', marginTop: '16px', flexWrap: 'wrap' }}>
          {/* onClick */}
          <div style={{ flex: 1, minWidth: '200px' }}>
            <h3>onClick</h3>
            <p>Click count: <strong>{clickCount}</strong></p>
            <button 
              onClick={handleClick}
              style={{
                padding: '10px 20px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Click me
            </button>
          </div>
          
          {/* onDoubleClick */}
          <div style={{ flex: 1, minWidth: '200px' }}>
            <h3>onDoubleClick</h3>
            <p>Double click count: <strong>{doubleClickCount}</strong></p>
            <div 
              onDoubleClick={handleDoubleClick}
              style={{
                padding: '20px',
                backgroundColor: '#e9ecef',
                borderRadius: '4px',
                textAlign: 'center',
                cursor: 'pointer'
              }}
            >
              Double click me
            </div>
          </div>
          
          {/* onMouseEnter / onMouseLeave */}
          <div style={{ flex: 1, minWidth: '200px' }}>
            <h3>onMouseEnter / onMouseLeave</h3>
            <p>Hover status: <strong>{isHovered ? 'Hovered ✅' : 'Not hovered ❌'}</strong></p>
            <div 
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{
                padding: '20px',
                backgroundColor: isHovered ? '#d4edda' : '#f8d7da',
                borderRadius: '4px',
                textAlign: 'center',
                transition: 'background-color 0.3s'
              }}
            >
              Hover me
            </div>
          </div>
        </div>
      </div>
      
      {/* Sezione: Keyboard Events */}
      <div 
        style={{
          backgroundColor: '#fff3cd',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '30px'
        }}
      >
        <h2>⌨️ Keyboard Events</h2>
        
        <div style={{ marginTop: '16px' }}>
          <h3>onKeyDown</h3>
          <p>Last key pressed: <strong>{lastKey || 'None'}</strong></p>
          <input 
            type="text"
            onKeyDown={handleKeyDown}
            placeholder="Press any key..."
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />
          <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
            Try pressing: Enter, Space, Ctrl, Shift, Alt, or any letter
          </p>
        </div>
      </div>
      
      {/* Sezione: Input Events */}
      <div 
        style={{
          backgroundColor: '#d1ecf1',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '30px'
        }}
      >
        <h2>📝 Input Events</h2>
        
        <div style={{ marginTop: '16px' }}>
          <h3>onChange (Text Input)</h3>
          <p>Current value: <strong>{inputValue || 'Empty'}</strong></p>
          <input 
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Type something..."
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />
        </div>
      </div>
      
      {/* Sezione: Form Events */}
      <div 
        style={{
          backgroundColor: '#f8d7da',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '30px'
        }}
      >
        <h2>📋 Form Events</h2>
        
        <div style={{ marginTop: '16px' }}>
          <h3>onSubmit</h3>
          <p>Submit count: <strong>{submitCount}</strong></p>
          <form onSubmit={handleSubmit}>
            <input 
              type="text"
              value={formValue}
              onChange={handleFormInputChange}
              placeholder="Type and press Enter or Submit..."
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                marginBottom: '12px'
              }}
            />
            <button 
              type="submit"
              style={{
                padding: '10px 20px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Submit
            </button>
          </form>
          <p style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
            Note: onSubmit prevents the default form submission (page reload)
          </p>
        </div>
      </div>
      
      {/* Spiegazione teorica */}
      <div 
        style={{
          padding: '20px',
          backgroundColor: '#343a40',
          color: '#fff',
          borderRadius: '8px'
        }}
      >
        <h3>Spiegazione Eventi Synthetic:</h3>
        
        <h4>1. Cos'è un Evento Synthetic:</h4>
        <p>
          Un oggetto evento che React crea per <strong>normalizzare</strong> le differenze 
          tra browser. È un wrapper intorno agli eventi nativi del browser.
        </p>
        
        <h4>2. Vantaggi:</h4>
        <ul>
          <li><strong>Cross-browser compatibility:</strong> Funziona allo stesso modo su tutti i browser</li>
          <li><strong>Interfaccia coerente:</strong> Stessa API per tutti gli eventi</li>
          <li><strong>Event pooling:</strong> Oggetti evento riutilizzati per performance</li>
          <li><strong>Virtual DOM integration:</strong> Eventi gestiti al livello del Virtual DOM</li>
        </ul>
        
        <h4>3. Proprietà Comuni:</h4>
        <ul>
          <li><code>e.target</code> - Elemento che ha triggerato l'evento</li>
          <li><code>e.currentTarget</code> - Elemento che ha il listener (stesso di this in class components)</li>
          <li><code>e.type</code> - Tipo dell'evento ('click', 'change', ecc.)</li>
          <li><code>e.timeStamp</code> - Timestamp quando l'evento è stato creato</li>
          <li><code>e.preventDefault()</code> - Previene il comportamento predefinito</li>
          <li><code>e.stopPropagation()</code> - Ferma la propagazione dell'evento</li>
        </ul>
        
        <h4>4. Best Practices:</h4>
        <ul>
          <li>Usa <strong>camelCase</strong> per i nomi degli eventi (<code>onClick</code>, non <code>onclick</code>)</li>
          <li>Usa <strong>funzioni</strong> come handler, non stringhe</li>
          <li>NON usare <code>return false</code> per prevenire il comportamento predefinito (usa <code>e.preventDefault()</code>)</li>
          <li>NON salvare l'oggetto evento asincronamente (potrebbe essere nullificato)</li>
          <li>Usa <strong>arrow function</strong> o <code>.bind()</code> per passaggi di parametri</li>
          <li>Mantieni gli handler <strong>puri</strong> (senza effetti collaterali)</li>
        </ul>
        
        <h4>5. Event Pooling:</h4>
        <p>
          React riutilizza gli oggetti evento per performance. Questo significa che:
        </p>
        <ul>
          <li>L'oggetto evento viene <strong>resettato</strong> dopo che l'event handler finisce</li>
          <li>Tutte le proprietà vengono impostate a <code>null</code></li>
          <li>Non puoi accedere all'evento in modo asincrono (es. setTimeout, Promise)</li>
        </ul>
        <p>Se hai bisogno di accedere all'evento asincronamente, usa <code>e.persist()</code> (non necessario in React 17+)</p>
      </div>
    </div>
  );
}

// Esportazione del componente
export default EventDemo;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Perché React usa eventi synthetic:
 *    - Diverse implementazioni tra browser (es. IE vs Chrome)
 *    - Nomi diversi (es. onClick vs onclick)
 *    - Comportamenti diversi (es. preventDefault)
 *    - Performance (event pooling)
 *    - Integrazione con Virtual DOM
 * 
 * 2. Problema con event pooling:
 *    In React 16 e versioni precedenti, se provavi a usare l'oggetto evento
 *    in modo asincrono, avrebbe potuto essere già stato resettato:
 *    
 *    // SBAGLIATO - Non funziona a causa dell'event pooling
 *    function handleClick(e) {
 *      setTimeout(() => {
 *        console.log(e.target); // undefined o null
 *      }, 100);
 *    }
 *    
 *    // CORRETTO - Estrai i dati di cui hai bisogno
 *    function handleClick(e) {
 *      const target = e.target;
 *      setTimeout(() => {
 *        console.log(target); // Funziona
 *      }, 100);
 *    }
 *    
 *    In React 17+, l'event pooling è stato rimosso per la maggior parte degli eventi,
 *    quindi questo non è più un problema. Tuttavia, è ancora una buona prassi
 *    estrarre i dati di cui hai bisogno.
 * 
 * 3. Perché non usare return false:
 *    In JavaScript vanilla, <code>return false</code> in un event handler fa:
 *    - e.preventDefault()
 *    - e.stopPropagation()
 *    - e.stopImmediatePropagation()
 *    
 *    In React, <code>return false</code> fa SOLO <code>e.preventDefault()</code>.
 *    Non ferma la propagazione! Per questo motivo, è meglio essere espliciti:
 *    
 *    // SBAGLIATO (non ferma la propagazione)
 *    function handleClick(e) {
 *      return false;
 *    }
 *    
 *    // CORRETTO
 *    function handleClick(e) {
 *      e.preventDefault();
 *      e.stopPropagation();
 *    }
 * 
 * 4. Differenza tra e.target e e.currentTarget:
 *    - <code>e.target</code>: L'elemento che ha <strong>triggerato</strong> l'evento
 *      (l'elemento più interno che ha scatenato l'evento)
 *    - <code>e.currentTarget</code>: L'elemento che ha <strong>il listener</strong> 
 *      (l'elemento su cui l'event handler è registrato, stesso di <code>this</code> 
 *      in componenti class-based)
 *    
 *    Esempio:
 *    <div onClick={handleClick}>
 *      <button>Click me</button>
 *    </div>
 *    
 *    Se clicchi sul button:
 *    - e.target = <button> (l'elemento che ha triggerato l'evento)
 *    - e.currentTarget = <div> (l'elemento con il listener)
 * 
 * 5. Gestione eventi in componenti class-based:
 *    In componenti class-based, il valore di <code>this</code> può essere un problema:
 *    
 *    class MyComponent extends React.Component {
 *      constructor(props) {
 *        super(props);
 *        this.handleClick = this.handleClick.bind(this); // Necessario!
 *      }
 *      
 *      handleClick() {
 *        console.log(this); // Funziona con .bind()
 *      }
 *      
 *      // Oppure usa arrow function (meglio)
 *      handleClick = () => {
 *        console.log(this); // Funziona automaticamente
 *      }
 *      
 *      render() {
 *        return <button onClick={this.handleClick}>Click</button>;
 *      }
 *    }
 */
