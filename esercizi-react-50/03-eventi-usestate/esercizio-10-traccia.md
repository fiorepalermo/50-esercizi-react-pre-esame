# Esercizio 10: useState Hook

## Spiegazione dell'argomento

### Cos'è useState
**`useState`** è un **Hook** di React che permette di **aggiungere stato locale** a componenti funzionali. È il modo moderno e preferito per gestire lo stato in React (rispetto a `this.state` nei componenti class-based).

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

### A cosa serve e perché si usa
`useState` serve a:
- **Aggiungere stato locale** a componenti funzionali
- **Rendere i componenti reattivi**: aggiornamento automatico dell'UI quando lo stato cambia
- **Semplificare la gestione dello stato** rispetto ai componenti class-based
- **Mantenere lo stato** tra diversi render del componente
- **Separare la logica** dello stato dalla presentazione

Rispetto ad altri approcci:
- **Componenti class-based**: `this.state` e `this.setState()` sono più verbosi
- **JavaScript vanilla**: Devi gestire manualmente il DOM e gli aggiornamenti
- **Librerie esterne**: Per stato globale, ma useState è perfetto per stato locale

### Quando usarlo / Best practice
- **Quando**: Usa `useState` ogni volta che hai bisogno di stato locale in un componente funzionale
- **Best Practice**:
  - **Inizializzazione**: Usa il valore iniziale come argomento a `useState`
  - **Funzioni di aggiornamento**: Usa la forma funzionale per aggiornamenti basati sullo stato precedente
  - **Stato complesso**: Puoi usare oggetti o array come stato
  - **Multiple state**: Usa più chiamate a `useState` per stati logicamente separati
  - **Nomi descrittivi**: Usa nomi chiari per variabili di stato e funzioni di aggiornamento
  - **Immutabilità**: Non modificare mai direttamente lo stato (sempre tramite la funzione di aggiornamento)

## Sintassi useState

### 1. Dichiarazione Base
```jsx
const [state, setState] = useState(initialState);
```

- **`state`**: il valore corrente dello stato
- **`setState`**: la funzione per aggiornare lo stato
- **`initialState`**: il valore iniziale dello stato (può essere qualsiasi tipo: number, string, object, array, function)

### 2. Tipi di Stato
```jsx
// Numero
const [count, setCount] = useState(0);

// Stringa
const [name, setName] = useState('');

// Booleano
const [isActive, setIsActive] = useState(false);

// Oggetto
const [user, setUser] = useState({ name: '', age: 0 });

// Array
const [items, setItems] = useState([]);

// Funzione (per inizializzazione costosa)
const [data, setData] = useState(() => fetchData());
```

### 3. Aggiornamento Stato
```jsx
// Aggiornamento diretto
setCount(5);

// Aggiornamento basato sullo stato precedente
setCount(prevCount => prevCount + 1);

// Aggiornamento oggetti (immutabilità!)
setUser(prevUser => ({ ...prevUser, name: 'New Name' }));

// Aggiornamento array
setItems(prevItems => [...prevItems, newItem]);
```

## Flusso di useState

Quando chiami `setState`:
1. React **schedule** un re-render del componente
2. React **aggiorna** il valore dello stato
3. React **esegue** un nuovo render del componente
4. Il componente riceve il **nuovo valore** dello stato
5. L'UI viene **aggiornata** automaticamente

```
Initial render → useState(0) → count = 0
User clicks button → setCount(1) → Schedule re-render
Re-render → count = 1 → UI shows 1
User clicks again → setCount(2) → Schedule re-render
Re-render → count = 2 → UI shows 2
```

## Traccia dell'Esercizio

Crea un componente `Counter` che implementi un contatore con diverse funzionalità usando `useState`.

### Requisiti:
1. Crea un componente `Counter` che gestisca un contatore numerico
2. Usa `useState` per gestire il valore del contatore (inizializzato a 0)
3. Implementa questi controlli:
   - Pulsante per **incrementare** il contatore di 1
   - Pulsante per **decrementare** il contatore di 1
   - Pulsante per **azzerare** il contatore
   - Pulsante per **doppiare** il valore del contatore
   - Input di testo per impostare un valore specifico
4. Mostra il valore corrente del contatore in modo ben visibile
5. Mostra anche il **precedente valore** del contatore (prima dell'ultimo aggiornamento)

### Suggerimenti:
- Usa la forma funzionale per gli aggiornamenti che dipendono dallo stato precedente
- Usa `useState` anche per memorizzare il valore precedente
- Usa `useEffect` per aggiornare il valore precedente quando il contatore cambia
- Formatta il contatore con stili visivi (es. colore diverso per valori positivi/negativi)

### Esempio di struttura:
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  
  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      {/* ... altri controlli ... */}
    </div>
  );
}
```

### Domande di riflessione:
1. Perché non dovresti modificare direttamente lo stato (es. `count = count + 1`)?
2. Qual è la differenza tra `setCount(5)` e `setCount(prev => prev + 1)`?
3. Come funziona l'aggiornamento batch di useState?
4. Perché React non aggiorna immediatamente lo stato quando chiami `setState`?
5. Quando usare la forma funzionale vs la forma diretta per `setState`?
