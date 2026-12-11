# Esercizio 34: Route e Link / NavLink

## Spiegazione dell'argomento

### Cos'è Link
**Link** è il componente per navigare tra le rotte senza ricaricare la pagina: renderizza un `<a>` ma intercetta il click e usa la History API. **NavLink** è una variante che conosce il suo stato "attivo" (route corrente), ideale per le navbar.

### A cosa serve e perché si usa
`<a href>` ricaricherebbe la pagina perdendo lo stato; `<Link to>` naviga lato client. NavLink aggiunge automaticamente la classe `active` (o una funzione className) al link della pagina corrente: perfetto per evidenziare la voce di menu attiva.

### Quando usarlo / Best practice
- Link per navigazione interna; `<a>` per link esterni
- NavLink per navbar/menu con stato attivo
- `className={({isActive}) => ...}` per stilizzare l'attivo
- `end` su NavLink per match esatto (importante con path annidati)

## Traccia dell'Esercizio

Implementa una navbar con NavLink evidenziato e una pagina con Link interni. (Codice completo, eseguibile con react-router-dom installato; include nota di installazione.)

### Requisiti:
1. NavLink con classe dinamica via isActive
2. Link per navigazione tra pagine
3. Route per Home, Products e dettaglio prodotto

### Domande di riflessione:
1. Perché NavLink e non Link per la navbar?
2. Cosa fa la prop end su NavLink?
