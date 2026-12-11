# Esercizio 22: Form Radio

## Spiegazione dell'argomento

### Cos'è un Radio Group
I radio button permettono una **scelta singola** tra opzioni mutuamente esclusive. In React, tutti i radio dello stesso gruppo condividono lo stesso `name` e sono controllati con `checked={selected === value}`. Lo stato è un **singolo valore** (stringa/numero).

### A cosa serve e perché si usa
Per scelte esclusive (piano di abbonamento, metodo di pagamento, dimensione prodotto). Il confronto `selected === option` garantisce che solo un radio sia selezionato: React è la fonte di verità.

### Quando usarlo / Best practice
- Stesso `name` per tutto il gruppo (comportamento nativo HTML)
- `checked={selected === option.value}` su ogni radio
- `onChange` aggiorna il singolo valore nello stato
- Per pochi option usa radio; per tante opzioni usa select

## Traccia dell'Esercizio

Crea un form di scelta piano di abbonamento con radio button, mostrando il piano selezionato e il prezzo associato.

### Requisiti:
1. Array di piani con nome e prezzo
2. Radio controllati con checked={selected === value}
3. Mostra dettagli del piano scelto
4. Submit disabilitato senza selezione

### Domande di riflessione:
1. Perché lo stesso name è importante?
2. Radio vs select: quando usare l'uno o l'altro?
