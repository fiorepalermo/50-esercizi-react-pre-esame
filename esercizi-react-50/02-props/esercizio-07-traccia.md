# Esercizio 07: Props Children

## Spiegazione dell'argomento

### Cos'è Props Children
**`children`** è una **prop speciale** in React che rappresenta il **contenuto** passato tra il tag di apertura e chiusura di un componente. È il modo principale per implementare la **composizione** in React.

```jsx
// Passaggio children
function App() {
  return (
    <Card>
      <h2>Hello World</h2>
      <p>This is the content</p>
    </Card>
  );
}

// Accesso children nel componente Card
function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}
```

### A cosa serve e perché si usa
`children` serve a:
- **Comporre componenti** in modo flessibile e riutilizzabile
- **Creare wrapper** che avvolgono contenuto arbitrario
- **Implementare layout** (es. card, modal, tabs)
- **Creare componenti di ordine superiore** (HOC)
- **Mantenere la separazione** tra struttura e contenuto

Rispetto ad altre approccio:
- **Props normali**: Devi definire esplicitamente ogni prop, meno flessibile
- **Slot (Vue)**: Simile concettualmente, ma React usa children per lo stesso scopo
- **innerHTML (HTML)**: Non sicuro (XSS), non reattivo, senza typing

### Quando usarlo / Best practice
- **Quando**: Usa `children` quando vuoi creare componenti che avvolgono o compongono contenuto
- **Best Practice**:
  - Usa `children` per il contenuto principale
  - Usa altre props per opzioni e configurazione
  - Puoi combinare `children` con altre props
  - Usa `React.Children` API per manipolazioni avanzate
  - Considera `render props` per logica complessa

## Accesso a Children

Puoi accedere a `children` in diversi modi:

### 1. Come Prop
```jsx
function Card({ children }) {
  return <div>{children}</div>;
}
```

### 2. Tramite `props.children`
```jsx
function Card(props) {
  return <div>{props.children}</div>;
}
```

### 3. Con `React.Children` API
```jsx
import { Children, cloneElement } from 'react';

function List({ children }) {
  return (
    <ul>
      {Children.map(children, child => (
        <li>{cloneElement(child, { className: 'list-item' })}</li>
      ))}
    </ul>
  );
}
```

## Tipi di Children

`children` può essere di diversi tipi:

### 1. Stringa
```jsx
<Card>Hello World</Card>
```

### 2. Elemento/Componenti
```jsx
<Card><h2>Title</h2></Card>
```

### 3. Multipli Children
```jsx
<Card>
  <h2>Title</h2>
  <p>Content</p>
</Card>
```

### 4. Funzione (Render Props)
```jsx
<Card>
  {({ onClick }) => <button onClick={onClick}>Click</button>}
</Card>
```

## Traccia dell'Esercizio

Crea un sistema di componenti per visualizzare **card** con contenuto variabile usando `children`.

### Requisiti:
1. Crea un componente `Card` che accetti `children` e lo renderizzi in un contenitore stilizzato
2. Crea un componente `CardHeader` che visualizzi un titolo nella parte superiore della card
3. Crea un componente `CardBody` che visualizzi il contenuto principale
4. Crea un componente `CardFooter` che visualizzi contenuto nella parte inferiore
5. Usa la **composizione** per creare diverse card con contenuto variabile
6. Ogni card dovrebbe avere:
   - Un header con titolo
   - Un body con contenuto
   - Un footer con informazioni aggiuntive

### Suggerimenti:
- Usa `children` per il contenuto principale dei componenti
- Usa altre props per configurare lo stile (es. `title`, `color`, `size`)
- Applica stili inline o classi CSS per distinguere le sezioni
- Crea un componente `App` che mostri diverse card di esempio

### Esempio di struttura:
```jsx
<Card>
  <CardHeader title="Product Info" />
  <CardBody>
    <p>This is the product description</p>
  </CardBody>
  <CardFooter>
    <button>Buy Now</button>
  </CardFooter>
</Card>
```

### Domande di riflessione:
1. Qual è la differenza tra `children` e altre props?
2. Perché `children` è considerata una "prop speciale"?
3. Come gestire il caso in cui `children` potrebbe essere undefined?
4. Quali sono i vantaggi della composizione rispetto all'eredità?
5. Quando usare `React.Children` API invece di accedere direttamente a `children`?
