# Esercizio 21: Form Checkbox

## Spiegazione dell'argomento

### Cos'è un Checkbox controllato
Un checkbox controllato usa la prop **`checked`** (non `value`) legata allo stato, con `onChange` per aggiornarlo. Per selezioni multiple, lo stato è un **array di valori selezionati**.

```jsx
<input type="checkbox" checked={isChecked} onChange={toggle} />
```

### A cosa serve e perché si usa
Permette selezioni multiple (interessi, categorie, permessi) completamente sincronizzate con React. Il toggle su array si implementa con `.includes()` per verificare e `.filter()`/spread per aggiungere o rimuovere.

### Quando usarlo / Best practice
- Singolo checkbox: stato booleano (`checked`)
- Multipli: array di valori + funzione toggle
- `defaultChecked` per checkbox non controllati

## Traccia dell'Esercizio

Crea un form con: un checkbox singolo (accetta termini) e checkbox multipli (interessi). Mostra le selezioni correnti.

### Requisiti:
1. Checkbox booleano per i termini
2. Checkbox multipli per interessi (stato array)
3. Funzione toggle immutabile sull'array
4. Submit abilitato solo se termini accettati

### Domande di riflessione:
1. Perché checked e non value per i checkbox?
2. Come implementare un toggle immutabile su array?
