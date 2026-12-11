# Esercizio 02: Componenti Funzionali

## Spiegazione dell'argomento

### Cos'è un Componente Funzionale
Un **componente funzionale** è una funzione JavaScript che restituisce elementi React (JSX). È il modo moderno e preferito per creare componenti in React (rispetto ai componenti class-based).

```jsx
// Componente funzionale
function MyComponent() {
  return <div>Hello</div>;
}

// Componente class-based (vecchio stile)
class MyComponent extends React.Component {
  render() {
    return <div>Hello</div>;
  }
}
```

### A cosa serve e perché si usa
I componenti funzionali servono per:
- **Scomporre l'UI** in parti riutilizzabili e indipendenti
- **Separare le responsabilità**: ogni componente gestisce una parte specifica dell'interfaccia
- **Rendere il codice più mantenibile**: componenti piccoli sono più facili da testare e debuggare
- **Favorire la riutilizzabilità**: componenti ben progettati possono essere usati in più parti dell'applicazione

Rispetto ai componenti class-based, i componenti funzionali sono:
- Più semplici e concisi
- Più facili da leggere e testare
- Più performanti (leggermente)
- Compatibili con gli Hook (introduzione di React 16.8)

### Quando usarlo / Best practice
- **Quando**: Usa componenti funzionali per la maggior parte dei componenti nella tua applicazione
- **Best Practice**:
  - Ogni componente dovrebbe avere una **singola responsabilità** (Single Responsibility Principle)
  - I componenti dovrebbero essere **piccoli e focalizzati**
  - Usa nomi descrittivi per i componenti (es. `UserCard`, `NavigationBar`)
  - Mantieni la logica di business separata dalla presentazione
  - Usa props per configurare e personalizzare i componenti

## Composizione Componenti

Un principio fondamentale in React è la **composizione**. Invece di ereditare (come in OOP), i componenti React vengono **composti** insieme per creare UI complesse.

```jsx
// Componendo componenti semplici per creare UI complesse
function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}
```

## Traccia dell'Esercizio

Crea una semplice applicazione React compostada più componenti funzionali:
- `Header`: mostra un titolo "My React App"
- `MainContent`: mostra un paragrafo "Welcome to my React application!"
- `Footer`: mostra un testo "© 2024 My App"
- `App`: componente principale che compone gli altri tre componenti

### Requisiti:
1. Crea 4 componenti funzionali separati in file distinti (o nello stesso file per questo esercizio)
2. Ogni componente deve restituire il proprio JSX
3. Il componente `App` deve includere e comporre gli altri tre componenti
4. Usa la sintassi JSX per tutti i componenti

### Suggerimenti:
- Usa `export default` per ogni componente
- Puoi creare tutti i componenti nello stesso file per semplicità
- Assicurati che ogni componente sia una funzione che restituisce JSX

### Struttura suggerita:
```jsx
// App.jsx
import React from 'react';
import Header from './Header';
import MainContent from './MainContent';
import Footer from './Footer';

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

export default App;
```

### Domande di riflessione:
1. Qual è il vantaggio di scomporre l'UI in componenti piccoli?
2. Come decidi quando un componente è "troppo grande" e deve essere scomposto?
3. Qual è la differenza tra composizione e ereditarietà in React?
