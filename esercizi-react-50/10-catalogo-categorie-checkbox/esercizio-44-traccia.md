# Esercizio 44: Reset Filtri

## Spiegazione dell'argomento

### Cos'è il reset dei filtri
Il **reset** riporta tutti i criteri di filtro ai valori iniziali (testo vuoto, nessuna categoria, eventualmente range prezzi). È un'azione unica che tocca più stati.

### A cosa serve e perché si usa
Con più filtri combinati, l'utente deve poter tornare alla lista completa con un click, senza deselezionare tutto a mano. Un pulsante "Reset" visible solo quando ci sono filtri attivi è una best practice UX.

### Quando usarlo / Best practice
- Funzione reset che imposta ogni filtro al suo valore iniziale
- Mostra il pulsante solo se almeno un filtro è attivo
- Deriva "hasActiveFilters" dallo stato (niente stato duplicato)

## Traccia dell'Esercizio

Aggiungi al filtro combinato: pulsante Reset (visibile solo con filtri attivi), pulsante "clear search" e conteggio dei filtri attivi.

### Requisiti:
1. Reset di tutti i criteri in un'azione
2. Reset visibile solo con filtri attivi
3. X per svuotare solo la ricerca

### Domande di riflessione:
1. Reset totale vs reset parziale: quando servono entrambi?
2. Come condividere i filtri tra componenti? (Context)
