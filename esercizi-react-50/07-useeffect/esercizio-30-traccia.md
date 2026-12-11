# Esercizio 30: useEffect Cleanup

## Spiegazione dell'argomento

### Cos'è la Cleanup Function
La funzione **restituita** da useEffect è la cleanup function: React la esegue **prima di rieseguire l'effetto** e **allo smontaggio** del componente.

```jsx
useEffect(() => {
  const timer = setInterval(...);
  return () => clearInterval(timer); // cleanup
}, [deps]);
```

### A cosa serve e perché si usa
Evita **memory leak** e comportamenti fantasma: timer che continuano a girare, subscriptions a eventi non più necessarie, aggiornamenti di stato su componenti smontati. Senza cleanup, un setInterval continuerebbe a esistere anche dopo la rimozione del componente.

### Quando usarlo / Best practice
- SEMPRE con: setInterval/setTimeout, addEventListener, subscriptions (WebSocket), AbortController per fetch
- Il cleanup deve rilasciare esattamente ciò che l'effetto ha creato
- Con dipendenze: cleanup gira anche prima di ogni re-esecuzione (chiude il vecchio effetto)

## Traccia dell'Esercizio

Crea un componente con un timer (setInterval) che pulisce correttamente le risorse, e un componente figlio montabile/smontabile per osservare il ciclo di vita.

### Requisiti:
1. setInterval che incrementa un contatore ogni secondo
2. Cleanup con clearInterval
3. Pulsante per montare/smontare il componente con il timer
4. Log in console per mount, tick e cleanup

### Domande di riflessione:
1. Cosa succede senza cleanup con setInterval?
2. Quando gira il cleanup oltre allo smontaggio?
