# Esercizio 33: BrowserRouter e Routes

## Spiegazione dell'argomento

### Cos'è BrowserRouter
**BrowserRouter** è il componente che abilita il routing nell'app usando la History API del browser. Va montato al livello più alto. **Routes** è il contenitore che sceglie quale **Route** renderizzare confrontando l'URL con i path definiti.

### A cosa serve e perché si usa
BrowserRouter fornisce il "contesto" di navigazione a tutta l'app; Routes/Route dichiarano la mappa URL → componente. React Router v6 sceglie automaticamente la route più specifica che corrisponde all'URL.

### Quando usarlo / Best practice
- Struttura: `<BrowserRouter><Routes><Route path="/" element={<X/>} /></Routes></BrowserRouter>`
- Route con `path="*"` per la pagina 404 (sempre l'ultima)
- `index` route per il contenuto di default di un layout

## Traccia dell'Esercizio

Documenta e implementa la configurazione completa del routing: App principale con Routes, pagina 404, e componente Nav condiviso. (Codice dimostrativo: react-router-dom si installa con npm.)

### Requisiti:
1. Struttura completa BrowserRouter > Routes > Route
2. Route 404 con path="*"
3. Layout condiviso con la navbar

### Domande di riflessione:
1. Perché il path="*" deve stare per ultimo?
2. Come organizzare route annidate con layout?
