# Esercizio 31: useEffect Fetch

## Spiegazione dell'argomento

### Cos'è il data fetching con useEffect
Combinare **useEffect + fetch** per caricare dati al mount (o al cambiamento di dipendenze): l'effetto avvia la richiesta, i dati finiscono nello stato, la UI si aggiorna reattivamente.

### A cosa serve e perché si usa
Il fetch non può stare nel corpo del componente (effetto collaterale impuro, girerebbe a ogni render). useEffect è il punto giusto: parte dopo il render e l'array delle dipendenze controlla quando rifare la richiesta.

### Quando usarlo / Best practice
- `[]` per fetch al mount; `[id]` per fetch quando cambia l'id
- Gestisci SEMPRE loading, error e data
- **Race condition**: se il componente smonta o l'id cambia durante la fetch, ignora/scarta la risposta (cleanup con AbortController o flag "cancelled")

## Traccia dell'Esercizio

Crea un componente che carichi i dati di un utente da JSONPlaceholder in base a un ID selezionabile, gestendo loading/error/data e le race condition.

### Requisiti:
1. Selezione ID utente (1-5) con select
2. useEffect con [userId] come dipendenza
3. AbortController nel cleanup per cancellare richieste obsolete
4. Stati: loading, error, data

### Domande di riflessione:
1. Cos'è una race condition nel fetching?
2. Perché AbortController e non solo un flag booleano?
