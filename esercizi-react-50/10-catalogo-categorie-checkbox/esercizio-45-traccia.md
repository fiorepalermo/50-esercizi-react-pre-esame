# Esercizio 45: Integrazione Catalogo Completo

## Spiegazione dell'argomento

### Cos'è l'integrazione del catalogo
Comporre tutte le tecniche del modulo in un componente coeso: **dati + ricerca + categorie + reset + UI di feedback**. È la base architetturale che il modulo 11 estenderà con il carrello.

### A cosa serve e perché si usa
Un catalogo completo è l'esercizio di sintesi: stato multipli coordinati, filtri derivati, messaggi di stato vuoto e conteggio risultati. Strutturare bene qui rende banale aggiungere il carrello dopo.

### Quando usarlo / Best practice
- Separazione logica: dati (costanti), stato filtri, derivazioni, UI
- Stato vuoto esplicito ("no results") e risultato count
- Componenti piccoli: FilterBar, ProductCard, ProductList

## Traccia dell'Esercizio

Costruisci un catalogo completo: ricerca testuale, filtri per categoria, reset, conteggio risultati, stato vuoto e ordinamento per prezzo.

### Requisiti:
1. Tutti i filtri precedenti + ordinamento (asc/desc prezzo)
2. Componenti separati: FilterBar, ProductCard, ProductList
3. Stato vuoto esplicito
4. Preparazione per l'aggiunta del carrello (modulo 11)

### Domande di riflessione:
1. Come dividere il catalogo in componenti riutilizzabili?
2. Cosa manca per trasformarlo in un e-commerce? (carrello!)
