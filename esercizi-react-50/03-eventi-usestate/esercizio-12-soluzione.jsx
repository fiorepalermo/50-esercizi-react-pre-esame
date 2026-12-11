/**
 * Esercizio 12: useState con Array
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è useState con Array:
 * Quando si usa useState con array, il valore dello stato è un array JavaScript.
 * Questo permette di gestire collezioni dinamiche come liste, elenchi, ecc.
 * 
 * A cosa serve e perché si usa:
 * useState con array serve a gestire liste dinamiche, mantenere ordine, aggiungere/rimuovere
 * elementi, filtrare e ordinare collezioni. Rispetto ad altri approcci, offre un modo
 * dichiarativo e reattivo per gestire collezioni.
 * 
 * Quando usarlo / Best practice:
 * - Usa useState con array per collezioni dinamiche
 * - Mantieni IMMUTABILITÀ: non modificare mai direttamente l'array
 * - Usa sempre key prop univoca quando renderizzi liste
 * - Usa ID univoci per ogni elemento
 * - Usa metodi immutabili (map, filter, concat, slice)
 * - Minimizza operazioni di copia per performance
 */

import React, { useState } from 'react';

/**
 * Componente TodoList - Gestisce una lista di task
 * 
 * Questo componente dimostra l'uso di useState con array per gestire
 * collezioni dinamiche con operazioni CRUD.
 */
