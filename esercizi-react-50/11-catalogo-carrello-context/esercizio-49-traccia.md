# Esercizio 49: Calcolo Totali

## Spiegazione dell'argomento

### Cos'è il calcolo dei totali
I totali (n. articoli, prezzo complessivo) si **derivano** dall'array items con `.reduce()`, non si salvano nello stato: ogni render ricalcola valori sempre coerenti con il carrello.

```jsx
const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
```

### A cosa serve e perché si usa
Nello stato duplicato si desincronizzerebbe (dimenticanza di aggiornarlo in una delle 4 azioni). I valori derivati sono impossibili da rendere incoerenti. Riduzione di floating point con toFixed per la visualizzazione.

### Quando usarlo / Best practice
- reduce per aggregare; sempre valore iniziale (0)
- Prezzo totale = somma di price * quantity per riga
- I totali si espongono dal Provider (già calcolati) o si calcolano nel consumer

## Traccia dell'Esercizio

Aggiungi al CartContext i totali calcolati (totalItems, totalPrice) e mostrali in header e nel riepilogo carrello, con la Clean Checkout bar.

### Requisiti:
1. totalItems e totalPrice derivati con reduce
2. Totali nel value del Provider (memoizzati)
3. Riepilogo riga per riga + totale generale
4. Formattazione a 2 decimali

### Domande di riflessione:
1. Perché i totali non sono nello stato?
2. Come gestire sconti/spedizioni nella pipeline dei totali?
