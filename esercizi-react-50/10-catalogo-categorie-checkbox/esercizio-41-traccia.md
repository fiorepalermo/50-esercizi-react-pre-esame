# Esercizio 41: Checkbox Controllati

## Spiegazione dell'argomento

### Cos'è un checkbox controllato
Un **checkbox controllato** è un input checkbox il cui stato (`checked`) è posseduto da React: React decide se è selezionato, l'utente lo cambia solo tramite `onChange` che aggiorna lo stato.

### A cosa serve e perché si usa
Lo stato delle selezioni vive in React: la UI (es. contatore selezionati, pulsante conferma) si sincronizza automaticamente. È la base per selezioni multiple nel catalogo (categorie, filtri).

### Quando usarlo / Best practice
- `checked` + `onChange` sempre insieme
- Il valore si legge da `e.target.checked` (booleano)
- Per gruppi: array di id selezionati + funzione toggle

## Traccia dell'Esercizio

Crea un componente con una lista di categorie cliccabili come checkbox controllati, con contatore delle selezioni e pulsante "seleziona tutte/nessuna".

### Requisiti:
1. Checkbox controllati per ogni categoria
2. Contatore delle categorie selezionate
3. Toggle "select all / deselect all"
4. Nessuna mutazione diretta dello stato

### Domande di riflessione:
1. Differenza tra defaultChecked e checked?
2. Come derivare "tutte selezionate" senza stato extra?
