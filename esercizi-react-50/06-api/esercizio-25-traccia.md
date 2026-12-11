# Esercizio 25: Gestione Stati API (loading, error, data)

## Spiegazione dell'argomento

### Cos'è la gestione degli stati di una richiesta asincrona
Ogni chiamata API attraversa **tre stati distinti**: `loading` (richiesta in corso), `error` (richiesta fallita), `data` (richiesta riuscita). Si gestiscono con uno stato dedicato per ciascuno, o con un oggetto stato unico.

### A cosa serve e perché si usa
Mostrare feedback appropriato all'utente in ogni fase: spinner durante il caricamento, messaggio d'errore in caso di fallimento, dati quando pronti. Separare i stati rende l'UI prevedibile ed evita di mostrare dati vecchi durante un nuovo caricamento.

### Quando usarlo / Best practice
- SEMPRE con chiamate asincrone: mai solo lo stato "data"
- Oggetto unico `{ loading, error, data }` o tre useState separati
- Mostra spinner/messaggio/contenuto in modo esclusivo (if/else a cascata)

## Traccia dell'Esercizio

Crea un componente che scarichi gli utenti da JSONPlaceholder gestendo esplicitamente i tre stati con un pulsante di retry.

### Requisiti:
1. Stato unico: { loading, error, data }
2. UI dedicata per ogni stato: spinner, errore con retry, lista dati
3. Funzione fetchData riutilizzabile per il retry

### Domande di riflessione:
1. Perché separare i tre stati invece di usarne uno solo?
2. Come evitare di mostrare dati vecchi durante un nuovo caricamento?
