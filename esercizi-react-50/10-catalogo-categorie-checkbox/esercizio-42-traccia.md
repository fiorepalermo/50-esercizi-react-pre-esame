# Esercizio 42: Array di Categorie Selezionate

## Spiegazione dell'argomento

### Cos'è la gestione delle selezioni multiple
Quando l'utente può scegliere più categorie, lo stato è un **array di valori selezionati**. Le operazioni immutabili fondamentali: verificare con `.includes()`, aggiungere con spread, rimuovere con `.filter()`.

### A cosa serve e perché si usa
Un array è direttamente filtrabile contro i prodotti: `products.filter(p => selected.includes(p.category))`. Rispetto a un oggetto di booleani, scala meglio e si serializza facilmente in query string.

### Quando usarlo / Best practice
- Toggle come funzione unica (add/remove in un solo handler)
- Ordine di selezione non importante: set-like behavior con array
- Reset semplice: `setSelected([])`

## Traccia dell'Esercizio

Implementa il filtro del catalogo per categorie: checkbox per ogni categoria, lista prodotti filtrata in tempo reale.

### Requisiti:
1. Stato array con toggle immutabile
2. Filtraggio prodotti: nessuna selezione = tutti i prodotti
3. Visualizzazione conteggio risultati

### Domande di riflessione:
1. Perché "nessuna selezione" deve mostrare tutto?
2. Oggetto di booleani vs array: pro e contro?
