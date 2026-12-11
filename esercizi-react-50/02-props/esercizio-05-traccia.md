# Esercizio 05: Passaggio Props

## Spiegazione dell'argomento

### Cos'è Props
**Props** (abbreviazione di **Properties**) sono il **meccanismo principale** per passare dati da un componente **padre** a un componente **figlio** in React. Sono **sola lettura** (immutable) e non possono essere modificate direttamente dal componente figlio.

```jsx
// Componente padre
function Parent() {
  const message = "Hello from Parent";
  return <Child message={message} />;
}

// Componente figlio
function Child({ message }) {
  return <p>{message}</p>; // Usa la prop message
}
```

### A cosa serve e perché si usa
Le props servono a:
- **Passare dati** da padre a figlio in modo dichiarativo
- **Configurare** i componenti figli con dati diversi
- **Mantenere l'isolamento** tra componenti
- **Rendere i componenti riutilizzabili** (possono ricevere dati diversi)
- **Evitare la duplicazione di codice**

Rispetto ad altri approcci:
- **JavaScript vanilla**: Dovresti usare attributi data- o querySelector per trovare elementi
- **jQuery**: Dovresti usare attr() o data() per passare dati
- **Angular**: Usa @Input() decorator per proprietà simili

### Quando usarlo / Best practice
- **Quando**: Usa props ogni volta che devi passare dati da padre a figlio
- **Best Practice**:
  - **Nomi descrittivi**: usa nomi chiari per le props (es. `user`, `items`, `isActive`)
  - **Props come oggetto**: la prop `props` è un oggetto con tutte le props
  - **Destrutturazione**: estrai le props all'inizio della funzione
  - **Immutabilità**: non modificare mai direttamente le props
  - **Default props**: fornire valori predefiniti per props opzionali
  - **Prop types**: validare il tipo delle props (con PropTypes o TypeScript)
  - **Non eccedere**: se passi troppe props, considera di usare Context o state management

## Flusso dei Dati in React

React usa un **flusso di dati unidirezionale** (unidirectional data flow):
```
Padre → Figlio (attraverso props)
```

Questo significa:
- I dati fluiscono **solo da padre a figlio**
- I figli **non possono modificare** direttamente le props
- Se un figlio ha bisogno di modificare dati, deve chiamare una funzione passata come prop dal padre

```jsx
// Pattern corretto: padre gestisce lo stato, figlio riceve callback
function Parent() {
  const [count, setCount] = useState(0);
  
  const handleIncrement = () => setCount(count + 1);
  
  return <Child count={count} onIncrement={handleIncrement} />;
}

function Child({ count, onIncrement }) {
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={onIncrement}>Increment</button>
    </div>
  );
}
```

## Traccia dell'Esercizio

Crea un sistema di componenti per visualizzare informazioni su un prodotto in un e-commerce.

### Requisiti:
1. Crea un componente `Product` che visualizzi le informazioni di un singolo prodotto
2. Crea un componente `ProductList` che visualizzi una lista di prodotti
3. Il componente `Product` deve ricevere queste props:
   - `name` (stringa): nome del prodotto
   - `price` (numero): prezzo del prodotto
   - `description` (stringa): descrizione del prodotto
   - `inStock` (booleano): se il prodotto è disponibile
   - `rating` (numero, 1-5): valutazione del prodotto
4. Il componente `ProductList` deve:
   - Ricevere un array di prodotti come prop
   - Renderizzare un `Product` per ogni prodotto nell'array
   - Passare tutte le props necessarie a ogni `Product`

### Suggerimenti:
- Usa `map()` per iterare sull'array di prodotti
- Non dimenticare la prop `key` quando renderizzi liste
- Usa la destrutturazione per estrarre le props nel componente `Product`
- Formatta il prezzo con 2 decimali (es. `price.toFixed(2)`)

### Esempio di struttura dati:
```jsx
const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 1299.99,
    description: "Latest iPhone with advanced features",
    inStock: true,
    rating: 5
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    price: 1099.99,
    description: "Flagship Android smartphone",
    inStock: true,
    rating: 4
  },
  // ... altri prodotti
];
```

### Domande di riflessione:
1. Perché le props sono sola lettura?
2. Qual è il vantaggio del flusso dati unidirezionale?
3. Come gestire il passaggio di dati tra componenti non direttamente collegati (es. zio-nipote)?
4. Cosa succede se passi una funzione come prop?
