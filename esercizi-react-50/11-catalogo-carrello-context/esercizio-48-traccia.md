# Esercizio 48: removeFromCart e updateQuantity

## Spiegazione dell'argomento

### Cos'è removeFromCart / updateQuantity
**removeFromCart(id)** elimina completamente la riga dal carrello (`.filter()`). **updateQuantity(id, qty)** cambia la quantità (`.map()` + spread); a 0 rimuove l'item.

### A cosa serve e perché si usa
L'utente deve poter correggere il carrello: quantità sbagliata o prodotto non voluto. updateQuantity con rimozione automatica a 0 evita righe con quantity 0 (incoerenti per i totali).

### Quando usarlo / Best practice
- filter per rimuovere, map+spread per aggiornare: sempre immutabile
- Valida la quantità (intero positivo, clamp a 1 se input manuale)
- Bottoni +/- per quantità: UX più sicura dell'input libero

## Traccia dell'Esercizio

Estendi il carrello con: pulsante Rimuovi per ogni riga, bottoni +/- per la quantità, rimozione automatica a quantity 0.

### Requisiti:
1. removeFromCart completo
2. updateQuantity con rimozione a 0
3. UI carrello con +/- e Remove

### Domande di riflessione:
1. Perché quantity 0 = rimozione?
2. Input numerico libero vs bottoni: pro e contro?
