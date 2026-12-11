# Esercizio 12: useState con Array

## Spiegazione dell'argomento

### Cos'è useState con Array
Quando si usa `useState` con **array**, il valore dello stato è un array JavaScript. Questo permette di gestire **collezioni di dati** come liste, elenchi, o qualsiasi insieme ordinato.

```jsx
import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false }
  ]);
  
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

### A cosa serve e perché si usa
`useState` con array serve a:
- **Gestire liste dinamiche** di elementi
- **Mantenere ordine** degli elementi
- **Aggiungere, rimuovere, modificare** elementi
- **Filtrare e ordinare** collezioni
- **Creare UI dinamiche** basate su dati

Rispetto ad altri approcci:
- **useState separati**: Difficile gestire liste dinamicamente
- **Stato globale**: Eccessivo per semplici liste
- **JavaScript vanilla**: Devi gestire manualmente il DOM

### Quando usarlo / Best practice
- **Quando**: Usa useState con array quando hai bisogno di gestire **collezioni dinamiche**
- **Best Practice**:
  - **Immutabilità**: Non modificare mai direttamente l'array (usa sempre spread operator o metodi immutabili)
  - **Key prop**: Usa sempre una prop `key` univoca quando renderizzi liste
  - **ID univoci**: Usa ID univoci per ogni elemento (non index!)
  - **Metodi immutabili**: Usa metodi come `map`, `filter`, `concat`, `slice`
  - **Aggiornamenti efficienti**: Minimizza le operazioni di copia
  - **Nomi descrittivi**: Usa nomi chiari per l'array e gli elementi

## Immutabilità degli Array

**IMPORTANTE**: Come per gli oggetti, **gli array devono essere trattati come immutabili** in React.

```jsx
// ❌ SBAGLIATO - Modifica diretta dell'array
function TodoList() {
  const [todos, setTodos] = useState([{ id: 1, text: 'Learn React' }]);
  
  const addTodo = () => {
    todos.push({ id: 2, text: 'New Todo' }); // NON FARE!
    setTodos(todos); // Stesso array, React non rileva cambiamento
  };
}
```

```jsx
// ✅ CORRETTO - Creazione nuovo array
function TodoList() {
  const [todos, setTodos] = useState([{ id: 1, text: 'Learn React' }]);
  
  const addTodo = () => {
    setTodos(prev => [...prev, { id: 2, text: 'New Todo' }]);
  };
}
```

## Pattern di Aggiornamento Array

### 1. Aggiungere un Elemento
```jsx
// In fondo
setTodos(prev => [...prev, newTodo]);

// All'inizio
setTodos(prev => [newTodo, ...prev]);

// In una posizione specifica
setTodos(prev => [
  ...prev.slice(0, index),
  newTodo,
  ...prev.slice(index)
]);
```

### 2. Rimuovere un Elemento
```jsx
// Per ID
setTodos(prev => prev.filter(todo => todo.id !== id));

// Per indice
setTodos(prev => prev.filter((_, index) => index !== removeIndex));
```

### 3. Aggiornare un Elemento
```jsx
// Per ID
setTodos(prev => 
  prev.map(todo => 
    todo.id === id ? { ...todo, completed: true } : todo
  )
);

// Per indice
setTodos(prev => 
  prev.map((todo, index) => 
    index === updateIndex ? { ...todo, text: newText } : todo
  )
);
```

### 4. Ordinare Array
```jsx
// Ordine crescente per proprietà
setTodos(prev => [...prev].sort((a, b) => a.text.localeCompare(b.text)));

// Ordine decrescente
setTodos(prev => [...prev].sort((a, b) => b.text.localeCompare(a.text)));
```

### 5. Filtrare Array
```jsx
// Filtra per proprietà
setTodos(prev => prev.filter(todo => todo.completed));

// Ricerca testuale
setTodos(prev => 
  prev.filter(todo => 
    todo.text.toLowerCase().includes(query.toLowerCase())
  )
);
```

## Traccia dell'Esercizio

Crea un componente `TodoList` che gestisca una lista di task usando `useState` con un array.

### Requisiti:
1. Crea un componente `TodoList` che gestisca lo stato di una lista di todo
2. Ogni todo deve avere:
   - `id` (numero): identificatore univoco
   - `text` (stringa): testo del todo
   - `completed` (booleano): se il todo è completato
   - `createdAt` (stringa): data di creazione
3. Implementa funzionalità per:
   - Aggiungere un nuovo todo (da input testuale)
   - Contrassegnare un todo come completato
   - Rimuovere un todo
   - Rimuovere tutti i todo completati
   - Togglare il completamento di tutti i todo
4. Mostra il numero totale di todo e il numero di todo completati
5. Usa **solo un useState** per l'array dei todo

### Suggerimenti:
- Usa `Date.now()` o `crypto.randomUUID()` per generare ID univoci
- Usa lo spread operator per mantenere l'immutabilità
- Usa il metodo `map` per aggiornare elementi specifici
- Usa il metodo `filter` per rimuovere elementi
- Non usare mai l'indice come key per elementi in una lista

### Esempio di struttura:
```jsx
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  
  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos(prev => [
        ...prev,
        {
          id: Date.now(),
          text: inputValue.trim(),
          completed: false,
          createdAt: new Date().toISOString()
        }
      ]);
      setInputValue('');
    }
  };
  
  return (
    <div>
      <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
}
```

### Domande di riflessione:
1. Perché non usare l'indice come key quando renderizzi una lista?
2. Qual è il problema con il metodo `push` per aggiungere elementi a un array stato?
3. Come gestire operazioni complesse su array (es. drag & drop)?
4. Quando è meglio usare useReducer invece di useState per array?
5. Come ottimizzare le performance con liste lunghe?
