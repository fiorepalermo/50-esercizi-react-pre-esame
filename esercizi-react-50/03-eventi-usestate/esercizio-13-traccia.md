# Esercizio 13: Eventi e useState

## Spiegazione dell'argomento

### Cos'è la combinazione Eventi + useState
La combinazione di **eventi** e **useState** è il **cuore della reattività** in React. Gli eventi triggerano cambiamenti di stato, che a loro volta causano re-render e aggiornamenti dell'UI.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  const handleClick = () => {
    setCount(count + 1); // Evento → Aggiornamento stato → Re-render
  };
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
}
```

### A cosa serve e perché si usa
La combinazione eventi + useState serve a:
- **Creare interattività**: consentire agli utenti di interagire con l'applicazione
- **Mantenere stato sincronizzato**: UI sempre allineata con lo stato corrente
- **Implementare comportamenti dinamici**: reagire all'input utente
- **Semplificare la logica**: evento → azione → aggiornamento stato → aggiornamento UI
- **Creare UX responsive**: feedback immediato alle azioni utente

Rispetto ad altri approcci:
- **JavaScript vanilla**: Devi gestire manualmente gli aggiornamenti DOM
- **jQuery**: Imperativo, difficile da mantenere in applicazioni complesse
- **Angular**: Due-way data binding può essere meno prevedibile

### Quando usarlo / Best practice
- **Quando**: Usa sempre questa combinazione per gestire interattività in React
- **Best Practice**:
  - **Event handler**: Mantieni gli handler semplici e puri
  - **Single Responsibility**: Ogni handler dovrebbe fare una cosa sola
  - **Immutabilità**: Non modificare mai direttamente lo stato
  - **Prevenzione default**: Usa `e.preventDefault()` quando necessario
  - **Propagation**: Usa `e.stopPropagation()` quando appropriato
  - **Performance**: Non creare handler inutili (usa useCallback se necessario)
  - **Cleanup**: Pulisci eventuali risorse in useEffect

## Flusso Completo

```
1. Utente interagisce con UI → Evento triggerato
2. Event handler eseguito → setState() chiamato
3. React schedule re-render → Nuovo stato calcolato
4. Componente re-renderizza → UI aggiornata
5. Ciclo completo: Evento → Stato → UI
```

## Pattern Comuni

### 1. Contatori
```jsx
const [count, setCount] = useState(0);

<button onClick={() => setCount(c => c + 1)}>+</button>
<button onClick={() => setCount(c => c - 1)}>-</button>
```

### 2. Toggle
```jsx
const [isOn, setIsOn] = useState(false);

<button onClick={() => setIsOn(on => !on)}>
  {isOn ? 'ON' : 'OFF'}
</button>
```

### 3. Form Controlled
```jsx
const [value, setValue] = useState('');

<input 
  type="text" 
  value={value} 
  onChange={(e) => setValue(e.target.value)}
/>
```

### 4. Liste
```jsx
const [items, setItems] = useState([]);

<button onClick={() => setItems(i => [...i, newItem])}>
  Add Item
</button>
```

## Traccia dell'Esercizio

Crea un componente `InteractiveCard` che dimostri varie interazioni combinando eventi e useState.

### Requisiti:
1. Crea un componente `InteractiveCard` che visualizzi una card con varie funzionalità interattive
2. La card deve avere:
   - Un contatore che può essere incrementato/decrementato
   - Un toggle per mostrare/nascondere il contenuto
   - Un campo di testo controllato
   - Un colore che può essere cambiato
   - Un pulsante che esegue tutte le azioni insieme
3. Usa useState per gestire:
   - `count`: il valore del contatore
   - `isExpanded`: se il contenuto è visibile
   - `text`: il valore del campo di testo
   - `color`: il colore della card
4. Mostra un riepilogo di tutte le interazioni compiute
5. Implementa anche la possibilità di resettare tutto allo stato iniziale

### Suggerimenti:
- Usa useState separati per ogni stato indipendente
- Combina più aggiornamenti in un'unica chiamata a setState se dipendono l'uno dall'altro
- Usa la forma funzionale per aggiornamenti basati sullo stato precedente
- Mantieni gli handler brevi e focalizzati

### Domande di riflessione:
1. Perché la combinazione eventi + useState è chiamata "reattiva"?
2. Qual è la differenza tra stato controllato e non controllato?
3. Come gestire eventi che devono essere eseguiti in sequenza?
4. Come ottimizzare le performance con molti event handler?
5. Quando usare useCallback per gli event handler?
