/**
 * Esercizio 02: Componenti Funzionali
 * 
 * Spiegazione dell'argomento:
 * 
 * Cos'è un Componente Funzionale:
 * Un componente funzionale è una funzione JavaScript che restituisce elementi React (JSX).
 * È il modo moderno e preferito per creare componenti in React.
 * 
 * A cosa serve e perché si usa:
 * I componenti funzionali servono per scomporre l'UI in parti riutilizzabili e indipendenti.
 * Rispetto ai componenti class-based (vecchio stile), i componenti funzionali sono:
 * - Più semplici e concisi
 * - Più facili da leggere e testare
 * - Più performanti
 * - Compatibili con gli Hook (introdotti in React 16.8)
 * 
 * Quando usarlo / Best practice:
 * - Usa componenti funzionali per la maggior parte dei componenti
 * - Ogni componente dovrebbe avere una singola responsabilità
 * - I componenti dovrebbero essere piccoli e focalizzati
 * - Usa nomi descrittivi per i componenti
 * - Usa props per configurare e personalizzare i componenti
 * 
 * Composizione Componenti:
 * In React, invece di ereditare (come in OOP), i componenti vengono COMPOSTI insieme.
 * Questo permette di creare UI complesse da componenti semplici, favorendo la riutilizzabilità
 * e la manutenibilità del codice.
 */

import React from 'react';

/**
 * Componente Header - Mostra il titolo dell'applicazione
 * Responsabilità: Visualizzare il titolo principale
 */
function Header() {
  return (
    <header>
      <h1>My React App</h1>
    </header>
  );
}

/**
 * Componente MainContent - Mostra il contenuto principale
 * Responsabilità: Visualizzare il messaggio di benvenuto
 */
function MainContent() {
  return (
    <main>
      <p>Welcome to my React application!</p>
    </main>
  );
}

/**
 * Componente Footer - Mostra il footer dell'applicazione
 * Responsabilità: Visualizzare informazioni sul copyright
 */
function Footer() {
  return (
    <footer>
      <p>© 2024 My App</p>
    </footer>
  );
}

/**
 * Componente App - Componente principale che compone tutti gli altri
 * Responsabilità: Comporre i componenti Header, MainContent e Footer
 * 
 * Questo è l'esempio perfetto di COMPOSIZIONE in React:
 * - Ogni componente ha una singola responsabilità
 * - I componenti vengono combinati per creare UI complesse
 * - Il codice è modulare, riutilizzabile e facile da mantenere
 */
function App() {
  return (
    <div className="app">
      {/* Componiamo i tre componenti insieme */}
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

// Esportazione dei componenti
// In un'applicazione reale, ogni componente sarebbe in un file separato
// e verrebbe importato. Per semplicità di questo esercizio, li esportiamo tutti
export { Header, MainContent, Footer };
export default App;

/**
 * NOTE DI APPROFONDIMENTO:
 * 
 * 1. Vantaggi della composizione:
 *    - Ogni componente è indipendente e può essere testato isolatamente
 *    - I componenti possono essere riutilizzati in diversi contesti
 *    - Il codice è più facile da leggere e mantenere
 *    - È più facile capire il flusso dei dati
 * 
 * 2. Quando scomporre un componente:
 *    - Quando il componente diventa troppo grande (più di ~50-100 righe)
 *    - Quando il componente ha più responsabilità
 *    - Quando parti del componente vengono riutilizzate altrove
 *    - Quando la logica diventa troppo complessa
 * 
 * 3. Single Responsibility Principle (SRP):
 *    Ogni componente dovrebbe avere UNA SOLA ragione per cambiare.
 *    Se un componente deve cambiare per più motivi diversi, probabilmente
 *    dovrebbe essere scomposto in componenti più piccoli.
 * 
 * 4. Naming Convention:
 *    - Usa PascalCase per i nomi dei componenti (es. MyComponent)
 *    - Usa nomi descrittivi che indicano cosa il componente fa
 *    - Evita nomi generici come Container, Wrapper, Box
 */
