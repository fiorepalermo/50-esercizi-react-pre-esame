# Esercizio 15: Rendering Liste

## Spiegazione dell'argomento

### Cos'è il Rendering di Liste
Il **rendering di liste** è il processo di creazione di elementi React dinamici a partire da un array di dati usando il metodo **`.map()`**. È il pattern standard per visualizzare collezioni di dati.

```jsx
const items = ['Mela', 'Banana', 'Ciliegia'];
<ul>
  {items.map((item, index) => <li key={item}>{item}</li>)}
</ul>
```

### A cosa serve e perché si usa
`.map()` trasforma ogni elemento dell'array in un elemento JSX, restituendo un nuovo array di elementi che React renderizza. Risolve il problema di dover scrivere manualmente ogni elemento (DRY) e rende la lista dinamica: se l'array cambia, la UI si aggiorna automaticamente.

### Quando usarlo / Best practice
- Usalo SEMPRE per visualizzare collezioni di dati
- Usa sempre la prop `key` con valori univoci e stabili
- Non usare l'indice come key se la lista può cambiare ordine o contenuto
- Gestisci il caso di lista vuota con rendering condizionale

## Traccia dell'Esercizio

Crea un componente `ProductList` che riceva un array di prodotti e li visualizzi come lista.

### Requisiti:
1. Usa `.map()` per renderizzare ogni prodotto
2. Usa la prop `key` con l'ID del prodotto
3. Mostra nome, prezzo e categoria di ogni prodotto
4. Gestisci il caso di lista vuota ("Nessun prodotto")
5. Crea un componente `App` con dati di esempio

### Domande di riflessione:
1. Perché `.map()` e non un `for` loop?
2. Cosa restituisce `.map()` e come lo usa React?
3. Come gestire liste annidate?