function TodoList() {
  // Array dei todo - unico useState per la lista
  const [todos, setTodos] = useState([]);
  
  // Stato per l'input di nuovo todo
  const [inputValue, setInputValue] = useState('');

  // Calcola statistiche
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const allCompleted = totalTodos > 0 && completedTodos === totalTodos;

  /**
   * Aggiunge un nuovo todo alla lista
   */
  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      
      // Aggiunge all'inizio dell'array
      setTodos(prev => [newTodo, ...prev]);
      setInputValue('');
    }
  };

  /**
   * Contrassegna un todo come completato/incompleto
   * @param {number} id - ID del todo da togglare
   */
  const toggleComplete = (id) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * Rimuove un todo dalla lista
   * @param {number} id - ID del todo da rimuovere
   */
  const removeTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  /**
   * Rimuove tutti i todo completati
   */
  const removeCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  /**
   * Togglare il completamento di TUTTI i todo
   */
  const toggleAllComplete = () => {
    setTodos(prev => 
      prev.map(todo => ({ ...todo, completed: !allCompleted }))
    );
  };

  /**
   * Gestisce la pressione del tasto Enter
   */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  /**
   * Formatta la data di creazione
   */
  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleString('it-IT', {
      hour: '2-digit',
      minute: '2-digit'
    });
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
        Todo List with Array State
      </h2>
      
      {/* Input per nuovo todo */}
      <div style={{ 
        display: 'flex', 
        gap: '12px', 
        marginBottom: '20px'
      }}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a new task..."
          style={{
            flex: 1,
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '6px',
            fontSize: '14px'
          }}
        />
        <button 
          onClick={addTodo}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Add
        </button>
      </div>
      
      {/* Statistiche */}
      <div 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '20px',
          padding: '10px',
          backgroundColor: '#f8f9fa',
          borderRadius: '6px'
        }}
      >
        <span>Total: <strong>{totalTodos}</strong></span>
        <span>Completed: <strong>{completedTodos}</strong></span>
      </div>
      
      {/* Controlli per tutti i todo */}
      <div style={{ 
        display: 'flex', 
        gap: '12px', 
        marginBottom: '20px'
      }}>
        <button 
          onClick={toggleAllComplete}
          style={{
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          {allCompleted ? 'Uncheck All' : 'Check All'}
        </button>
        
        <button 
          onClick={removeCompleted}
          disabled={completedTodos === 0}
          style={{
            padding: '8px 16px',
            backgroundColor: completedTodos === 0 ? '#cccccc' : '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: completedTodos === 0 ? 'not-allowed' : 'pointer',
            fontSize: '14px'
          }}
        >
          Remove Completed
        </button>
      </div>
      
      {/* Lista dei todo */}
      {totalTodos === 0 ? (
        <div 
          style={{
            textAlign: 'center',
            padding: '40px',
            color: '#666',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}
        >
          <p>No tasks yet. Add one above!</p>
        </div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {todos.map(todo => (
            <li 
              key={todo.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px',
                marginBottom: '8px',
                backgroundColor: '#fff',
                border: '1px solid #eee',
                borderRadius: '6px',
                transition: 'transform 0.2s'
              }}
            >
              {/* Checkbox per completamento */}
              <input 
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
                style={{ marginRight: '12px' }}
              />
              
              {/* Testo del todo */}
              <span 
                style={{
                  flex: 1,
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#6c757d' : '#333'
                }}
              >
                {todo.text}
              </span>
              
              {/* Data di creazione */}
              <span 
                style={{
                  fontSize: '12px',
                  color: '#666',
                  marginRight: '12px'
                }}
              >
                {formatDate(todo.createdAt)}
              </span>
              
              {/* Pulsante per rimuovere */}
              <button 
                onClick={() => removeTodo(todo.id)}
                style={{
                  padding: '6px 10px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      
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
        <h3>Spiegazione useState con Array:</h3>
        
        <h4>1. Immutabilità degli Array:</h4>
        <p>
          <strong>L'immutabilità è CRUCIALE</strong> anche con gli array.
          Non devi mai modificare direttamente l'array stato.
        </p>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// ❌ SBAGLIATO - Modifica diretta
const addTodo = () => {
  todos.push(newTodo);        // Modifica l'array esistente
  setTodos(todos);            // Stesso array, React NON rileva cambiamento
};

// ✅ CORRETTO - Creazione nuovo array
const addTodo = () => {
  setTodos(prev => [...prev, newTodo]);  // Nuovo array, React rileva cambiamento
  setTodos(prev => [newTodo, ...prev]);  // Aggiunge all'inizio
};`}
        </pre>
        
        <h4>2. Pattern di Aggiornamento:</h4>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// Aggiungere
setTodos(prev => [...prev, newTodo]);           // In fondo
setTodos(prev => [newTodo, ...prev]);           // All'inizio

// Rimuovere
setTodos(prev => prev.filter(todo => todo.id !== id));

// Aggiornare
setTodos(prev => 
  prev.map(todo => 
    todo.id === id ? { ...todo, completed: true } : todo
  )
);

// Ordinare (NOTA: [...prev] crea una copia prima di ordinare)
setTodos(prev => [...prev].sort((a, b) => a.text.localeCompare(b.text)));`}
        </pre>
        
        <h4>3. Perché NON usare l'indice come key:</h4>
        <p>
          Usare l'indice come key può causare <strong>seri problemi</strong>:
        </p>
        <ul>
          <li><strong>Stato perso:</strong> Il valore degli input può essere associato all'elemento sbagliato</li>
          <li><strong>Identità errata:</strong> React crea l'associazione sbagliata tra elementi vecchi e nuovi</li>
          <li><strong>Bug difficile da debuggare:</strong> Comportamento inatteso e difficile da tracciare</li>
        </ul>
        <pre style={{ backgroundColor: '#333', color: '#fff', padding: '10px', borderRadius: '4px' }}>
{`// ❌ SBAGLIATO
{todos.map((todo, index) => (
  <li key={index}>{todo.text}</li>  // index non è stabile!
))}

// ✅ CORRETTO
{todos.map(todo => (
  <li key={todo.id}>{todo.text}</li>  // ID univoco e stabile
))}`}
        </pre>
        
        <h4>4. Metodi Immutabili Comuni:</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#444', color: '#fff' }}>
              <th style={{ padding: '8px', textAlign: 'left' }}>Operazione</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Metodo Mutabile</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Metodo Immutabile</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Aggiungere</td>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}><code>array.push()</code></td>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}><code>[...array, item]</code>, <code>array.concat(item)</code></td>
            </tr>
            <tr>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Rimuovere</td>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}><code>array.splice()</code></td>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}><code>array.filter()</code>, <code>array.slice()</code></td>
            </tr>
            <tr>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Aggiornare</td>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}><code>array[index] = value</code></td>
              <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}><code>array.map()</code></td>
            </tr>
            <tr>
              <td style={{ padding: '8px' }}>Ordinare</td>
              <td style={{ padding: '8px' }}><code>array.sort()</code></td>
              <td style={{ padding: '8px' }}><code>[...array].sort()</code></td>
            </tr>
          </tbody>
        </table>
        
        <h4>5. Quando usare useReducer:</h4>
        <p>
          Considera <code>useReducer</code> invece di <code>useState</code> per array quando:
        </p>
        <ul>
          <li><strong>Logica complessa:</strong> Più operazioni interconnesse</li>
          <li><strong>Stato dipendente:</strong> Lo stato successivo dipende da quello precedente in modo complesso</li>
          <li><strong>Debugging:</strong> Vuoi tracciare meglio i cambiamenti di stato</li>
          <li><strong>Middleware:</strong> Vuoi aggiungere logica aggiuntiva (es. logging, validation)</li>
          <li><strong>Performance:</strong> Per ottimizzare re-render in liste lunghe</li>
        </ul>
        
        <h4>6. Best Practices:</h4>
        <ul>
          <li><strong>Immutabilità:</strong> NON modificare mai direttamente l'array stato</li>
          <li><strong>Key univoche:</strong> Usa ID univoci e stabili, non index</li>
          <li><strong>Metodi immutabili:</strong> Usa map, filter, concat, slice</li>
          <li><strong>Spread operator:</strong> Usa [...array] per copiare array</li>
          <li><strong>Performance:</strong> Minimizza le operazioni di copia</li>
          <li><strong>Nomi descrittivi:</strong> Usa nomi chiari per array e elementi</li>
        </ul>
      </div>
    </div>
  );
}

