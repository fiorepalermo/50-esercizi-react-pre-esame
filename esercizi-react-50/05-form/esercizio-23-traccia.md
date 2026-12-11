# Esercizio 23: Form Validation

## Spiegazione dell'argomento

### Cos'è la Validazione Form
La **validazione lato client** verifica che i dati inseriti rispettino le regole (richiesto, formato email, lunghezza minima) prima dell'invio. In React, si valida in base allo stato controllato e si mostrano errori in modo dichiarativo.

### A cosa serve e perché si usa
Fornisce feedback immediato all'utente, evita richieste inutili al server e migliora la UX. La validazione client non sostituisce quella server (mai fidarsi del client): è un primo livello di qualità dei dati.

### Quando usarlo / Best practice
- Valida su onChange (in tempo reale) e/o su submit
- Mostra messaggi di errore specifici sotto ogni campo
- Disabilita il submit se ci sono errori
- Un oggetto `errors` nello stato parallelo ai dati del form

## Traccia dell'Esercizio

Crea un form di registrazione con validazione: nome obbligatorio (min 2 char), email con formato valido, password min 8 caratteri.

### Requisiti:
1. Funzione di validazione che restituisce un oggetto errors
2. Errori mostrati sotto ogni campo in rosso
3. Submit disabilitato se invalid
4. Validazione in tempo reale durante la digitazione

### Domande di riflessione:
1. Validare su onChange o su submit: pro e contro?
2. Perché la validazione client non sostituisce quella server?
3. Come strutturare validazioni complesse? (schema, librerie)
