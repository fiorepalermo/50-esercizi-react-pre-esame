# Esercizio 37: Prop Drilling

## Spiegazione dell'argomento

### Cos'è il Prop Drilling
Il **prop drilling** si verifica quando devi passare una prop attraverso molti livelli di componenti intermedi che non la usano, solo per farla arrivare a un componente profondo.

```jsx
<App>            // ha i dati
  <Layout user>  // non usa user, lo passa solo
    <Sidebar user>
      <UserCard user />  // finalmente lo usa
```

### A cosa serve e perché si usa (il problema)
Non "si usa": è un antipattern da riconoscere. Rende il codice verboso, accoppia componenti intermedi a dati che non li riguardano, e rende il refactoring fragile. La soluzione è il **Context API** (o uno state manager) quando il dato serve a componenti distanti.

### Quando usarlo / Best practice
- 1-2 livelli di passaggio: accettabile, usa props
- 3+ livelli di componenti "passacarte": valuta Context
- Non usare Context per TUTTO: stato locale resta nello stato locale

## Traccia dell'Esercizio

Crea un esempio di prop drilling con 4 livelli di componenti, poi documenta la refactoring con Context.

### Requisiti:
1. Componente App con lo stato user
2. Catena: App → Layout → Sidebar → UserCard
3. Layout e Sidebar ricevono e passano user senza usarlo
4. Commento con la soluzione alternativa via Context

### Domande di riflessione:
1. Come riconoscere il prop drilling nel codice?
2. Quali alternative esistono al Context?