// Esportazione del componente
export default TodoList;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Problema con l'indice come key:
 *    Considera questa situazione:
 *    
 *    Initial: ['A', 'B', 'C']
 *    Keys: [0, 1, 2]
 *    
 *    Remove 'B': ['A', 'C']
 *    Keys: [0, 1] (stessa chiave per 'C' che aveva prima chiave 2)
 *    
 *    React pensa:
 *    - Key 0: 'A' → 'A' (nessun cambiamento)
 *    - Key 1: 'B' → 'C' (aggiorna da 'B' a 'C')
 *    
 *    Ma in realtà, 'B' è stato rimosso e 'C' è rimasto lo stesso!
 *    Questo causa:
 *    - Stato degli input perso (se ci sono input controllati)
 *    - Focus perso su elementi
 *    - Animazioni rotte
 *    - Comportamento inatteso
 * 
 * 2. Generazione ID univoci:
 *    Per generare ID univoci, puoi usare:
 *    
 *    // Opzione 1: Date.now() (univoco in un breve periodo)
 *    const id = Date.now();
 *    
 *    // Opzione 2: Math.random() (poco probabile collisioni, ma possibile)
 *    const id = Math.random().toString(36).substring(2);
 *    
 *    // Opzione 3: crypto.randomUUID() (migliore, ma non supportato in IE)
 *    const id = crypto.randomUUID();
 *    
 *    // Opzione 4: Librerie come uuid, nanoid
 *    import { v4 as uuidv4 } from 'uuid';
 *    const id = uuidv4();
 *    
 *    // Opzione 5: Incrementale (solo se sei sicuro che gli elementi non verranno riorganizzati)
 *    let nextId = 0;
 *    const id = nextId++;
 * 
 * 3. Operazioni complesse (drag & drop):
 *    Per operazioni complesse come drag & drop, considera:
 *    
 *    a) Librerie specializzate:
 *       - react-dnd
 *       - react-beautiful-dnd
 *       - dnd-kit
 *    
 *    b) Custom implementation:
 *       const handleDragEnd = (result) => {
 *         if (!result.destination) return;
 *         
 *         const items = [...todos];
 *         const [reorderedItem] = items.splice(result.source.index, 1);
 *         items.splice(result.destination.index, 0, reorderedItem);
 *         
 *         setTodos(items);
 *       };
 * 
 * 4. Performance con liste lunghe:
 *    Per liste molto lunghe (1000+ elementi), considera:
 *    
 *    a) Virtualizzazione:
 *       - react-window
 *       - react-virtualized
 *       - @tanstack/react-virtual
 *    
 *    b) Memoizzazione:
 *       - React.memo per componenti di lista
 *       - useMemo per calcoli costosi
 *       - useCallback per funzioni handler
 *    
 *    c) Paginazione:
 *       - Dividi la lista in pagine
 *       - Carica solo gli elementi visibili
 *    
 *    d) Infinite scroll:
 *       - Carica elementi man mano che l'utente scorre
 */
