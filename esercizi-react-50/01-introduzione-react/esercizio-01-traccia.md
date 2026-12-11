# Esercizio 01: Hello World in React

## Spiegazione dell'argomento

### Cos'è React
React è una **libreria JavaScript dichiarativa, efficiente e flessibile** per costruire interfacce utente (UI). È stata sviluppata da Facebook e rilasciata come open source nel 2013. React permette di creare **componenti riutilizzabili** che gestiscono il proprio stato e il proprio rendering, rendendo lo sviluppo di applicazioni complesse più semplice e mantenibile.

### A cosa serve e perché si usa
React risolve il problema della **gestione manuale del DOM** in applicazioni complesse. In JavaScript vanilla, quando lo stato dell'applicazione cambia, è necessario identificare manualmente quali parti del DOM devono essere aggiornate e come. Questo porta a:
- Codice difficile da mantenere
- Performance scadenti in applicazioni complesse
- Bug difficili da tracciare

React introduce un **approccio dichiarativo**: invece di dire **come** aggiornare il DOM, dichiari **cosa** vuoi che il DOM mostri in base allo stato attuale. React si occupa automaticamente di aggiornare il DOM in modo efficiente.

### Quando usarlo / Best practice
- **Quando**: Usa React per applicazioni con UI complesse e dinamiche, Single Page Applications (SPA), applicazioni che richiedono aggiornamenti frequenti del DOM
- **Best Practice**:
  - Usa componenti piccoli e focalizzati su una singola responsabilità
  - Mantieni lo stato il più locale possibile
  - Usa props per comunicare tra componenti
  - Evita la manipolazione diretta del DOM

## Virtual DOM

Il **Virtual DOM** è una rappresentazione in memoria del DOM reale. Quando lo stato di un componente cambia:
1. React crea un nuovo Virtual DOM
2. Confronta il nuovo Virtual DOM con quello precedente (diffing algorithm)
3. Calcola la differenza minima necessaria (reconciliation)
4. Applica solo le modifiche necessarie al DOM reale (batch update)

Questo processo rendere React **molto efficiente** anche con applicazioni complesse.

## JSX

**JSX** (JavaScript XML) è un'estensione sintattica per JavaScript che permette di scrivere codice HTML-like all'interno del codice JavaScript. Non è HTML vero e proprio, ma viene transpilato in chiamate a `React.createElement()`.

```jsx
// JSX
const element = <h1>Hello, world!</h1>;

// Equivalente senza JSX
const element = React.createElement('h1', null, 'Hello, world!');
```

## Traccia dell'Esercizio

Crea un componente React che visualizzi il messaggio "Hello, World!" in un element `<h1>`.

### Requisiti:
1. Crea un componente funzionale chiamato `HelloWorld`
2. Il componente deve restituire un elemento `<h1>` con il testo "Hello, World!"
3. Usa la sintassi JSX
4. Esporta il componente in modo che possa essere importato da altri file

### Suggerimenti:
- Un componente funzionale è una funzione che restituisce JSX
- Ricordati di importare React (in React 17+ non è strettamente necessario con la nuova JSX Transform, ma è buona prassi per retrocompatibilità)
- Usa `export default` per esportare il componente

### Esempio di struttura del file:
```jsx
import React from 'react';

function HelloWorld() {
  return (
    // Il tuo JSX qui
  );
}

export default HelloWorld;
```

### Domande di riflessione:
1. Perché React usa JSX invece di stringhe HTML normali?
2. Qual è la differenza tra un componente React e un elemento HTML?
3. Come fa React a convertire JSX in elementi DOM reali?
