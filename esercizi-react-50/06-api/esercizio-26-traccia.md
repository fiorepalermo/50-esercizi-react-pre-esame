# Esercizio 26: Async/Await

## Spiegazione dell'argomento

### Cos'è Async/Await
**async/await** è la sintassi moderna per lavorare con le Promise: `async` dichiara una funzione asincrona, `await` sospende l'esecuzione finché la Promise non si risolve, rendendo il codice asincrono leggibile come codice sincrono.

```jsx
async function fetchData() {
  try {
    const res = await fetch(url);
    const data = await res.json();
  } catch (err) { ... }
}
```

### A cosa serve e perché si usa
Elimina il "callback hell" e le catene di `.then()`. Con try/catch gli errori si gestiscono come nel codice sincrono. Indispensabile per sequenze di chiamate (chiamata B dipende da A) e per leggibilità.

### Quando usarlo / Best practice
- Preferiscilo a .then() per leggibilità
- Avvolgi sempre in try/catch per gli errori
- In useEffect, dichiara una funzione async interna (l'effetto stesso non può essere async)

## Traccia dell'Esercizio

Riscrivi il fetch degli utenti usando async/await con try/catch, includendo una seconda chiamata dipendente (post del primo utente).

### Requisiti:
1. Funzione async con try/catch/finally
2. Due chiamate in sequenza (utenti, poi post del primo utente)
3. Gestione degli stati loading/error/data

### Domande di riflessione:
1. Perché useEffect non può essere async direttamente?
2. Come eseguire chiamate in parallelo? (Promise.all)
