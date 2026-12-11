# Esercizio 36: useNavigate

## Spiegazione dell'argomento

### Cos'è useNavigate
**useNavigate** è l'Hook per la **navigazione programmatica**: cambia pagina dal codice, non da un click su un link. `navigate('/path')`, `navigate(-1)` (indietro), `navigate(path, { replace: true })` (sostituisce la voce di history).

### A cosa serve e perché si usa
Dopo un login riuscito, dopo un submit, o in risposta a una condizione: la navigazione non dipende da un link ma da logica applicativa. `replace: true` evita che l'utente torni con il back alla pagina precedente (es. dopo il login, tornare al login non ha senso).

### Quando usarlo / Best practice
- Redirect dopo azioni (login, submit, delete)
- `navigate(-1)` per "torna indietro", `navigate('/x', { replace: true })` per redirect
- Passa stato con `navigate('/x', { state: { from: ... } })`
- Per redirect dichiarativi al render, usa il componente `<Navigate>`

## Traccia dell'Esercizio

Implementa un mini-flusso login → dashboard con useNavigate: redirect dopo il login, back button, e redirect protetto se non si è loggati.

### Requisiti:
1. navigate() dopo il login riuscito
2. replace: true per il redirect post-login
3. navigate(-1) per tornare indietro
4. Redirect automatico se si visita la dashboard senza essere loggati

### Domande di riflessione:
1. navigate vs <Navigate>: quando usare l'uno o l'altro?
2. Cosa fa replace: true sulla history del browser?
