# Esercizio 14: Data Binding Unidirezionale

## Spiegazione dell'argomento

### Cos'è Data Binding Unidirezionale
**Data Binding Unidirezionale** è il principio fondamentale in React che descrive come i dati fluiscono attraverso i componenti: **sempre da padre a figlio** tramite props. Questo significa che i dati possono essere passati solo in una direzione: dal componente genitore (parent) al componente figlio (child).

```jsx
// Flusso dati unidirezionale
Parent Component → Child Component (tramite props)
```

### A cosa serve e perché si usa
Il data binding unidirezionale serve a:
- **Mantenere il controllo** sui dati al livello appropriato (padre)
- **Rendere l'applicazione prevedibile**: il flusso dati è chiaro e tracciabile
- **Evitare side effects**: non ci sono mutazioni inaspettate dei dati
- **Semplificare il debugging**: sai esattamente da dove vengono i dati
- **Migliorare la manutenibilità**: ogni componente ha una singola fonte di verità

Rispetto ad altri approcci:
- **Two-way data binding** (Angular): Il flusso dati è bidirezionale, che può essere meno prevedibile
- **JavaScript vanilla**: Devi gestire manualmente la sincronizzazione dei dati
- **jQuery**: Imperativo, difficile da tracciare

### Quando usarlo / Best practice
- **Quando**: Usa SEMPE il data binding unidirezionale in React
- **Best Practice**:
  - Passa sempre dati tramite **props**
  - Non usare **variabili globali** o **stato condiviso** per comunicare tra componenti
  - Mantieni il flusso dati **unidirezionale**
  - Non modificare mai direttamente le **props** (sono sola lettura)
  - Se un figlio ha bisogno di modificare dati, usa **callback functions** passate come props

## Esempio di Flusso Dati Unidirezionale

```jsx
// Componente padre (ha lo stato)
function Parent() {
  const [count, setCount] = useState(0);
  
  // Funzione che il figlio può chiamare per richiedere cambiamenti
  const increment = () => setCount(c => c + 1);
  
  // Passa dati e funzioni al figlio
  return <Child count={count} onIncrement={increment} />;
}

// Componente figlio (riceve dati e funzioni)
function Child({ count, onIncrement }) {
  // Può usare i dati, ma NON modificarli direttamente
  // Può chiamare funzioni per richiedere cambiamenti
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={onIncrement}>Increment</button>
    </div>
  );
}
```

## Traccia dell'Esercizio

Crea un sistema di componenti che dimostri il flusso dati unidirezionale in React.

### Requisiti:
1. Crea un componente **CounterDisplay** che mostri un valore numerico
2. Crea un componente **CounterControls** che abbia pulsanti per incrementare/decrementare il contatore
3. Crea un componente **ParentCounter** che:
   - Mantenga lo stato del contatore
   - Passi il valore del contatore a **CounterDisplay**
   - Passi le funzioni di aggiornamento a **CounterControls**
4. Usa solo **props** per comunicare tra componenti
5. Non modificare mai direttamente le props nei componenti figli

### Suggerimenti:
- Usa `useState` per gestire il contatore nel componente padre
- Usa **callback functions** per permettere ai figli di richiedere cambiamenti
- Mantieni i componenti **piccoli e focalizzati**
- Non usare variabili globali

### Domande di riflessione:
1. Perché React usa un flusso dati unidirezionale invece che bidirezionale?
2. Quali sono i vantaggi del data binding unidirezionale?
3. Come gestire la comunicazione bidirezionale in React?
4. Perché le props sono sola lettura?
5. Come gestire dati che devono essere modificati da più componenti?
