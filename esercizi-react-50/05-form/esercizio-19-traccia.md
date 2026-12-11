# Esercizio 19: Controlled Components

## Spiegazione dell'argomento

### Cos'è un Controlled Component
Un **controlled component** è un input il cui valore è completamente controllato da React state: il `value` dell'input è legato allo stato e ogni cambiamento passa da `onChange`.

```jsx
const [value, setValue] = useState('');
<input value={value} onChange={(e) => setValue(e.target.value)} />
```

### A cosa serve e perché si usa
Rende React la **single source of truth** per i dati del form. Rispetto agli uncontrolled components (dove il DOM gestisce il valore), permette: validazione in tempo reale, trasformazione dell'input, disabilitazione del submit in base ai dati, valori sempre sincronizzati con lo stato.

### Quando usarlo / Best practice
- Usa controlled per la maggior parte dei form in React
- Il pattern è sempre: `value` + `onChange` che aggiorna lo stato
- Per input non controllati (rari): `defaultValue` + `ref`

## Traccia dell'Esercizio

Crea un form con un input di testo controllato che mostri in tempo reale il valore digitato e la sua lunghezza.

### Requisiti:
1. Input controllato con `value` e `onChange`
2. Mostri il valore corrente e il numero di caratteri
3. Disabilita un pulsante "Invia" se l'input è vuoto

### Domande di riflessione:
1. Qual è la differenza tra value e defaultValue?
2. Cosa succede se non metti onChange su un input con value?
