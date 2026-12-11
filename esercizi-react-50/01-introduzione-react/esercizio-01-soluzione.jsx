/**
 * Esercizio 01: Hello World in React
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è React:
 * React è una libreria JavaScript dichiarativa per costruire interfacce utente (UI).
 * È stata sviluppata da Facebook e permette di creare componenti riutilizzabili che 
 * gestiscono il proprio stato e rendering. React introduce un approccio dichiarativo:
 * dichiari COSA vuoi che il DOM mostri, non COME aggiornarlo.
 * 
 * A cosa serve e perché si usa:
 * React risolve il problema della gestione manuale del DOM in applicazioni complesse.
 * In JavaScript vanilla, devi identificare manualmente quali parti del DOM aggiornare
 * quando lo stato cambia. React si occupa automaticamente di aggiornare il DOM in modo
 * efficiente attraverso il Virtual DOM, rendendo il codice più semplice, mantenibile
 * e performante.
 * 
 * Quando usarlo / Best practice:
 * - Usa React per applicazioni con UI complesse e dinamiche
 * - Usa React per Single Page Applications (SPA)
 * - Usa React quando hai bisogno di aggiornamenti frequenti del DOM
 * - Best Practice: Usa componenti piccoli e focalizzati, mantieni lo stato locale,
 *   usa props per comunicare tra componenti, evita manipolazione diretta del DOM
 * 
 * Virtual DOM:
 * È una rappresentazione in memoria del DOM reale. Quando lo stato cambia, React
 * crea un nuovo Virtual DOM, lo confronta con quello precedente, calcola le differenze
 * e applica solo le modifiche necessarie al DOM reale, rendendo gli aggiornamenti
 * molto efficienti.
 * 
 * JSX:
 * È un'estensione sintattica che permette di scrivere HTML-like in JavaScript.
 * Non è HTML, ma viene transpilato in chiamate a React.createElement().
 */

import React from 'react';

/**
 * Componente HelloWorld - Visualizza un semplice messaggio "Hello, World!"
 * Questo è il primo esempio di componente React funzionale.
 * Un componente funzionale è una funzione che restituisce JSX.
 */
function HelloWorld() {
  // Il componente restituisce un elemento JSX
  // JSX viene transpilato in React.createElement('h1', null, 'Hello, World!')
  return (
    <h1>Hello, World!</h1>
  );
}

// Esportazione default del componente per permetterne l'import in altri file
// Questo permette di usare: import HelloWorld from './HelloWorld';
export default HelloWorld;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Perché importare React?
 *    In React 17 e versioni precedenti, JSX viene transpilato in React.createElement,
 *    quindi React deve essere in scope. In React 18+ con la nuova JSX Transform,
 *    non è strettamente necessario, ma è buona prassi mantenerlo per retrocompatibilità.
 * 
 * 2. Differenza tra componente e elemento:
 *    - Un COMPONENTE è una funzione (o classe) che definisce COME appare una parte dell'UI
 *    - Un ELEMENTO è un oggetto che DESCRIVE cosa vuoi vedere a schermo (oggetto React)
 *    - JSX è solo una sintassi semplificata per creare elementi React
 * 
 * 3. Come React converte JSX in DOM:
 *    JSX -> React.createElement() -> Elemento React -> Virtual DOM -> DOM Reale
 *    Questo processo avviene automaticamente grazie al work di Babel o altri transpiler.
 */
