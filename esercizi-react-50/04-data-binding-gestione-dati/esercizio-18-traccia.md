# Esercizio 18: Immutabilità

## Spiegazione dell'argomento

### Cos'è l'Immutabilità
L'**immutabilità** è il principio di non modificare mai direttamente stato e props, ma di creare sempre **nuove copie** con le modifiche. In React, lo stato è trattato come un valore sostituibile, non mutabile.

### A cosa serve e perché si usa
React confronta i riferimenti (`===`) per capire se qualcosa è cambiato. Se muti direttamente un oggetto, il riferimento non cambia e React non rileva l'aggiornamento (no re-render). L'immutabilità rende anche il flusso dati prevedibile e abilita tecn come time-travel debugging.

```jsx
// SBAGLIATO: stessa reference, React non vede il cambiamento
obj.name = 'Jane'; setState(obj);

// CORRETTO: nuova reference
setState({ ...obj, name: 'Jane' });
```

### Quando usarlo / Best practice
- Oggetti: spread operator `{ ...prev, campo: nuovoValore }`
- Array: `[...prev, item]`, `.filter()`, `.map()`, `.concat()`
- Evita `.push()`, `.splice()`, `.sort()` (metodi mutanti) o copia prima con `[...arr]`
- Per strutture profonde annidate, copia ogni livello toccato

## Traccia dell'Esercizio

Crea un componente che dimostri operazioni immutabili su oggetti e array annidati.

### Requisiti:
1. Stato: utente con campo `address` annidato e array `hobbies`
2. Aggiorna il nome (oggetto top-level)
3. Aggiorna la città (oggetto annidato: spread su ogni livello)
4. Aggiunge e rimuove hobby (array)
5. Mostra lo stato corrente in JSON

### Domande di riflessione:
1. Perché React non rileva le mutazioni dirette?
2. Come copiare oggetti annidati correttamente?
3. Quando usare librerie come Immer?
