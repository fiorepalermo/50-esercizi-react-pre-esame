# Esercizio 20: Form Input (text, textarea, select)

## Spiegazione dell'argomento

### Cos'è la gestione multi-input
In un form con più campi, invece di uno `useState` per ogni campo, si usa un **unico oggetto di stato** e l'attributo `name` dell'input per aggiornare dinamicamente il campo giusto:

```jsx
setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
```

### A cosa serve e perché si usa
Riduce la duplicazione di handler e stato, scala bene con form grandi. `[e.target.name]` è una computed property: il campo aggiornato dipende da quale input ha scatenato l'evento. Nota: `textarea` usa `value` (non children), `select` usa `value` sull'elemento `<select>`.

### Quando usarlo / Best practice
- Un solo stato oggetto per i campi correlati del form
- `name` di ogni input = chiave nello stato
- Campi checkbox richiedono `checked` invece di `value` (vedi es. 21)

## Traccia dell'Esercizio

Crea un form di registrazione con: input testo (nome), textarea (bio), select (ruolo). Mostra i dati raccolti al submit.

### Requisiti:
1. Un solo useState oggetto per tutti i campi
2. Un solo handler generico con `name` + spread operator
3. onSubmit con preventDefault e visualizzazione dei dati

### Domande di riflessione:
1. Perché usare lo spread operator nell'aggiornamento?
2. Come gestire campi annidati in un form?
