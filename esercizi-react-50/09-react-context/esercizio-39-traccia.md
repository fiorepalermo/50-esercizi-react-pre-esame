# Esercizio 39: Provider e Consumer

## Spiegazione dell'argomento

### Cos'è Provider e Consumer
Il **Provider** (`<Ctx.Provider value={...}>`) rende il valore disponibile a tutti i discendenti. Il **Consumer** (`<Ctx.Consumer>{value => ...}</Ctx.Consumer>`) lo legge. Oggi il Consumer è quasi sempre sostituito dall'hook **useContext**, ma resta utile nei class components.

### A cosa serve e perché si usa
Il Provider è l'unico modo di "iniettare" il valore nel Context: senza Provider, i consumer vedono il defaultValue. I Provider si possono annidare e sovrascrivere: il consumer legge il Provider più vicino nella gerarchia.

### Quando usarlo / Best practice
- useContext nei componenti funzionali (sempre, quando possibile)
- Consumer solo in class components o render props avanzati
- Attento ai re-render: ogni consumer re-renderizza quando cambia il value

## Traccia dell'Esercizio

Crea un UserContext con Provider annidati (sovrascrittura del valore) e consumalo sia con useContext sia con il componente Consumer.

### Requisiti:
1. Provider esterno (user admin) e interno (user guest)
2. Consumer interno legge il Provider PIÙ VICINO
3. Stesso dato consumato con useContext e con Consumer

### Domande di riflessione:
1. Quale Provider "vince" con Provider annidati?
2. Quali sono i costi dei re-render del Context?
