# Esercizio 28: useEffect Basics

## Spiegazione dell'argomento

### Cos'è useEffect
**useEffect** è l'Hook per eseguire **side effects** (effetti collaterali) nei componenti funzionali: operazioni che avvengono fuori dal flusso di rendering, come fetch di dati, subscription, timer, manipolazione del DOM o aggiornamento del document title.

```jsx
useEffect(() => {
  // side effect
}, [dipendenze]);
```

### A cosa serve e perché si usa
Il corpo del componente deve essere **puro**: stesso input → stesso output, niente effetti collaterali (verrebbero eseguiti a ogni render in modo imprevedibile). useEffect li sposta DOPO il render, in modo controllato e ripetibile. Sostituisce componentDidMount, componentDidUpdate e componentWillUnmount delle classi.

### Quando usarlo / Best practice
- Fetch di dati, timer/interval, subscriptions, sincronizzazione con sistemi esterni
- NON usarlo per calcoli derivabili (li calcoli direttamente nel render)
- L'array delle dipendenze controlla quando l'effetto si riesegue

## Traccia dell'Esercizio

Crea un componente che usi useEffect per: aggiornare il document title con un contatore e loggare ogni render.

### Requisiti:
1. useEffect senza dipendenze (dopo ogni render)
2. Aggiorna document.title con il valore del contatore
3. Logga quando l'effetto viene eseguito

### Domande di riflessione:
1. Perché gli effetti vengono eseguiti DOPO il render?
2. Qual è la differenza con i lifecycle methods delle classi?
