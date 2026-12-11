# Esercizio 35: useParams

## Spiegazione dell'argomento

### Cos'è useParams
**useParams** è l'Hook che restituisce un oggetto con i **parametri dinamici** dell'URL. I parametri si definiscono nella Route con la sintassi `:nome`: `<Route path="/products/:id" />` → `useParams()` restituisce `{ id: "3" }`.

### A cosa serve e perché si usa
Per pagine di dettaglio (prodotto, utente, articolo): un'unica Route serve infiniti URL. Il valore recuperato è SEMPRE una stringa: convertilo (Number) prima di usarlo come numero, e gestisci il caso di id inesistente.

### Quando usarlo / Best practice
- Route dinamiche: /products/:id, /users/:userId/posts/:postId
- Valida il parametro (es. NaN, out of range) e mostra un errore pulito
- Combina con useEffect per fetchare i dati del dettaglio

## Traccia dell'Esercizio

Implementa una pagina di dettaglio prodotto che legga l'id dall'URL con useParams, cerchi il prodotto nei dati e gestisca il caso "non trovato".

### Requisiti:
1. Route /products/:id
2. useParams per leggere l'id (attenzione: stringa!)
3. Ricerca del prodotto e stato "not found"
4. Fetch dei dati del dettaglio in base al parametro

### Domande di riflessione:
1. Perché useParams restituisce stringhe?
2. Come gestire parametri multipli (/users/:uid/posts/:pid)?
