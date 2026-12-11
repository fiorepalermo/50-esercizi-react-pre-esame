# Esercizio 47: addToCart

## Spiegazione dell'argomento

### Cos'è addToCart
`addToCart(product)` aggiunge un prodotto al carrello: se non esiste, crea l'item con quantity 1; se esiste già, **incrementa la quantità** invece di duplicare la riga.

### A cosa serve e perché si usa
È il cuore del flusso e-commerce ("Aggiungi al carrello"). La logica find-then-update evita righe duplicate: un carrello con lo stesso prodotto due volte confonderebbe totali e checkout.

### Quando usarlo / Best practice
- Cerca prima con `.find()`, poi aggiorna con `.map()` o aggiungi con spread
- Sempre forma funzionale `setItems(prev => ...)`
- Feedback utente: badge quantità sulla card, non solo alert

## Traccia dell'Esercizio

Implementa il flusso completo: lista prodotti, pulsante "Add to Cart" su ogni card, quantità già nel carrello mostrata sulla card.

### Requisiti:
1. addToCart con gestione prodotto già presente
2. Card prodotto con quantità corrente nel carrello (se presente)
3. Lista carrello aggiornata in tempo reale

### Domande di riflessione:
1. Perché find+map invece di push?
2. Come mostrare feedback visivo dell'aggiunta?
