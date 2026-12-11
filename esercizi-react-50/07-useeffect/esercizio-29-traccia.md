# Esercizio 29: useEffect con Dipendenze

## Spiegazione dell'argomento

### Cos'è l'array delle dipendenze
Il **secondo argomento** di useEffect controlla quando l'effetto viene rieseguito:
- **`[]`**: solo al mount (una volta)
- **`[a, b]`**: al mount e ogni volta che `a` o `b` cambiano (confronto con `Object.is`)
- **assente**: dopo ogni render

### A cosa serve e perché si usa
Evita effetti inutili o ripetuti: senza dipendenze, un fetch girerebbe a ogni render. Con dipendenze corrette, l'effetto gira solo quando davvero necessario. Le dipendenze vanno dichiarare TUTTE le variabili esterne usate nell'effetto (regola exhaustive-deps di ESLint).

### Quando usarlo / Best practice
- `[]` per effetti una tantum (fetch iniziale, subscription globali)
- Metti nell'array ogni valore dal componente usato nell'effetto
- Funzioni/oggetti creati nel render sono "nuovi" a ogni render: usa useCallback/useMemo se servono come dipendenze

## Traccia dell'Esercizio

Crea un componente con due contatori e tre effetti con dipendenze diverse, contando le esecuzioni di ciascuno.

### Requisiti:
1. Effetto con []: solo al mount
2. Effetto con [count]: solo quando count cambia
3. Effetto con [count, step]: quando uno dei due cambia
4. Contatore di esecuzioni per ogni effetto

### Domande di riflessione:
1. Cosa succede se dimentichi una dipendenza?
2. Perché oggetti/array come dipendenze sono insidiosi?
