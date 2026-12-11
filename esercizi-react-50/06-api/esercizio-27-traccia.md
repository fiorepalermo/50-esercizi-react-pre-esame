# Esercizio 27: API POST

## Spiegazione dell'argomento

### Cos'è una richiesta POST
**POST** è il metodo HTTP per inviare dati al server, tipicamente per **creare** nuove risorse. Con fetch si specifica `method: 'POST'`, `headers` (Content-Type: application/json) e `body` con i dati serializzati in JSON.

```jsx
fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});
```

### A cosa serve e perché si usa
Per inviare dati creati dall'utente (form di registrazione, nuovi articoli, ordini). JSON.stringify converte l'oggetto JS in stringa JSON; il Content-Type dice al server come interpretare il body.

### Quando usarlo / Best practice
- POST per creare, PUT/PATCH per aggiornare, DELETE per rimuovere
- Gestisci sempre la risposta (successo ed errore)
- Disabilita il pulsante durante l'invio (doppio submit)
- Mostra feedback all'utente (successo/errore)

## Traccia dell'Esercizio

Crea un form che invii un nuovo post a JSONPlaceholder via POST e mostri la risposta del server.

### Requisiti:
1. Form controllato (title, body)
2. POST con headers e JSON.stringify
3. Stato submitting per disabilitare il pulsante
4. Mostra risposta del server o errore

### Domande di riflessione:
1. Differenza tra POST, PUT e PATCH?
2. Perché serve JSON.stringify sul body?
