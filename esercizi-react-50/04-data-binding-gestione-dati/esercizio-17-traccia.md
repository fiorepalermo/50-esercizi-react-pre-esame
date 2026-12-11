# Esercizio 17: Filtro e Ricerca

## Spiegazione dell'argomento

### Cos'è Filtro e Ricerca
Il **filtraggio** è la trasformazione di un array in un sottoinsieme che soddisfa determinati criteri, usando il metodo **`.filter()`**. La ricerca testuale è un filtro basato su un termine inserito dall'utente.

```jsx
const filtered = items.filter(item =>
  item.name.toLowerCase().includes(query.toLowerCase())
);
```

### A cosa serve e perché si usa
Permette agli utenti di trovare elementi specifici in collezioni grandi senza scorrere manualmente. `.filter()` restituisce un NUOVO array (immutabilità), lasciando intatto quello originale: perfetto per React.

### Quando usarlo / Best practice
- Deriva il filtro dallo stato, non salvare la lista filtrata nello stato
- Usa `toLowerCase()` per ricerche case-insensitive
- Per filtri costosi su liste lunghe, usa `useMemo`
- Mantieni lo stato del filtro separato dai dati

## Traccia dell'Esercizio

Crea un componente con una barra di ricerca che filtri una lista di prodotti in tempo reale.

### Requisiti:
1. Input di testo controllato per la ricerca
2. Filtra per nome (case-insensitive)
3. Mostra il numero di risultati trovati
4. Gestisci il caso "nessun risultato"

### Domande di riflessione:
1. Perché non salvare la lista filtrata nello stato?
2. Come ottimizzare filtri costosi? (useMemo)
3. Come filtrare su più campi contemporaneamente?
