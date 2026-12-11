# Esercizio 16: Key Prop

## Spiegazione dell'argomento

### Cos'è la prop Key
La **`key`** è una prop speciale che React usa per identificare univocamente ogni elemento di una lista durante il processo di reconciliation. Non viene passata al componente: React la usa internamente.

### A cosa serve e perché si usa
Aiuta React a capire quali elementi sono stati aggiunti, rimossi o riordinati, evitando di ricreare l'intera lista. Senza key corrette: performance scadenti, perdita di stato dei componenti (es. input), bug difficili da tracciare.

### Quando usarlo / Best practice
- SEMPRE quando renderizzi liste con `.map()`
- Usa ID univoci e stabili (mai `Math.random()` o `Date.now()` nel render)
- Evita l'indice come key se la lista cambia ordine o contenuto
- Le key devono essere univoche solo tra i fratelli (siblings)

## Traccia dell'Esercizio

Crea un componente che dimostri la differenza tra key corrette e key basate sull'indice.

### Requisiti:
1. Renderizza una lista di todo con ID come key
2. Aggiungi un pulsante per rimuovere il primo elemento
3. Ogni elemento ha un input di testo non controllato (defaultValue)
4. Osserva come l'indice come key causa la perdita di stato degli input

### Domande di riflessione:
1. Perché l'indice come key causa problemi?
2. Quando l'indice come key è accettabile?
3. Come React usa le key nel diffing algorithm?
