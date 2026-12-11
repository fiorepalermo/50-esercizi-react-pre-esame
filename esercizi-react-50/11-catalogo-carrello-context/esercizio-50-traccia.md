# Esercizio 50: Integrazione Completa (Catalogo + Filtri + Carrello)

## Spiegazione dell'argomento

### Cos'è l'integrazione completa
Unire tutto il percorso: **catalogo con filtri (modulo 10) + carrello globale (modulo 11)**. Due Context coesistenti: `FilterContext` per i filtri e `CartContext` per il carrello, con componenti che consumano solo ciò che gli serve.

### A cosa serve e perché si usa
È il progetto di sintesi del corso: dimostra come uno stato multi-dominio si organizza in Context separati (responsabilità distinte, re-render isolati) e come la UI si compone da componenti che consumano i rispettivi hook.

### Quando usarlo / Best practice
- Un Context per dominio (filtri ≠ carrello): re-render isolati e codice chiaro
- Componenti consumer minimi: ProductCard usa solo useCart, FilterBar solo useFilters
- Struttura: main (Providers) → CatalogPage (filtri + lista) → CartSidebar/Summary

## Traccia dell'Esercizio

Costruisci l'app completa: catalogo filtrabile con "Add to Cart", header con badge e totale, riepilogo carrello con +/-/remove/clear.

### Requisiti:
1. FilterContext (search, categories, reset) + CartContext (tutte le azioni + totali)
2. Catalogo: ricerca, checkbox categorie, reset, add to cart
3. Header con badge articoli e prezzo totale
4. Riepilogo carrello completo con gestione quantità

### Domande di riflessione:
1. Perché due Context invece di uno unico?
2. Quali passi servirebbero per il checkout reale? (form, POST, conferma)
